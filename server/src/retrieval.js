// server/src/retrieval.js — DARAJA Stage 9.3
// The retrieval half of RAG: embed a question, find the closest guide chunks in Neon.
// Smoke test:  node src/retrieval.js "your question here"

import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;

const EMBED_MODEL = 'gemini-embedding-001';
const DIMENSIONS = 768;
const TOP_K = 6;            // chunks injected into the prompt
const MAX_DISTANCE = 0.65;  // cosine-distance cutoff — anything farther counts as "not relevant"

let pool;
function getPool() {
  if (!pool) {
    if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is missing — check server/.env');
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      connectionTimeoutMillis: 5_000,
      query_timeout: 5_000,
    });
  }
  return pool;
}

async function embedQuery(text) {
  if (!process.env.GEMINI_API_KEY) throw new Error('GEMINI_API_KEY is missing — check server/.env');
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${EMBED_MODEL}:embedContent`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': process.env.GEMINI_API_KEY,
      },
      body: JSON.stringify({
        model: `models/${EMBED_MODEL}`,
        taskType: 'RETRIEVAL_QUERY',
        outputDimensionality: DIMENSIONS,
        content: { parts: [{ text }] },
      }),
      signal: AbortSignal.timeout(8_000),
    }
  );
  if (!res.ok) {
    const detail = (await res.text()).slice(0, 300);
    throw new Error(`Gemini embed failed — HTTP ${res.status}: ${detail}`);
  }
  const json = await res.json();
  const values = json?.embedding?.values;
  if (!Array.isArray(values) || values.length !== DIMENSIONS) {
    throw new Error(`embedding came back with ${values?.length ?? 'no'} dimensions, expected ${DIMENSIONS}`);
  }
  return values;
}

async function retrieveContext(question, { limit = TOP_K, maxDistance = MAX_DISTANCE } = {}) {
  const queryVector = await embedQuery(question);
  const vectorLiteral = `[${queryVector.join(',')}]`;

  const { rows } = await getPool().query(
    `SELECT guide_slug, guide_title, language, chunk_kind, content,
            embedding <=> $1::vector AS distance
       FROM guide_chunks
      ORDER BY embedding <=> $1::vector
      LIMIT $2`,
    [vectorLiteral, limit]
  );

  const relevant = rows.filter((r) => Number(r.distance) <= maxDistance);
  return { rows, relevant, bestDistance: rows.length ? Number(rows[0].distance) : null };
}

function buildContextBlock(relevant) {
  if (relevant.length === 0) return '';
  const parts = relevant.map((r, i) => {
    const kindLabel = {
      summary: 'guide summary',
      section: 'guide section',
      see_dentist: 'see-a-dentist warning',
    }[r.chunk_kind] ?? r.chunk_kind;
    return `[${i + 1}] (${kindLabel}, ${r.language}) ${r.guide_title}: ${r.content}`;
  });
  return [
    'Reviewed DARAJA guide content (your only source of facts for this answer):',
    ...parts,
  ].join('\n');
}

export { embedQuery, retrieveContext, buildContextBlock };

// --- CLI smoke test: node src/retrieval.js "question" ---
if (process.argv[2]) {
  const question = process.argv.slice(2).join(' ');
  try {
    const { relevant, bestDistance } = await retrieveContext(question);
    console.log(`retrieval: query complete; best distance ${bestDistance?.toFixed(3) ?? 'n/a'} (lower = closer; cutoff ${MAX_DISTANCE})`);
    if (relevant.length === 0) {
      console.log('retrieval: NO relevant chunks above the cutoff — this question would be answered without guide context');
    } else {
      console.log(`retrieval: ${relevant.length} chunk(s) selected for the prompt:`);
      console.log('');
      for (const r of relevant) {
        console.log(`  [${Number(r.distance).toFixed(3)}] (${r.language}/${r.chunk_kind}) ${r.guide_title}`);
        console.log(`        ${r.content.slice(0, 120).replace(/\s+/g, ' ')}...`);
      }
    }
  } catch (err) {
    console.error(`retrieval FAILED: ${err.message}`);
    process.exitCode = 1;
  } finally {
    if (pool) await pool.end();
  }
}

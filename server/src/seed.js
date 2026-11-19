// Stage 9.2: fills the Neon knowledge base (guide_chunks) with embedded
// passages from guides-data.js.
//
// Run from server/:   node src/seed.js
//
// Safe to re-run at any time: it clears guide_chunks first, so the database
// always ends up matching guides-data.js exactly — even after a mid-run
// failure, just run it again.
//
// Uses the SAME GEMINI_API_KEY as the chat answers (embeddings and chat are
// both Google APIs). ~40 tiny texts — well inside the free tier.

import 'dotenv/config'
import pg from 'pg'
import { guideChunks } from './guides-data.js'
import { embedText } from './embed.js'

const { Pool } = pg

const PAUSE_MS = 150 // small pause between calls — be gentle with the free tier

async function main() {
  if (!process.env.DATABASE_URL) {
    console.error('seed: NO DATABASE_URL in server/.env — paste it from the Neon dashboard first.')
    process.exit(1)
  }
  if (!process.env.GEMINI_API_KEY) {
    console.error('seed: NO GEMINI_API_KEY in server/.env — the embedding calls cannot run.')
    process.exit(1)
  }

  const guides = new Set(guideChunks.map((c) => c.slug))
  console.log(
    `seed: embedding ${guideChunks.length} chunks from ${guides.size} guides (en + sw) with gemini-embedding-001...`
  )

  const pool = new Pool({ connectionString: process.env.DATABASE_URL })

  try {
    await pool.query('DELETE FROM guide_chunks')

    let done = 0
    for (const chunk of guideChunks) {
      const values = await embedText(chunk.text, 'RETRIEVAL_DOCUMENT')
      if (!values) {
        throw new Error(
          `embedding failed for ${chunk.slug}/${chunk.language} chunk ${chunk.index} — read the [embed] error above, fix it, and re-run the seed (it always starts clean)`
        )
      }

      await pool.query(
        `INSERT INTO guide_chunks
           (guide_slug, guide_title, language, chunk_index, chunk_kind, content, embedding)
         VALUES ($1, $2, $3, $4, $5, $6, $7::vector)`,
        [
          chunk.slug,
          chunk.title,
          chunk.language,
          chunk.index,
          chunk.kind,
          chunk.text,
          `[${values.join(',')}]`,
        ]
      )

      done += 1
      if (done % 10 === 0 || done === guideChunks.length) {
        console.log(`seed: ${done}/${guideChunks.length} inserted`)
      }
      await new Promise((resolve) => setTimeout(resolve, PAUSE_MS))
    }

    console.log(`seed: DONE — ${done} chunks now live in guide_chunks`)
  } finally {
    await pool.end()
  }
}

main().catch((err) => {
  console.error('seed FAILED:', err.message)
  console.error('seed: nothing is broken permanently — fix the cause above and re-run; the seed always starts from a clean table.')
  process.exit(1)
})

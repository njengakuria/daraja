// Gemini embedding adapter — plain REST, no SDK. Same honest contract as
// gemini.js: every failure returns null, never a made-up vector.
//
// Model: gemini-embedding-001 at 768 output dimensions (Google's recommended
// compact size — verified against the docs in Nov 2026). The Neon column type
// is VECTOR(768) and must match exactly, so the dimension check below is
// deliberate and strict.
const API_ROOT = 'https://generativelanguage.googleapis.com/v1beta'
const DEFAULT_MODEL = 'gemini-embedding-001'
const DIMENSIONS = 768

/**
 * Embeds one piece of text. taskType should be 'RETRIEVAL_DOCUMENT' when
 * embedding the knowledge base (seed.js) and 'RETRIEVAL_QUERY' when embedding
 * a user's question (index.js in Stage 9.3). Returns an array of 768 numbers,
 * or null on ANY failure.
 */
export async function embedText(text, taskType = 'RETRIEVAL_DOCUMENT') {
  const apiKey = process.env.GEMINI_API_KEY
  const model = process.env.GEMINI_EMBED_MODEL || DEFAULT_MODEL

  if (!apiKey) {
    console.error('[embed] No GEMINI_API_KEY in the environment — cannot call Google.')
    return null
  }

  try {
    const response = await fetch(`${API_ROOT}/models/${model}:embedContent`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        model: `models/${model}`,
        content: { parts: [{ text }] },
        taskType,
        outputDimensionality: DIMENSIONS,
      }),
      signal: AbortSignal.timeout(30_000),
    })

    if (!response.ok) {
      console.error(
        `[embed] HTTP ${response.status} for model "${model}" — check GEMINI_API_KEY and your quota.`
      )
      return null
    }

    const data = await response.json()
    const values = data?.embedding?.values

    if (!Array.isArray(values) || values.length !== DIMENSIONS) {
      console.error(
        `[embed] Unexpected embedding (${values ? values.length : 0} values, expected ${DIMENSIONS}).`
      )
      return null
    }

    return values
  } catch (err) {
    console.error('[embed] Network error:', err?.message ?? err)
    return null
  }
}
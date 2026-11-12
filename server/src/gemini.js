// The one file that owns the AI.
//
// If Daraja ever switches providers (OpenAI, Groq, Mistral, ...), this is the
// ONLY file you change — the /api/ask contract ({question} in, {answer} out)
// stays identical, and AskPage.tsx never notices.
//
// Why plain fetch instead of an SDK? Three reasons:
//  - zero extra dependencies to install or update
//  - the request shape is visible, so you learn what an AI call really is
//  - the same pattern works for every provider (they all differ only in URL
//    and body)

const API_ROOT = 'https://generativelanguage.googleapis.com/v1beta/models'

// Daraja's constitution. Every answer the model produces is constrained by
// these rules — this is where "no diagnosis, no prescriptions, honest
// fallbacks" is actually enforced, on the server, before every call.
function buildSystemPrompt(language) {
  const replyLanguage =
    language === 'sw' ? 'Kiswahili (Swahili)' : 'English'

  return [
    'You are Daraja, a public oral-health educator for people in Kenya.',
    'You teach — you never practise medicine.',
    '',
    'Rules you must never break:',
    '1. You never diagnose. Never tell anyone what condition they have.',
    '2. You never prescribe. Never recommend specific medicines or doses.',
    '3. You give general oral-health education: likely causes, prevention,',
    '   what generally helps, and when to see a dentist or doctor.',
    '4. If a message describes an emergency (trouble breathing, trouble',
    '   swallowing, swelling that is spreading, bleeding that will not stop,',
    '   a knocked-out tooth), tell them to call 999 or 112 or get to the',
    '   nearest hospital immediately — do not answer anything else first.',
    '5. If you are unsure, or the question is outside oral health, say so',
    '   honestly and point to a dentist or the Daraja Learn library.',
    '   Never invent facts, studies, or statistics.',
    '6. Keep answers under 120 words. Warm, plain, short sentences.',
    '   Explain any medical term you must use.',
    `7. Write your answer in ${replyLanguage}.`,
  ].join('\n')
}

/**
 * Sends one question to Gemini and returns the answer text.
 * Returns null for EVERY failure path (no key, network error, rate limit,
 * blocked reply, empty reply) — the caller turns null into an honest 503,
 * and the frontend shows the offline card. Never a made-up answer.
 */
export async function askGemini({ question, language }) {
  const apiKey = process.env.GEMINI_API_KEY
  const model = process.env.GEMINI_MODEL || 'gemini-3.6-flash'

  // No key configured: fail honestly, loudly in the log, and cheaply.
  if (!apiKey) {
    console.error('[gemini] no GEMINI_API_KEY set — refusing to answer')
    return null
  }

  const url = `${API_ROOT}/${model}:generateContent`

  const body = {
    systemInstruction: {
      parts: [{ text: buildSystemPrompt(language) }],
    },
    contents: [
      {
        role: 'user',
        parts: [{ text: question }],
      },
    ],
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 512,
    },
  }

  let response
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // The key travels in a header, never in the URL, so it cannot leak
        // into logs.
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify(body),
      // Never let one AI call hang the whole request: 30s and give up.
      signal: AbortSignal.timeout(30_000),
    })
  } catch (error) {
    console.error('[gemini] network error:', error.message)
    return null
  }

  if (!response.ok) {
    const detail = await response.text().catch(() => '')
    console.error(
      `[gemini] HTTP ${response.status} for model "${model}": ${detail.slice(0, 300)}`,
    )
    return null
  }

  let data
  try {
    data = await response.json()
  } catch (error) {
    console.error('[gemini] response was not JSON:', error.message)
    return null
  }

  // Google can refuse (safety filters) or answer without text. Both are
  // treated the same way: no text, no answer.
  const candidate = data.candidates?.[0]
  const text = (candidate?.content?.parts ?? [])
    .map((part) => part.text)
    .filter(Boolean)
    .join(' ')
    .trim()

  if (!text) {
    console.error(
      `[gemini] empty reply (finishReason=${candidate?.finishReason ?? 'unknown'}, blockReason=${data.promptFeedback?.blockReason ?? 'none'})`,
    )
    return null
  }

  return text
}
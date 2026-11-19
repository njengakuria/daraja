// The one file that owns the AI.
//
// If Daraja ever switches providers (OpenAI, Groq, Mistral, ...), this is the
// ONLY file you change — the /api/ask contract ({question} in, {answer} out)
// stays identical, and AskPage.tsx never notices.
//
// Stage 9.3: askGemini now accepts an optional `context` — reviewed guide
// passages retrieved from Neon. It only shapes the prompt; the contract is
// untouched, and with no context the prompt is exactly what Stage 8 sent.
//
// Why plain fetch instead of an SDK? Three reasons:
//  - zero extra dependencies to install or update
//  - the request shape is visible, so you learn what an AI call really is
//  - the same pattern works for every provider (they all differ only in URL
//    and body)

const API_ROOT = 'https://generativelanguage.googleapis.com/v1beta/models'
const RETRY_DELAY_MS = 500

const wait = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds))

// Daraja's constitution. Every answer the model produces is constrained by
// these rules — this is where "no diagnosis, no prescriptions, honest
// fallbacks" is actually enforced, on the server, before every call.
// Stage 9.3: when guide context was retrieved, it joins the constitution as
// rules 8 and 9 — teach from the guides, admit honestly when they fall short.
function buildSystemPrompt(language, context = '') {
  const replyLanguage =
    language === 'sw' ? 'Kiswahili (Swahili)' : 'English'

  const groundingRules = context
    ? [
        '',
        'Guide context — reviewed passages from the Daraja Learn library:',
        '8. Ground your answer in the passages below: they are your facts, and',
        '   your answer must stay consistent with what they teach.',
        '9. If the passages do not cover the question, say so honestly and',
        '   point to a dentist or the Daraja Learn library. Never fill the',
        '   gap from memory with invented facts, studies, or statistics.',
        '',
        context,
      ]
    : []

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
    ...groundingRules,
  ].join('\n')
}

/**
 * Sends one question to Gemini and returns the answer text.
 * Returns null for EVERY failure path (no key, network error, rate limit,
 * blocked reply, empty reply) — the caller turns null into an honest 503,
 * and the frontend shows the offline card. Never a made-up answer.
 *
 * `context` (Stage 9.3) is pre-retrieved guide text from Neon. Empty string
 * (its default) means: answer exactly like Stage 8, no knowledge base involved.
 */
export async function askGemini({ question, language, context = '' }) {
  const apiKey = process.env.GEMINI_API_KEY
  const primaryModel = process.env.GEMINI_MODEL || 'gemini-3.6-flash'
  const fallbackModels = (
    process.env.GEMINI_FALLBACK_MODELS ||
    'gemini-3.8-flash,gemini-3.5-flash-lite,gemini-3.1-flash-lite'
  )
    .split(',')
    .map((model) => model.trim())
    .filter(Boolean)
  const models = [...new Set([primaryModel, ...fallbackModels])]

  // No key configured: fail honestly, loudly in the log, and cheaply.
  if (!apiKey) {
    console.error('[gemini] no GEMINI_API_KEY set — refusing to answer')
    return null
  }

  const body = {
    systemInstruction: {
      parts: [{ text: buildSystemPrompt(language, context) }],
    },
    contents: [
      {
        role: 'user',
        parts: [{ text: question }],
      },
    ],
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 1024,
    },
  }

  for (const [modelIndex, model] of models.entries()) {
    // Retry transient capacity failures once, then move to the fallback model.
    for (let attempt = 0; attempt < 2; attempt += 1) {
      let response
      try {
        const thinkingConfig =
          model.startsWith('gemini-3.8-') || model.startsWith('gemini-3.7-')
            ? { thinkingLevel: 'low' }
            : model.startsWith('gemini-3.')
              ? { thinkingLevel: 'minimal' }
              : model.startsWith('gemini-2.5-')
                ? { thinkingBudget: 128 }
                : undefined
        const requestBody = {
          ...body,
          generationConfig: {
            ...body.generationConfig,
            ...(thinkingConfig ? { thinkingConfig } : {}),
          },
        }

        response = await fetch(`${API_ROOT}/${model}:generateContent`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            // The key travels in a header, never in the URL, so it cannot leak
            // into logs.
            'x-goog-api-key': apiKey,
          },
          body: JSON.stringify(requestBody),
          // Keep a slow or overloaded model from delaying fallback models.
          signal: AbortSignal.timeout(15_000),
        })
      } catch (error) {
        console.error(`[gemini] network error for "${model}":`, error.message)
        if (modelIndex < models.length - 1) {
          console.warn(`[gemini] trying fallback model "${models[modelIndex + 1]}"`)
          break
        }
        return null
      }

      if (response.ok) {
        try {
          const data = await response.json()
          const candidate = data.candidates?.[0]
          const text = (candidate?.content?.parts ?? [])
            .filter((part) => part.thought !== true)
            .map((part) => part.text)
            .filter(Boolean)
            .join(' ')
            .trim()

          // Never expose Gemini's thought parts, blocked replies, or answers
          // cut off by the output token limit.
          if (data.promptFeedback?.blockReason || candidate?.finishReason === 'SAFETY') {
            console.error(
              `[gemini] reply blocked (model="${model}", finishReason=${candidate?.finishReason ?? 'unknown'}, blockReason=${data.promptFeedback?.blockReason ?? 'none'})`,
            )
            return null
          }
          if (text && candidate?.finishReason !== 'MAX_TOKENS') {
            return text
          }
          console.error(
            `[gemini] empty or truncated reply from "${model}" (finishReason=${candidate?.finishReason ?? 'unknown'})`,
          )
        } catch (error) {
          console.error('[gemini] response was not JSON:', error.message)
          return null
        }
        if (modelIndex < models.length - 1) {
          console.warn(`[gemini] trying fallback model "${models[modelIndex + 1]}"`)
        }
        break
      }

      const detail = await response.text().catch(() => '')
      console.error(
        `[gemini] HTTP ${response.status} for model "${model}": ${detail.slice(0, 300)}`,
      )

      if (response.status === 429) {
        // Quotas can differ by model. Try the next configured model rather
        // than failing the visitor's question immediately.
        if (modelIndex < models.length - 1) {
          console.warn(`[gemini] trying fallback model "${models[modelIndex + 1]}" after rate limit`)
          break
        }
        return null
      }

      if (response.status === 404 && modelIndex < models.length - 1) {
        // A retired model must not block healthy later fallbacks.
        console.warn(`[gemini] trying fallback model "${models[modelIndex + 1]}"`)
        break
      }

      if (response.status !== 503) {
        return null
      }
      if (attempt === 0) {
        await wait(RETRY_DELAY_MS)
        continue
      }
      if (modelIndex < models.length - 1) {
        console.warn(`[gemini] trying fallback model "${models[modelIndex + 1]}"`)
      }
    }

  }

  return null
}

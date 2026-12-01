// daraja-api — one endpoint, safety-first.
//
// What lives here and why:
//  - POST /api/ask  : the exact contract src/lib/ask.ts promised in Stage 7
//  - the SAME emergency check as the browser, run again here. The browser
//    check can be bypassed (it is just JavaScript); this one cannot.
//  - the rate limiter and the CORS whitelist: a public, free-tier API must
//    be able to say "no".
//  - Stage 9.3 grounding: before every AI answer, the closest reviewed
//    guide passages are pulled from the Neon knowledge base and handed to
//    Gemini, so answers teach from Daraja's own guides, not pure memory.
//  - Grounding receipts: the guides that fed each answer travel back to the
//    frontend as `sources`, so the ask card can show what it taught from.
//
// What never lives here: secrets in code. Everything sensitive is read from
// .env, which is git-ignored.

import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import { generateAnswer } from './provider.js'
import { detectEmergency, EMERGENCY_REPLIES } from './safety.js'
import { retrieveContext, buildContextBlock } from './retrieval.js'

const app = express()
const PORT = Number(process.env.PORT) || 3001

// Who may call this API. Anything not on this list is rejected by the
// browser itself before a single request leaves it. Locally that is Vite's
// dev server; the Vercel URL joins this list in Stage 8.3.
const allowedOrigins = (process.env.ALLOWED_ORIGINS ?? 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

app.use(cors({ origin: allowedOrigins }))
// Ask-page messages are short. 10kb is a generous ceiling that still blocks
// abuse.
app.use(express.json({ limit: '10kb' }))

const MAX_HISTORY_MESSAGES = 6
const MAX_HISTORY_MESSAGE_CHARS = 1500
const MAX_HISTORY_CHARS = 1500

function validateHistory(value) {
  if (value === undefined) return []
  if (!Array.isArray(value)) return null

  const history = []
  for (const item of value) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) return null
    const keys = Object.keys(item)
    if (keys.length !== 2 || !keys.includes('role') || !keys.includes('text')) return null
    if ((item.role !== 'user' && item.role !== 'assistant') || typeof item.text !== 'string') return null
    const text = item.text.trim()
    if (!text) return null
    history.push({ role: item.role, text: text.slice(0, MAX_HISTORY_MESSAGE_CHARS) })
  }

  const recent = history.slice(-MAX_HISTORY_MESSAGES)
  while (recent.length > 0 && recent.reduce((total, message) => total + message.text.length, 0) > MAX_HISTORY_CHARS) {
    recent.shift()
  }
  return recent
}

// A tiny in-memory rate limiter: 10 questions per minute per IP.
// Free tiers are killed by abuse, not by honest visitors.
const WINDOW_MS = 60_000
const MAX_PER_WINDOW = 10
const hits = new Map()

const cleanupRateLimits = setInterval(() => {
  const now = Date.now()
  for (const [ip, times] of hits) {
    const recent = times.filter((time) => now - time < WINDOW_MS)
    if (recent.length) hits.set(ip, recent)
    else hits.delete(ip)
  }
}, WINDOW_MS)
cleanupRateLimits.unref?.()

function rateLimit(request, response, next) {
  const key = request.ip ?? 'unknown'
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter(
    (time) => now - time < WINDOW_MS,
  )
  if (recent.length >= MAX_PER_WINDOW) {
    return response.status(429).json({ error: 'too_many_requests' })
  }
  recent.push(now)
  hits.set(key, recent)
  next()
}

// Health check — Render's dashboard pings this, and so do you, to know the
// server is alive without spending an AI request.
app.get('/health', (_request, response) => {
  response.json({ ok: true, service: 'daraja-api' })
})

app.post('/api/ask', rateLimit, async (request, response) => {
  // 1. Validate — never trust the network.
  const question =
    typeof request.body?.question === 'string'
      ? request.body.question.trim()
      : ''
  const language = request.body?.language

  if (!question) {
    return response.status(400).json({ error: 'empty_question' })
  }
  if (question.length > 600) {
    return response.status(400).json({ error: 'question_too_long' })
  }
  if (language !== 'en' && language !== 'sw') {
    return response.status(400).json({ error: 'invalid_language' })
  }
  const history = validateHistory(request.body?.history)
  if (!history) {
    return response.status(400).json({ error: 'invalid_history' })
  }

  // 2. The safety check, again, on the server. Two independent checks are
  //    safer than one — this backstop covers direct API calls and any
  //    browser whose JavaScript check failed.
  if (detectEmergency(question)) {
    return response.json({ answer: EMERGENCY_REPLIES[language], sources: [] })
  }

  // 3. Ground the answer: pull the closest reviewed guide passages out of
  //    the Neon knowledge base (Stage 9.2's guide_chunks table). If nothing
  //    relevant is found — or Neon is briefly waking up — context stays
  //    empty and Gemini answers from the constitution alone. The ask page
  //    never breaks because the knowledge base had a bad day.
  //    The guides that fed the answer are collected as `sources` — one chip
  //    per guide, preferring the passage in the reply language.
  let context = ''
  let sources = []
  try {
    const { relevant } = await retrieveContext(question)
    context = buildContextBlock(relevant)

    const seen = new Set()
    for (const pass of [language, 'any']) {
      for (const chunk of relevant) {
        if (pass !== 'any' && chunk.language !== pass) continue
        if (seen.has(chunk.guide_slug)) continue
        seen.add(chunk.guide_slug)
        sources.push({ slug: chunk.guide_slug, title: chunk.guide_title })
      }
    }

    console.log(
      `[ask] grounded with ${relevant.length} guide chunk(s) from ${sources.length} guide(s)`,
    )
  } catch {
    console.error(
      '[ask] retrieval failed — answering without guide context',
    )
  }

  // 4. A real answer, or an honest failure — never a made-up reply.
  try {
    const text = await generateAnswer({ question, history, language, context })
    if (!text) {
      return response.status(503).json({ error: 'ai_unavailable' })
    }
    return response.json({ answer: text, sources })
  } catch {
    console.error('[ask] unexpected failure while producing a response')
    return response.status(503).json({ error: 'ai_unavailable' })
  }
})

app.listen(PORT, () => {
  console.log(`daraja-api listening on http://localhost:${PORT}`)
  console.log(`allowed origins: ${allowedOrigins.join(', ')}`)
  console.log(
    process.env.GEMINI_API_KEY
      ? `gemini: key loaded, model "${process.env.GEMINI_MODEL || 'gemini-3.6-flash'}"`
      : 'gemini: NO KEY — every question will return 503 until you set GEMINI_API_KEY',
  )
})

// The bridge between the chat UI and Daraja's backend.
//
// The contract (promised in Stage 7, honoured in Stage 8):
//   sendQuestion(question, language) -> { kind: 'answer', text } | { kind: 'offline' }
//   POST to VITE_API_URL with { question, language } -> { answer } expected
//
// Any failure — wrong URL, server asleep, rate limit, missing answer — is
// reported as { kind: 'offline' } so the page can answer honestly. The UI
// never invents content and never hides a failure.
//
// API keys stay on the server. The browser only ever talks to our own API,
// so the AI key is never shipped to any visitor.

export type AskResult =
  | { kind: 'offline' } // no backend reachable — answer honestly
  | {
      kind: 'answer'
      text: string
      sources: { slug: string; title: string }[]
    }

export interface ChatTurn {
  role: 'user' | 'assistant'
  text: string
}

function trimHistory(history: ChatTurn[]): ChatTurn[] {
  const recent = history.slice(-6).map((turn) => ({
    role: turn.role,
    text: turn.text.trim().slice(0, 1200),
  }))
  while (recent.length > 0 && recent.reduce((total, turn) => total + turn.text.length, 0) > 1500) {
    recent.shift()
  }
  return recent
}

// Use the same-origin Vite proxy in development and a same-origin API route
// by default in production. Deployments with a separate API can override it.
const API_URL = (import.meta.env.VITE_API_URL as string | undefined) || '/api/ask'
const REQUEST_TIMEOUT_MS = 50_000

export async function sendQuestion(
  question: string,
  language: 'en' | 'sw',
  history: ChatTurn[] = [],
): Promise<AskResult> {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, language, history: trimHistory(history) }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    })
    if (!response.ok) {
      return { kind: 'offline' }
    }
    const data = (await response.json()) as {
      answer?: string
      sources?: { slug: string; title: string }[]
    }
    if (!data.answer) {
      return { kind: 'offline' }
    }
    return {
      kind: 'answer',
      text: data.answer,
      sources: Array.isArray(data.sources)
        ? data.sources.filter((source) =>
            source && typeof source.slug === 'string' && typeof source.title === 'string',
          )
        : [],
    }
  } catch {
    return { kind: 'offline' }
  }
}

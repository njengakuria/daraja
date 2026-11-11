// The bridge between the chat UI and Daraja's future backend.
//
// Stage 7 (now): no backend exists yet, so sendQuestion() returns
// { kind: 'offline' } immediately and the page answers honestly — no fake
// answers, ever.
//
// Stage 8: we deploy the Express server, set VITE_API_URL to its Render URL
// in a .env file, and this exact function starts returning real answers.
// Nothing in AskPage.tsx will need to change.
//
// API keys stay on the server. The browser only ever talks to our own API.

export type AskResult =
  | { kind: 'offline' } // no backend reachable — answer honestly
  | { kind: 'answer'; text: string } // a real answer from the knowledge base

const API_URL = import.meta.env.VITE_API_URL as string | undefined

export async function sendQuestion(question: string): Promise<AskResult> {
  // No backend configured yet: say so honestly instead of pretending.
  if (!API_URL) {
    return { kind: 'offline' }
  }

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question }),
    })
    if (!response.ok) {
      return { kind: 'offline' }
    }
    const data = (await response.json()) as { answer?: string }
    if (!data.answer) {
      return { kind: 'offline' }
    }
    return { kind: 'answer', text: data.answer }
  } catch {
    return { kind: 'offline' }
  }
}
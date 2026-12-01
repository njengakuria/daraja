import { askGemini } from './gemini.js'

const providers = { gemini: askGemini }

// TODO(owner): Resolve Gemini API age terms before launch. This product is designed for users under 18.
export function generateAnswer({ question, history, language, context }) {
  const providerName = (process.env.AI_PROVIDER || 'gemini').trim().toLowerCase()
  const provider = providers[providerName]
  if (!provider) throw new Error('Unsupported AI_PROVIDER')
  return provider({ question, history, language, context })
}

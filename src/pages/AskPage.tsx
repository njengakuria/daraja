import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import {
  ArrowRight,
  BookOpen,
  SendHorizontal,
  ShieldCheck,
  TriangleAlert,
  Unplug,
} from 'lucide-react'
import { useI18n } from '@/i18n/LanguageContext'
import { Button } from '@/components/ui/Button'
import { sendQuestion } from '@/lib/ask'
import { detectEmergency } from '@/lib/safety'

// One message in the conversation.
// - 'welcome'   Daraja's greeting — rendered live from the dictionary, so it
//               switches language instantly with the toggle
// - 'text'      a typed message (user) or a backend answer (assistant)
// - 'emergency' the bilingual safety card — rendered live from the dictionary
// - 'offline'   the honest "not connected yet" card
interface ChatMessage {
  id: number
  role: 'user' | 'assistant'
  kind: 'welcome' | 'text' | 'emergency' | 'offline'
  text?: string
}

export default function AskPage() {
  const { dict } = useI18n()
  const ask = dict.ask

  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 0, role: 'assistant', kind: 'welcome' },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const nextId = useRef(1)
  const listRef = useRef<HTMLDivElement>(null)

  // Keep the newest message in view as the conversation grows.
  useEffect(() => {
    const list = listRef.current
    if (list) {
      list.scrollTo({ top: list.scrollHeight, behavior: 'smooth' })
    }
  }, [messages, isTyping])

  // Sends one question. Returns true when the message was accepted, so the
  // form knows whether to clear the input.
  function submitQuestion(rawQuestion: string): boolean {
    const question = rawQuestion.trim()
    if (!question || isTyping) {
      return false
    }

    const userId = nextId.current++
    setMessages((previous) => [
      ...previous,
      { id: userId, role: 'user', kind: 'text', text: question },
    ])

    // Safety first: the emergency check runs locally and instantly on every
    // message — it never waits for a server to answer.
    if (detectEmergency(question)) {
      const alertId = nextId.current++
      setMessages((previous) => [
        ...previous,
        { id: alertId, role: 'assistant', kind: 'emergency' },
      ])
      return true
    }

    setIsTyping(true)
    void sendQuestion(question).then((result) => {
      const answerId = nextId.current++
      setMessages((previous) => [
        ...previous,
        result.kind === 'answer'
          ? { id: answerId, role: 'assistant', kind: 'text', text: result.text }
          : { id: answerId, role: 'assistant', kind: 'offline' },
      ])
      setIsTyping(false)
    })
    return true
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitQuestion(input)) {
      setInput('')
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
      {/* Page header */}
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-terra-dark">
          {ask.eyebrow}
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          {ask.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{ask.lead}</p>
      </div>

      {/* Safety by design */}
      <div className="mt-6 flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-line sm:items-center">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest-green/10 text-forest-green">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        </span>
        <p className="text-sm leading-relaxed text-muted">{ask.safetyNote}</p>
      </div>

      {/* Honest status: in this stage the AI is not wired up yet */}
      <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-terra-dark/10 px-4 py-1.5 text-xs font-bold text-terra-dark">
        <Unplug className="h-3.5 w-3.5" aria-hidden="true" />
        {ask.statusBadge}
      </p>

      {/* Suggested questions */}
      <div className="mt-4">
        <p className="text-sm font-bold text-ink">{ask.suggestionsLabel}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {ask.suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => submitQuestion(suggestion)}
              disabled={isTyping}
              className="cursor-pointer rounded-full bg-white px-4 py-2 text-sm font-semibold text-deep-teal ring-1 ring-line transition-colors hover:bg-deep-teal/5 hover:ring-deep-teal/40 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/70"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Chat panel */}
      <div className="mt-8 overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-line">
        <div
          ref={listRef}
          role="log"
          aria-live="polite"
          className="flex h-[380px] flex-col gap-4 overflow-y-auto scroll-smooth p-5 sm:h-[440px] sm:p-6"
        >
          {messages.map((message) => (
            <ChatBubble key={message.id} message={message} />
          ))}
          {isTyping && <TypingBubble />}
        </div>

        <form onSubmit={handleSubmit} className="border-t border-line p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <label htmlFor="ask-input" className="sr-only">
              {ask.inputLabel}
            </label>
            <input
              id="ask-input"
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={ask.inputPlaceholder}
              autoComplete="off"
              className="h-11 min-w-0 flex-1 rounded-full border border-line bg-ivory px-4 text-sm text-ink placeholder:text-muted/70 focus:border-deep-teal/50 focus:outline-none focus:ring-2 focus:ring-deep-teal/20"
            />
            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={!input.trim() || isTyping}
            >
              <SendHorizontal className="h-4 w-4" aria-hidden="true" />
              {ask.send}
            </Button>
          </div>
        </form>
      </div>

      {/* Closing medical line */}
      <p className="mt-6 text-sm leading-relaxed text-muted">
        {ask.disclaimer}{' '}
        <Link
          to="/medical-disclaimer"
          className="font-bold text-terra-dark underline-offset-2 hover:underline"
        >
          {ask.disclaimerLink}
        </Link>
      </p>
    </main>
  )
}

function ChatBubble({ message }: { message: ChatMessage }) {
  const { dict } = useI18n()
  const ask = dict.ask

  // The visitor's own words, right-aligned in deep teal.
  if (message.role === 'user') {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-br-md bg-deep-teal px-4 py-3 text-sm leading-relaxed text-white sm:max-w-[75%]">
          {message.text}
        </div>
      </div>
    )
  }

  // The safety card — the one message that must never be missed.
  if (message.kind === 'emergency') {
    return (
      <div className="flex justify-start">
        <div className="max-w-full rounded-2xl rounded-bl-md bg-terra-deep p-5 text-white sm:max-w-[85%]">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15">
              <TriangleAlert className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-extrabold">{ask.emergency.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/90">
                {ask.emergency.body}
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // The honest "not connected yet" card with a real way forward.
  if (message.kind === 'offline') {
    return (
      <div className="flex justify-start">
        <div className="max-w-full rounded-2xl rounded-bl-md bg-sand/60 p-5 ring-1 ring-line sm:max-w-[85%]">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-terra-dark/10 text-terra-dark">
              <Unplug className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-extrabold text-ink">{ask.offline.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {ask.offline.body}
              </p>
              <Link
                to="/learn"
                className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-terra-dark underline-offset-2 hover:underline"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                {ask.offline.link}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // The greeting and (in Stage 8) real answers share the plain bubble.
  const content = message.kind === 'welcome' ? ask.welcome : message.text
  return (
    <div className="flex justify-start">
      <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-sand px-4 py-3 text-sm leading-relaxed text-ink sm:max-w-[75%]">
        {content}
      </div>
    </div>
  )
}

function TypingBubble() {
  const { dict } = useI18n()
  return (
    <div className="flex justify-start" role="status">
      <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md bg-sand px-4 py-3.5">
        <span className="h-2 w-2 animate-bounce rounded-full bg-deep-teal/60" />
        <span
          className="h-2 w-2 animate-bounce rounded-full bg-deep-teal/60"
          style={{ animationDelay: '150ms' }}
        />
        <span
          className="h-2 w-2 animate-bounce rounded-full bg-deep-teal/60"
          style={{ animationDelay: '300ms' }}
        />
        <span className="sr-only">{dict.ask.thinking}</span>
      </div>
    </div>
  )
}
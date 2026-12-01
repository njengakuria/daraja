import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { ArrowRight, BookOpen, MapPin, SendHorizontal, ShieldCheck, TriangleAlert, Unplug } from 'lucide-react'
import { useI18n } from '@/i18n/LanguageContext'
import { Button } from '@/components/ui/Button'
import { sendQuestion, type ChatTurn } from '@/lib/ask'
import { detectEmergency } from '@/lib/safety'

type MessageKind = 'welcome' | 'text' | 'emergency' | 'offline'

interface ChatMessage {
  id: number
  role: 'user' | 'assistant'
  kind: MessageKind
  text: string
  title?: string
  body?: string
  link?: string
  generalInfoLabel?: string
  sourceHeading?: string
  sources?: { slug: string; title: string }[]
}

export default function AskPage() {
  const { dict, language } = useI18n()
  const ask = dict.ask
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    { id: 0, role: 'assistant', kind: 'welcome', text: ask.welcome },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const nextId = useRef(1)
  const requestVersion = useRef(0)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, isTyping])

  function clearConversation() {
    requestVersion.current += 1
    setIsTyping(false)
    setMessages([{ id: nextId.current++, role: 'assistant', kind: 'welcome', text: ask.welcome }])
    setInput('')
  }

  function submitQuestion(rawQuestion: string): boolean {
    const question = rawQuestion.trim()
    if (!question || isTyping || question.length > 600) return false

    const requestLanguage = language
    const requestCopy = ask
    const history: ChatTurn[] = messages
      .filter((message) => message.kind === 'text' || message.kind === 'welcome' || message.kind === 'emergency')
      .map(({ role, text }) => ({ role, text }))
      .slice(-6)

    setMessages((previous) => [
      ...previous,
      { id: nextId.current++, role: 'user', kind: 'text', text: question },
    ])

    if (detectEmergency(question)) {
      setMessages((previous) => [
        ...previous,
        { id: nextId.current++, role: 'assistant', kind: 'emergency', text: requestCopy.emergency.body, title: requestCopy.emergency.title },
      ])
      return true
    }

    const version = ++requestVersion.current
    setIsTyping(true)
    void sendQuestion(question, requestLanguage, history).then((result) => {
      if (version !== requestVersion.current) return
      const reply: ChatMessage = result.kind === 'answer'
        ? { id: nextId.current++, role: 'assistant', kind: 'text', text: result.text, generalInfoLabel: requestCopy.generalInfo, sourceHeading: requestCopy.sourceLabel, sources: result.sources }
        : { id: nextId.current++, role: 'assistant', kind: 'offline', text: '', title: requestCopy.offline.title, body: requestCopy.offline.body, link: requestCopy.offline.link }
      setMessages((previous) => [...previous, reply])
      setIsTyping(false)
    })
    return true
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitQuestion(input)) setInput('')
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-terra-dark">{ask.eyebrow}</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{ask.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{ask.lead}</p>
      </header>

      <section aria-label={ask.safetyNote} className="mt-6 flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-line sm:items-center">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest-green/10 text-forest-green">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        </span>
        <p className="text-sm leading-relaxed text-muted">{ask.safetyNote}</p>
      </section>

      <section className="mt-7" aria-labelledby="ask-suggestions">
        <h2 id="ask-suggestions" className="text-sm font-bold text-ink">{ask.suggestionsLabel}</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {ask.suggestions.map((suggestion) => (
            <button key={suggestion} type="button" onClick={() => submitQuestion(suggestion)} disabled={isTyping} className="min-h-11 cursor-pointer rounded-full bg-white px-4 py-2 text-sm font-semibold text-deep-teal ring-1 ring-line transition-colors hover:bg-deep-teal/5 hover:ring-deep-teal/40 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/70">
              {suggestion}
            </button>
          ))}
        </div>
      </section>

      <section aria-label={ask.title} className="mt-7 overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-line">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
          <p className="text-sm font-bold text-ink">{ask.title}</p>
          <Button type="button" variant="ghost" size="sm" onClick={clearConversation}>{ask.clearConversation}</Button>
        </div>
        <div ref={listRef} role="log" aria-live="polite" aria-relevant="additions" aria-label={ask.title} className="flex h-[380px] flex-col gap-4 overflow-y-auto scroll-smooth p-4 sm:h-[440px] sm:p-6">
          {messages.map((message) => <ChatBubble key={message.id} message={message} copy={ask} />)}
          {isTyping && <TypingBubble label={ask.thinking} />}
        </div>
        <form onSubmit={handleSubmit} className="border-t border-line p-4 sm:p-5">
          <div className="flex items-center gap-2 sm:gap-3">
            <label htmlFor="ask-input" className="sr-only">{ask.inputLabel}</label>
            <input id="ask-input" type="text" value={input} onChange={(event) => setInput(event.target.value)} placeholder={ask.inputPlaceholder} maxLength={600} autoComplete="off" className="h-11 min-w-0 flex-1 rounded-full border border-line bg-ivory px-4 text-sm text-ink placeholder:text-muted/70 focus:border-deep-teal/50 focus:outline-none focus:ring-2 focus:ring-deep-teal/20" />
            <Button type="submit" variant="primary" size="md" disabled={!input.trim() || isTyping} className="shrink-0 px-4 sm:px-6">
              <SendHorizontal className="h-4 w-4" aria-hidden="true" />{ask.send}
            </Button>
          </div>
        </form>
      </section>

      <nav aria-label={ask.linksTitle} className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm font-bold">
        <Link to="/find-a-dentist" className="inline-flex min-h-11 items-center gap-1.5 text-deep-teal underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/70"><MapPin className="h-4 w-4" aria-hidden="true" />{ask.findDentistLink}</Link>
        <Link to="/medical-disclaimer" className="inline-flex min-h-11 items-center gap-1.5 text-deep-teal underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/70"><TriangleAlert className="h-4 w-4" aria-hidden="true" />{ask.disclaimerLink}</Link>
        <Link to="/contact" className="inline-flex min-h-11 items-center gap-1.5 text-deep-teal underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/70">{ask.contactLink}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
      </nav>
    </main>
  )
}

function ChatBubble({ message, copy }: { message: ChatMessage; copy: typeof import('@/i18n/en').en.ask }) {
  if (message.role === 'user') {
    return <div className="flex justify-end"><div className="max-w-[90%] break-words rounded-2xl rounded-br-md bg-deep-teal px-4 py-3 text-sm leading-relaxed text-white">{message.text}</div></div>
  }

  if (message.kind === 'emergency') {
    return <div className="flex justify-start"><div role="alert" className="max-w-full rounded-2xl rounded-bl-md bg-terra-deep p-4 text-white sm:max-w-[90%]"><div className="flex items-start gap-3"><TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" /><div><p className="font-extrabold">{message.title}</p><p className="mt-1.5 text-sm leading-relaxed text-white/95">{message.text}</p></div></div></div></div>
  }

  if (message.kind === 'offline') {
    return <div className="flex justify-start"><div role="status" className="max-w-full rounded-2xl rounded-bl-md bg-sand/60 p-4 ring-1 ring-line sm:max-w-[90%]"><div className="flex items-start gap-3"><Unplug className="mt-0.5 h-5 w-5 shrink-0 text-terra-dark" aria-hidden="true" /><div><p className="font-extrabold text-ink">{message.title}</p><p className="mt-1.5 text-sm leading-relaxed text-muted">{message.body}</p><Link to="/learn" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-terra-dark underline underline-offset-2"><BookOpen className="h-4 w-4" aria-hidden="true" />{message.link}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></div></div></div></div>
  }

  return (
    <div className="flex justify-start">
      <div className="max-w-[95%] break-words rounded-2xl rounded-bl-md bg-sand px-4 py-3 text-sm leading-relaxed text-ink sm:max-w-[85%]">
        {message.kind === 'text' && message.sources && message.sources.length === 0 && (
          <p className="mb-2 text-xs font-semibold text-muted">{message.generalInfoLabel ?? copy.generalInfo}</p>
        )}
        <AnswerText text={message.text} />
        {message.sources && message.sources.length > 0 && <div className="mt-3 border-t border-line pt-2"><p className="text-xs font-bold text-muted">{message.sourceHeading ?? copy.sourceLabel}</p><ul className="mt-1 list-disc pl-5">{message.sources.map((source) => <li key={source.slug}><Link to={`/learn/${encodeURIComponent(source.slug)}`} className="font-semibold text-deep-teal underline underline-offset-2">{source.title}</Link></li>)}</ul></div>}
      </div>
    </div>
  )
}

function AnswerText({ text }: { text: string }) {
  const blocks: { kind: 'paragraph' | 'list'; lines: string[] }[] = []
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed) continue
    if (/^[-*]\s+/.test(trimmed)) {
      const previous = blocks.at(-1)
      if (previous?.kind === 'list') previous.lines.push(trimmed.replace(/^[-*]\s+/, ''))
      else blocks.push({ kind: 'list', lines: [trimmed.replace(/^[-*]\s+/, '')] })
    } else {
      blocks.push({ kind: 'paragraph', lines: [trimmed] })
    }
  }
  return <div className="space-y-2">{blocks.map((block, index) => block.kind === 'list'
    ? <ul key={index} className="list-disc space-y-1 pl-5">{block.lines.map((line) => <li key={line}>{line}</li>)}</ul>
    : <p key={index}>{block.lines.join(' ')}</p>)}</div>
}

function TypingBubble({ label }: { label: string }) {
  return <div className="flex justify-start" role="status"><div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md bg-sand px-4 py-3.5"><span className="h-2 w-2 animate-bounce rounded-full bg-deep-teal/60" /><span className="h-2 w-2 animate-bounce rounded-full bg-deep-teal/60" style={{ animationDelay: '150ms' }} /><span className="h-2 w-2 animate-bounce rounded-full bg-deep-teal/60" style={{ animationDelay: '300ms' }} /><span className="sr-only">{label}</span></div></div>
}

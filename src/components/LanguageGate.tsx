import { Logo } from '@/components/Logo'
import type { Language } from '@/i18n/language'

interface LanguageGateProps {
  onChoose: (language: Language) => void
}

// The gate is intentionally bilingual: it is the one screen every visitor
// sees before any language preference exists, so it speaks both at once.
const options = [
  { language: 'en', title: 'English', subtitle: 'Continue in English', badge: 'EN' },
  { language: 'sw', title: 'Kiswahili', subtitle: 'Endelea kwa Kiswahili', badge: 'SW' },
] as const

export function LanguageGate({ onChoose }: LanguageGateProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-ivory px-4 py-12">
      <div className="animate-fade-up flex w-full max-w-2xl flex-col items-center text-center">
        <Logo size="lg" />

        <h1 className="mt-10 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
          Karibu DARAJA
        </h1>
        <p className="mt-4 text-lg text-muted">
          Choose your language <span aria-hidden="true">·</span> Chagua lugha yako
        </p>

        <div className="mt-10 grid w-full gap-4 sm:grid-cols-2">
          {options.map((option) => (
            <button
              key={option.language}
              type="button"
              onClick={() => onChoose(option.language)}
              className="group cursor-pointer rounded-3xl bg-white p-8 text-center ring-1 ring-line transition-all duration-200 hover:-translate-y-1 hover:shadow-lift hover:ring-deep-teal/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/70"
            >
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-deep-teal/10 text-sm font-extrabold tracking-wide text-deep-teal transition-colors group-hover:bg-deep-teal group-hover:text-white">
                {option.badge}
              </span>
              <span className="mt-5 block text-2xl font-extrabold text-ink">
                {option.title}
              </span>
              <span className="mt-1 block text-sm text-muted">{option.subtitle}</span>
            </button>
          ))}
        </div>

        <p className="mt-10 text-sm leading-relaxed text-muted">
          You can change the language anytime from the menu.
          <br />
          Unaweza kubadilisha lugha wakati wowote kutoka menyu.
        </p>
      </div>
    </main>
  )
}
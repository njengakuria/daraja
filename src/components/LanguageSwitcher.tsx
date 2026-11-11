import type { Language } from '@/i18n/language'
import { useI18n } from '@/i18n/LanguageContext'
import { cn } from '@/lib/utils'

const options: Language[] = ['en', 'sw']

// The permanent language control: visible on every page, in the navbar.
// The current choice is saved on the device, but a click changes it at
// any point — the newest choice simply overwrites the saved one.
export function LanguageSwitcher({ className }: { className?: string }) {
  const { language, setLanguage } = useI18n()
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full bg-white p-1 ring-1 ring-line',
        className,
      )}
    >
      {options.map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => setLanguage(lang)}
          title="Change language · Badilisha lugha"
          aria-pressed={lang === language}
          className={cn(
            'cursor-pointer rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/70',
            lang === language
              ? 'bg-deep-teal text-white'
              : 'text-muted hover:text-deep-teal',
          )}
        >
          {lang === 'en' ? 'EN' : 'SW'}
        </button>
      ))}
    </div>
  )
}
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { en, type Dictionary } from './en'
import { sw } from './sw'
import { readStoredLanguage, storeLanguage, type Language } from './language'
import { LanguageGate } from '@/components/LanguageGate'

const dictionaries: Record<Language, Dictionary> = { en, sw }

interface I18nValue {
  language: Language
  dict: Dictionary
  setLanguage: (language: Language) => void
}

const I18nContext = createContext<I18nValue | null>(null)

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext)
  if (!ctx) {
    throw new Error('useI18n must be used inside <LanguageProvider>')
  }
  return ctx
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Read localStorage once, synchronously, on first render — returning
  // visitors never see the gate, and there is no flash of wrong content.
  const [language, setLanguageState] = useState<Language | null>(() =>
    readStoredLanguage(),
  )

  // Keep the <html lang> attribute in sync for screen readers and search engines.
  useEffect(() => {
    document.documentElement.lang = language ?? 'en'
  }, [language])

  const value = useMemo<I18nValue | null>(
    () =>
      language
        ? { language, dict: dictionaries[language], setLanguage }
        : null,
    [language],
  )

  function setLanguage(next: Language) {
    setLanguageState(next)
    storeLanguage(next)
  }

  // No language chosen yet: show only the gate, nothing else.
  if (!value) {
    return <LanguageGate onChoose={setLanguage} />
  }

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
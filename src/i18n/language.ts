export type Language = 'en' | 'sw'

const STORAGE_KEY = 'daraja-language'

/** Returns the saved language, or null when the visitor has never chosen one. */
export function readStoredLanguage(): Language | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    return value === 'en' || value === 'sw' ? value : null
  } catch {
    // localStorage can be unavailable (private browsing, blocked storage)
    return null
  }
}

export function storeLanguage(language: Language): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, language)
  } catch {
    // Fail silently: choosing a language still works for this session
  }
}
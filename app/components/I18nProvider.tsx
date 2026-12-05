import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { translations, type TranslationDict } from '../i18n/translations'

export type Locale = 'zh' | 'en'

interface I18nContextValue {
  locale: Locale
  t: TranslationDict
  setLocale: (locale: Locale) => void
  toggleLocale: () => void
}

const STORAGE_KEY = 'weiz-locale'

function detectBrowserLocale(): Locale {
  if (typeof window === 'undefined') return 'zh'
  const lang = (navigator.languages?.[0] || navigator.language || '').toLowerCase()
  return lang.startsWith('zh') ? 'zh' : 'en'
}

const I18nContext = createContext<I18nContextValue>({
  locale: 'zh',
  t: translations.zh,
  setLocale: () => {},
  toggleLocale: () => {}
})

export function useI18n() {
  return useContext(I18nContext)
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('zh')

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'zh' || saved === 'en') {
      setLocaleState(saved)
    } else {
      setLocaleState(detectBrowserLocale())
    }
  }, [])

  useEffect(() => {
    const t = translations[locale]
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en'
    document.title = t.meta.title
    const descMeta = document.querySelector('meta[name="description"]')
    if (descMeta) {
      descMeta.setAttribute('content', t.meta.description)
    }
    const keywordsMeta = document.querySelector('meta[name="keywords"]')
    if (keywordsMeta) {
      keywordsMeta.setAttribute('content', t.meta.keywords)
    }
  }, [locale])

  const setLocale = (next: Locale) => {
    setLocaleState(next)
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, next)
    }
  }

  const toggleLocale = () => {
    setLocale(locale === 'zh' ? 'en' : 'zh')
  }

  return (
    <I18nContext.Provider value={{ locale, t: translations[locale], setLocale, toggleLocale }}>
      {children}
    </I18nContext.Provider>
  )
}

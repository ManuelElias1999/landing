import type { Ref } from 'vue'
import type { PopupTranslations } from './popup'

export type Language = 'en' | 'es'

export interface TranslationKeys {
  [key: string]: string | string[] | TranslationKeys | any
  popups: PopupTranslations
}

export interface LanguageState {
  current: Language
  available: Language[]
  translations: Record<Language, TranslationKeys>
}

export interface LanguageComposable {
  currentLanguage: Ref<Language>
  setLanguage: (lang: Language) => void
  t: (key: string) => any
  isLanguage: (lang: Language) => boolean
}
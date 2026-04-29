import { ref, computed } from 'vue'
import type { Language, TranslationKeys } from '@/types/language'

// Global state
const currentLanguage = ref<Language>('en')
const translations = ref<Record<Language, TranslationKeys>>({
  en: {} as TranslationKeys,
  es: {} as TranslationKeys
})

// Session storage key
const STORAGE_KEY = 'skylos-language'

// Load language from session storage on initialization
const loadLanguageFromStorage = (): Language => {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY)
    if (stored && (stored === 'en' || stored === 'es')) {
      return stored as Language
    }
  } catch (error) {
    console.warn('Failed to load language from session storage:', error)
  }
  return 'en' // Default fallback
}

// Save language to session storage
const saveLanguageToStorage = (lang: Language): void => {
  try {
    sessionStorage.setItem(STORAGE_KEY, lang)
  } catch (error) {
    console.warn('Failed to save language to session storage:', error)
  }
}

// Initialize language from storage
currentLanguage.value = loadLanguageFromStorage()

const getNestedTranslation = (obj: TranslationKeys, path: string[]): any => {
  let current: any = obj
  for (const key of path) {
    if (current && typeof current === 'object' && key in current) {
      current = current[key]
    } else {
      return undefined
    }
  }
  return current
}

export const useLanguage = () => {
  const setLanguage = (lang: Language): void => {
    currentLanguage.value = lang
    saveLanguageToStorage(lang)
  }

  const setTranslations = (lang: Language, translationData: TranslationKeys): void => {
    translations.value[lang] = translationData
  }

  const t = (key: string): any => {
    const keys = key.split('.')
    const currentTranslations = translations.value[currentLanguage.value]
    const englishTranslations = translations.value.en

    // Try current language first
    let translation = getNestedTranslation(currentTranslations, keys)

    // Fallback to English if not found
    if (translation === undefined && currentLanguage.value !== 'en') {
      translation = getNestedTranslation(englishTranslations, keys)
    }

    // Return translation or key as fallback
    if (translation !== undefined) {
      return translation
    }

    // Development warning for missing translations
    if (import.meta.env.DEV) {
      console.warn(`Missing translation for key: ${key}`)
    }

    return key
  }

  const isLanguage = (lang: Language): boolean => {
    return currentLanguage.value === lang
  }

  return {
    currentLanguage: computed(() => currentLanguage.value),
    setLanguage,
    setTranslations,
    t,
    isLanguage
  }
}
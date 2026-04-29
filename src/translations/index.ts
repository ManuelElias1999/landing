import { en } from './en'
import { es } from './es'
import { useLanguage } from '@/composables/useLanguage'

// Initialize translations
export const initializeTranslations = () => {
  const { setTranslations } = useLanguage()
  
  setTranslations('en', en)
  setTranslations('es', es)
}

export { en, es }
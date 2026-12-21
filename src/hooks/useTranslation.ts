import { dictionaries } from '@/i18n/dictionaries'
import { useLanguageStore } from '@/stores/useLanguageStore'

export const useTranslation = () => {
  const language = useLanguageStore(state => state.language)

  const translations = dictionaries[language]

  return translations
}

import fr from './locales/fr.json'
import en from './locales/en.json'
import es from './locales/es.json'
import type { Dictionary, Language } from './i18n.types'

export const dictionaries: Record<Language, Dictionary> = {
  fr,
  en,
  es,
}
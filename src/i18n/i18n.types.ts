import type fr from './locales/fr.json'


export type Language = 'fr' | 'en' | 'es'

export type Dictionary = typeof fr


export interface LanguageStore {
  language: Language
  setLanguage: (language: Language) => void
}
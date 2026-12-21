import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { LanguageStore } from '@/i18n/i18n.types'





export const useLanguageStore = create<LanguageStore>()(
   persist(
    (set) => ({
      language: 'fr',

      setLanguage: (language) => set({ language }),
    }),
    {
      name: 'marieta-law-language',
      partialize: (state) => ({
        language: state.language,
      }),
    }
  )
)
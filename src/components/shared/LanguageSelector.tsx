import type { Language } from "@/i18n/i18n.types";
import  { useLanguageStore } from "@/stores/useLanguageStore";





const languages: { value: Language; label: string }[] = [
  { value: 'fr', label: 'FR' },
  { value: 'en', label: 'EN' },
  { value: 'es', label: 'ES' },
]

export const LanguageSelector = () => {
 const language = useLanguageStore((state) => state.language)
  const setLanguage = useLanguageStore((state) => state.setLanguage)


  return (
    <div className="flex items-center gap-2">
      {languages.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          aria-pressed={language === value}
          onClick={() => setLanguage(value)}
          className={`rounded-md px-3 py-2 transition-colors ${
            language === value
              ? 'bg-slate-900 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

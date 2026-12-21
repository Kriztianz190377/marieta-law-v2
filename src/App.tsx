import { useTranslation } from './hooks/useTranslation'
import './App.css'
import { LanguageSelector } from './components/shared/LanguageSelector'

function App () {
  const t = useTranslation()

  return (
    <main className='space-y-5 p-10'>
      <LanguageSelector />
      <h1 className='font-heading text-5xl font-bold'>{t.home.hero.title}</h1>

      <h2 className='text-3xl'>{t.home.hero.subtitle}</h2>
    </main>
  )
}

export default App

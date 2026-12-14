import { ArrowUp } from 'lucide-react'
import Navbar, { SECTIONS } from './components/Navbar'
import Hero from './sections/Hero'
import { About, Skills, Experience, Education } from './sections/Info'
import Projects from './sections/Projects'
import { Contact, Footer } from './sections/Contact'
import { useTheme, useActiveSection, useScrollProgress, useReveal } from './hooks/hooks'
export default function App() {
  const [theme, toggle] = useTheme()
  const active = useActiveSection(SECTIONS)
  const p = useScrollProgress()
  useReveal()
  return (
    <>
      <div className="bar" style={{ transform: `scaleX(${p})` }} aria-hidden="true" />
      <Navbar theme={theme} toggleTheme={toggle} active={active} />
      <main><Hero /><About /><Skills /><Experience /><Projects /><Education /><Contact /></main>
      <Footer />
      {p > 0.15 && <button className="btn primary fixed bottom-5 right-5 z-40 !p-3" aria-label="Back to top" onClick={() => scrollTo({ top: 0 })}><ArrowUp size={18} /></button>}
    </>
  )
}

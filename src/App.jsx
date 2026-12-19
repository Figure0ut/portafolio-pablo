import React, { useEffect, useState } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { useLanguage } from './hooks/useLanguage'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { TerminalModal } from './components/TerminalModal'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Experience } from './sections/Experience'
import { Tools } from './sections/Tools'
import { Education } from './sections/Education'
import { Contact } from './sections/Contact'

function AppContent() {
  const [terminalOpen, setTerminalOpen] = useState(false)
  const { t, isSpanish } = useLanguage()

  useEffect(() => {
    document.documentElement.lang = isSpanish ? 'es' : 'en'
  }, [isSpanish])

  return (
    <>
      <a className="skip" href="#main">{t('nav.skip')}</a>
      <Navbar onOpenTerminal={() => setTerminalOpen(true)} />
      <main id="main">
        <Hero />
        <Projects />
        <Experience />
        <Tools />
        <Education />
        <Contact />
      </main>
      <Footer />
      <TerminalModal isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}

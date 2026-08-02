import React, { useState } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { TerminalModal } from './components/TerminalModal'
import { KonamiEgg } from './components/KonamiEgg'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Projects } from './sections/Projects'
import { Experience } from './sections/Experience'
import { TechStack } from './sections/TechStack'
import { Education } from './sections/Education'
import { Contact } from './sections/Contact'

function AppContent() {
  const [terminalOpen, setTerminalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300 font-sans selection:bg-cyan-500 selection:text-slate-950">
      <Navbar onOpenTerminal={() => setTerminalOpen(true)} />
      <main>
        <Hero onOpenTerminal={() => setTerminalOpen(true)} />
        <About />
        <Projects />
        <Experience />
        <TechStack />
        <Education />
        <Contact />
      </main>
      <Footer />
      <TerminalModal isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
      <KonamiEgg />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}

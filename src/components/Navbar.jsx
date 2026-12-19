import React, { useState } from 'react'
import { Menu, X, Moon, Sun, Terminal } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { useTheme } from '../hooks/useTheme'

export const Navbar = ({ onOpenTerminal }) => {
  const { t, toggleLanguage } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const isDark = theme === 'dark'

  const links = [
    ['#projects', t('nav.projects')],
    ['#experience', t('nav.experience')],
    ['#tools', t('nav.tools')],
    ['#education', t('nav.education')],
    ['#contact', t('nav.contact')],
  ]

  return (
    <header className="site-header">
      <div className="wrap">
        <a href="#main" className="brand">Pablo Bernal</a>
        <nav aria-label="Main">
          <div id="nav-links" className={`nav-links${open ? ' open' : ''}`}>
            {links.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
            ))}
          </div>
        </nav>
        <div className="nav-tools">
          <button className="text-btn" onClick={toggleLanguage} aria-label={t('nav.langSwitchLabel')}>
            {t('nav.langSwitch')}
          </button>
          <button className="icon-btn" onClick={toggleTheme} aria-label={isDark ? t('nav.themeLight') : t('nav.themeDark')} title={isDark ? t('nav.themeLight') : t('nav.themeDark')}>
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button className="icon-btn" onClick={onOpenTerminal} aria-label={t('nav.terminal')} title={t('nav.terminal')}>
            <Terminal size={17} />
          </button>
          <button
            className="icon-btn menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="nav-links"
            aria-label="Menu"
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
    </header>
  )
}

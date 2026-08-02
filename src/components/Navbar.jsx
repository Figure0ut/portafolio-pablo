import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Terminal, Menu, X, Code2 } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { ThemeToggle } from './ThemeToggle'
import { LangToggle } from './LangToggle'

export const Navbar = ({ onOpenTerminal }) => {
  const { t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: t('nav.about'), href: '#about' },
    { label: t('nav.projects'), href: '#projects' },
    { label: t('nav.experience'), href: '#experience' },
    { label: t('nav.tech'), href: '#tech' },
    { label: t('nav.education'), href: '#education' },
    { label: t('nav.contact'), href: '#contact' },
  ]

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-nav py-3 shadow-lg shadow-cyan-950/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo (F0 Logo Badge & Brand Name) */}
          <a
            href="#"
            className="flex items-center gap-2.5 group"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900 light:bg-slate-100 border border-slate-800 light:border-slate-300 group-hover:border-cyan-500/50 transition-all duration-300 overflow-hidden shadow-sm">
              <span className="font-heading font-black text-lg text-cyan-400 group-hover:scale-110 transition-transform">
                F0
              </span>
              <div className="absolute inset-0 bg-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-sm text-slate-100 light:text-slate-900 tracking-tight group-hover:text-cyan-400 transition-colors">
                Pablo Bernal <span className="text-cyan-400 font-mono text-xs font-semibold">/ Figure0ut</span>
              </span>
              <span className="text-[10px] font-mono text-slate-400 light:text-slate-500 tracking-wider">
                SOFTWARE ENGINEER
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 light:bg-slate-200/60 px-4 py-1.5 rounded-full border border-slate-800/80 light:border-slate-300/80 backdrop-blur-md">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-1.5 text-xs font-medium text-slate-300 light:text-slate-700 hover:text-cyan-400 light:hover:text-cyan-600 rounded-lg hover:bg-slate-800/50 light:hover:bg-slate-300/50 transition-all"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions (Terminal, Lang, Theme, Mobile Toggle) */}
          <div className="flex items-center gap-2">
            {/* Terminal Trigger Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenTerminal}
              className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-medium transition-all cursor-pointer"
              title="Open Interactive Terminal (>_)"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>&gt;_ {t('nav.terminal')}</span>
            </motion.button>

            <LangToggle />
            <ThemeToggle />

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-slate-900 light:bg-slate-200 border border-slate-800 light:border-slate-300 text-slate-300 light:text-slate-700 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden glass-nav border-t border-slate-800/80 light:border-slate-300 px-4 py-4 mt-3"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-sm font-medium text-slate-300 light:text-slate-700 hover:text-cyan-400 hover:bg-slate-800/40 rounded-lg transition-all"
                >
                  {item.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  if (onOpenTerminal) onOpenTerminal()
                }}
                className="flex items-center gap-2 px-3 py-2 mt-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-medium"
              >
                <Terminal className="w-4 h-4" />
                <span>&gt;_ Open Terminal</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

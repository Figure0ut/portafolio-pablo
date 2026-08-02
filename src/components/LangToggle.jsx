import React from 'react'
import { motion } from 'framer-motion'
import { Globe } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'

export const LangToggle = () => {
  const { isSpanish, toggleLanguage } = useLanguage()

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleLanguage}
      className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900/60 light:bg-slate-200/80 border border-slate-800 light:border-slate-300 text-xs font-mono font-medium text-slate-300 light:text-slate-700 hover:text-cyan-400 light:hover:text-cyan-600 transition-colors backdrop-blur-md cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
      aria-label="Toggle language"
    >
      <Globe className="w-3.5 h-3.5 text-cyan-400" />
      <span>{isSpanish ? '🇺🇸 EN' : '🇪🇸 ES'}</span>
    </motion.button>
  )
}

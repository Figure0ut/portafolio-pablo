import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Terminal, X, ShieldAlert } from 'lucide-react'

const KONAMI_CODE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
]

export const KonamiEgg = () => {
  const [inputPattern, setInputPattern] = useState([])
  const [activated, setActivated] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      setInputPattern((prev) => {
        const updated = [...prev, key].slice(-KONAMI_CODE.length)
        if (updated.join(',') === KONAMI_CODE.join(',')) {
          setActivated(true)
          return []
        }
        return updated
      })
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <AnimatePresence>
      {activated && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-lg">
          <motion.div
            initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="w-full max-w-lg glass-card border-2 border-cyan-400 p-6 rounded-3xl shadow-2xl shadow-cyan-500/50 text-center relative overflow-hidden"
          >
            {/* Animated Matrix Background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-emerald-500/20 to-blue-500/20 animate-pulse pointer-events-none" />

            <button
              onClick={() => setActivated(false)}
              className="absolute top-4 right-4 p-1.5 rounded-xl bg-slate-900 text-slate-400 hover:text-cyan-400 border border-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col items-center gap-3 relative z-10">
              <div className="p-4 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-400/40 animate-bounce">
                <Sparkles className="w-10 h-10" />
              </div>

              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40">
                EASTER EGG UNLOCKED!
              </span>

              <h3 className="text-2xl font-heading font-black text-slate-100">
                🎮 KONAMI CODE ACTIVATED
              </h3>

              <p className="text-xs font-mono text-slate-300 leading-relaxed max-w-md">
                You've unlocked Pablo Bernal's secret developer mode! ↑ ↑ ↓ ↓ ← → ← → B A
              </p>

              <div className="p-3 rounded-xl bg-slate-950/90 border border-cyan-500/30 text-left font-mono text-xs text-cyan-300 w-full">
                <p>❯ SYSTEM STATUS: 100% Cyberpunk Overdrive</p>
                <p>❯ CHEAT CODE: Unlimited Software Engineering Power</p>
                <p>❯ RECOMMENDED ACTION: Hire Pablo Bernal Immediately!</p>
              </div>

              <button
                onClick={() => setActivated(false)}
                className="mt-2 px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-heading font-bold text-xs shadow-lg shadow-cyan-500/30"
              >
                Close & Return to Matrix
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

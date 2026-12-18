import React from 'react'
import { motion } from 'framer-motion'
import { Headphones, Code2, Database, ShieldCheck, CheckCircle2 } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { profileData } from '../data/profileData'
import { fadeIn } from '../animations/variants'

export const About = () => {
  const { t, isSpanish } = useLanguage()

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeIn('up', 0.1)}
          className="flex flex-col items-center text-center mb-12"
        >
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/20 mb-3">
            // 01. {t('nav.about')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-100 light:text-slate-900">
            {t('about.title')}
          </h2>
          <p className="text-sm text-slate-400 light:text-slate-600 max-w-2xl mt-3 leading-relaxed">
            {profileData.summary[isSpanish ? 'es' : 'en']}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeIn('up', 0.2)}
            className="glass-card glass-panel-hover p-6 rounded-2xl flex flex-col gap-4"
          >
            <div className="p-3 w-fit rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <Headphones className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-heading font-bold text-slate-100 light:text-slate-900">
              {t('about.card1Title')}
            </h3>
            <p className="text-sm text-slate-400 light:text-slate-600 leading-relaxed">
              {t('about.card1Desc')}
            </p>
            <div className="mt-auto pt-2 flex items-center gap-2 text-xs font-mono text-cyan-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>EF SET C2 · Cambridge B2 First (C1)</span>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeIn('up', 0.3)}
            className="glass-card glass-panel-hover p-6 rounded-2xl flex flex-col gap-4"
          >
            <div className="p-3 w-fit rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Code2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-heading font-bold text-slate-100 light:text-slate-900">
              {t('about.card2Title')}
            </h3>
            <p className="text-sm text-slate-400 light:text-slate-600 leading-relaxed">
              {t('about.card2Desc')}
            </p>
            <div className="mt-auto pt-2 flex items-center gap-2 text-xs font-mono text-cyan-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>React, Java, FastAPI, Spring</span>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeIn('up', 0.4)}
            className="glass-card glass-panel-hover p-6 rounded-2xl flex flex-col gap-4"
          >
            <div className="p-3 w-fit rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Database className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-heading font-bold text-slate-100 light:text-slate-900">
              {t('about.card3Title')}
            </h3>
            <p className="text-sm text-slate-400 light:text-slate-600 leading-relaxed">
              {t('about.card3Desc')}
            </p>
            <div className="mt-auto pt-2 flex items-center gap-2 text-xs font-mono text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>Gemini AI, Docker & Postgres</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

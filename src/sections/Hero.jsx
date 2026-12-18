import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Terminal, Github, Linkedin, ExternalLink, Code2, Cpu, Globe } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { profileData } from '../data/profileData'
import { fadeIn, staggerContainer } from '../animations/variants'

export const Hero = ({ onOpenTerminal }) => {
  const { t } = useLanguage()

  const techBadges = [
    'Python', 'Java', 'Spring Boot', 'React', 'FastAPI', 'Gemini AI', 'Docker', 'PostgreSQL', 'English C2'
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <motion.div
          variants={staggerContainer(0.15, 0.1)}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center text-center max-w-4xl mx-auto"
        >
          {/* Status Badge */}
          <motion.div variants={fadeIn('down', 0.1)}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 light:bg-cyan-100/80 border border-cyan-500/30 text-cyan-400 light:text-cyan-700 text-xs font-mono mb-8 backdrop-blur-md shadow-lg shadow-cyan-950/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span>{t('hero.badge')}</span>
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={fadeIn('up', 0.2)}
            className="text-4xl sm:text-6xl md:text-7xl font-heading font-black text-slate-100 light:text-slate-900 tracking-tight leading-[1.1] mb-4"
          >
            {t('hero.greeting')}{' '}
            <span className="text-gradient-cyan">Pablo Bernal</span>
          </motion.h1>

          {/* Subtitle Roles */}
          <motion.div
            variants={fadeIn('up', 0.3)}
            className="flex flex-wrap items-center justify-center gap-3 text-base sm:text-xl font-heading font-semibold text-slate-300 light:text-slate-700 mb-6"
          >
            <span className="flex items-center gap-1.5 text-cyan-400">
              <Code2 className="w-5 h-5" /> Software Engineer
            </span>
            <span className="text-slate-600 light:text-slate-400">•</span>
            <span className="flex items-center gap-1.5 text-blue-400">
              <Cpu className="w-5 h-5" /> Full Stack Developer
            </span>
            <span className="text-slate-600 light:text-slate-400">•</span>
            <span className="flex items-center gap-1.5 text-emerald-400">
              <Globe className="w-5 h-5" /> Bilingual (English C2)
            </span>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={fadeIn('up', 0.4)}
            className="text-base sm:text-lg text-slate-400 light:text-slate-600 max-w-2xl font-normal leading-relaxed mb-8"
          >
            {t('hero.description')}
          </motion.p>

          {/* Tech Badges */}
          <motion.div
            variants={fadeIn('up', 0.5)}
            className="flex flex-wrap items-center justify-center gap-2 mb-10"
          >
            {techBadges.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-lg bg-slate-900/80 light:bg-slate-200/80 border border-slate-800 light:border-slate-300 text-slate-300 light:text-slate-700 text-xs font-mono hover:border-cyan-500/40 hover:text-cyan-400 transition-colors"
              >
                {tech}
              </span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={fadeIn('up', 0.6)}
            className="flex flex-wrap items-center justify-center gap-3.5 w-full sm:w-auto mb-16"
          >
            <a
              href="#projects"
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-heading font-bold text-sm transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5"
            >
              <span>{t('hero.cta.projects')}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={profileData.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900 light:bg-slate-200 hover:bg-slate-800 light:hover:bg-slate-300 border border-slate-800 light:border-slate-300 text-slate-200 light:text-slate-800 font-mono text-xs font-medium transition-all hover:-translate-y-0.5"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>

            <a
              href={profileData.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900 light:bg-slate-200 hover:bg-slate-800 light:hover:bg-slate-300 border border-slate-800 light:border-slate-300 text-slate-200 light:text-slate-800 font-mono text-xs font-medium transition-all hover:-translate-y-0.5"
            >
              <Linkedin className="w-4 h-4 text-cyan-400" />
              <span>LinkedIn</span>
            </a>

            <button
              onClick={onOpenTerminal}
              className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900/80 light:bg-slate-200/80 hover:bg-slate-800 border border-cyan-500/30 text-cyan-400 font-mono text-xs font-medium transition-all hover:border-cyan-400 cursor-pointer"
            >
              <Terminal className="w-4 h-4" />
              <span>&gt;_ CLI</span>
            </button>
          </motion.div>

          {/* Real Metrics Grid */}
          <motion.div
            variants={fadeIn('up', 0.7)}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full pt-8 border-t border-slate-900 light:border-slate-200"
          >
            <div className="glass-card p-4 rounded-2xl flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-heading font-black text-cyan-400">2+</span>
              <span className="text-xs text-slate-400 light:text-slate-600 mt-1">{t('hero.metrics.exp')}</span>
            </div>
            <div className="glass-card p-4 rounded-2xl flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-heading font-black text-emerald-400">+97%</span>
              <span className="text-xs text-slate-400 light:text-slate-600 mt-1">{t('hero.metrics.csat')}</span>
            </div>
            <div className="glass-card p-4 rounded-2xl flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-heading font-black text-blue-400">C2 Proficient</span>
              <span className="text-xs text-slate-400 light:text-slate-600 mt-1">{t('hero.metrics.bilingual')}</span>
            </div>
            <div className="glass-card p-4 rounded-2xl flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-heading font-black text-cyan-400">Full Stack</span>
              <span className="text-xs text-slate-400 light:text-slate-600 mt-1">{t('hero.metrics.status')}</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

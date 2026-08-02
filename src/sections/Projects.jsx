import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, ArrowRight, Layers, Cpu, Sparkles } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { profileData } from '../data/profileData'
import { fadeIn } from '../animations/variants'

export const Projects = () => {
  const { t, isSpanish } = useLanguage()
  const lang = isSpanish ? 'es' : 'en'

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeIn('up', 0.1)}
          className="flex flex-col items-center text-center mb-16"
        >
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/20 mb-3">
            // 02. {t('nav.projects')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-100 light:text-slate-900">
            {t('projects.title')}
          </h2>
          <p className="text-sm text-slate-400 light:text-slate-600 max-w-xl mt-3">
            Architectural breakdowns, problem-solution matrices, and live deployments built like real enterprise products.
          </p>
        </motion.div>

        <div className="space-y-12">
          {profileData.projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-50px' }}
              variants={fadeIn('up', 0.1 + index * 0.1)}
              className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 light:border-slate-300 relative overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Case Study Details */}
                <div className="lg:col-span-7 flex flex-col gap-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-mono text-cyan-400 font-semibold px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/30">
                      {project.badge}
                    </span>
                    {project.liveDemo !== '#' && (
                      <span className="text-xs font-mono text-emerald-400 font-medium flex items-center gap-1.5">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        Live Production Deployment
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-heading font-black text-slate-100 light:text-slate-900 mb-1">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-slate-400 light:text-slate-500">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Flow: Problem -> Solution -> Metrics */}
                  <div className="space-y-4 text-sm text-slate-300 light:text-slate-700 bg-slate-950/40 light:bg-slate-100/60 p-4 rounded-2xl border border-slate-800/80 light:border-slate-300/80">
                    <div>
                      <strong className="text-slate-100 light:text-slate-900 font-mono text-xs uppercase tracking-wider block text-cyan-400 mb-1">
                        ↓ {t('projects.problem')}
                      </strong>
                      <p className="text-slate-400 light:text-slate-600 text-xs sm:text-sm">
                        {project.problem[lang]}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-900 light:border-slate-200">
                      <strong className="text-slate-100 light:text-slate-900 font-mono text-xs uppercase tracking-wider block text-cyan-400 mb-1">
                        ↓ {t('projects.solution')}
                      </strong>
                      <p className="text-slate-400 light:text-slate-600 text-xs sm:text-sm">
                        {project.solution[lang]}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-900 light:border-slate-200">
                      <strong className="text-slate-100 light:text-slate-900 font-mono text-xs uppercase tracking-wider block text-emerald-400 mb-1">
                        ↓ {t('projects.metrics')}
                      </strong>
                      <p className="text-emerald-400/90 light:text-emerald-700 font-mono text-xs font-medium">
                        {project.metrics[lang]}
                      </p>
                    </div>
                  </div>

                  {/* Architecture Tech Pills */}
                  <div className="flex flex-wrap gap-2">
                    {project.architecture.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-slate-900 light:bg-slate-200 text-xs font-mono text-slate-300 light:text-slate-700 border border-slate-800 light:border-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="flex items-center gap-4 pt-2">
                    {project.liveDemo !== '#' && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-heading font-bold text-xs transition-all shadow-md shadow-cyan-500/20"
                      >
                        <span>{t('projects.liveDemo')}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 light:bg-slate-200 border border-slate-800 light:border-slate-300 text-slate-300 light:text-slate-700 hover:text-cyan-400 font-mono text-xs transition-all"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>{t('projects.githubRepo')}</span>
                    </a>
                  </div>
                </div>

                {/* Architecture Visual Preview Card */}
                <div className="lg:col-span-5 relative group">
                  <div className="aspect-video w-full rounded-2xl bg-slate-900 light:bg-slate-100 border border-slate-800 light:border-slate-300 flex flex-col justify-between p-4 shadow-xl">
                    <div className="flex items-center justify-between border-b border-slate-800 light:border-slate-300 pb-3">
                      <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                      </div>
                      <span className="text-[10px] font-mono text-cyan-400">{project.id}_architecture.v1</span>
                    </div>
                    <div className="flex flex-col items-center justify-center my-auto text-center gap-3 p-4">
                      {project.id === 'stock-ai' ? (
                        <Sparkles className="w-10 h-10 text-cyan-400 animate-pulse" />
                      ) : (
                        <Layers className="w-10 h-10 text-cyan-400" />
                      )}
                      <span className="text-xs font-mono text-slate-300 light:text-slate-700 font-bold">
                        {project.title}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400 light:text-slate-500">
                        {project.architecture.join(' • ')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

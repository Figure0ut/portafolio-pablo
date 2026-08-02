import React from 'react'
import { motion } from 'framer-motion'
import { Code, Cpu, Database, Server, Terminal, Shield, GitBranch, CpuIcon } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { fadeIn } from '../animations/variants'

export const TechStack = () => {
  const { t } = useLanguage()

  const techStack = [
    { name: 'Python', category: 'Backend & AI', exp: '2+ years', level: 'Advanced', icon: Code },
    { name: 'Java', category: 'Backend Enterprise', exp: '2+ years', level: 'Advanced', icon: Server },
    { name: 'Spring Boot', category: 'Backend Framework', exp: '2 years', level: 'Advanced', icon: Shield },
    { name: 'React', category: 'Frontend Architecture', exp: '2+ years', level: 'Advanced', icon: Cpu },
    { name: 'FastAPI', category: 'Async APIs', exp: '2 years', level: 'Advanced', icon: Terminal },
    { name: 'Gemini AI', category: 'AI Integration', exp: '1+ year', level: 'Advanced', icon: CpuIcon },
    { name: 'Docker', category: 'Containerization', exp: '2 years', level: 'Intermediate', icon: Server },
    { name: 'PostgreSQL', category: 'Database', exp: '2+ years', level: 'Advanced', icon: Database },
    { name: 'Git', category: 'Version Control', exp: '3+ years', level: 'Advanced', icon: GitBranch },
  ]

  return (
    <section id="tech" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeIn('up', 0.1)}
          className="flex flex-col items-center text-center mb-16"
        >
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/20 mb-3">
            // 04. {t('nav.tech')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-100 light:text-slate-900">
            Tech Stack & <span className="text-gradient-cyan">Proficiency</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {techStack.map((tech, index) => {
            const Icon = tech.icon
            return (
              <motion.div
                key={tech.name}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeIn('up', 0.1 + index * 0.05)}
                whileHover={{ y: -4 }}
                className="relative group glass-card p-5 rounded-2xl border border-slate-800 light:border-slate-300 flex flex-col items-center text-center cursor-pointer overflow-hidden"
              >
                <div className="p-3 rounded-xl bg-slate-900 light:bg-slate-200 text-cyan-400 group-hover:text-cyan-300 group-hover:scale-110 transition-all mb-3">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-heading font-bold text-slate-100 light:text-slate-900 group-hover:text-cyan-400 transition-colors">
                  {tech.name}
                </h3>
                <span className="text-[10px] font-mono text-slate-400 light:text-slate-500 mt-1">
                  {tech.category}
                </span>

                {/* Hover Reveal Card Badge */}
                <div className="absolute inset-0 bg-cyan-950/90 light:bg-cyan-100/95 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-3 text-center">
                  <span className="text-xs font-mono font-bold text-cyan-400 light:text-cyan-800">
                    {tech.exp}
                  </span>
                  <span className="text-[10px] font-mono text-slate-300 light:text-slate-700 mt-1 px-2 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-500/30">
                    {tech.level}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

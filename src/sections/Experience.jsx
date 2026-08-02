import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { profileData } from '../data/profileData'
import { fadeIn } from '../animations/variants'

export const Experience = () => {
  const { t, isSpanish } = useLanguage()
  const lang = isSpanish ? 'es' : 'en'

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeIn('up', 0.1)}
          className="flex flex-col items-center text-center mb-16"
        >
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/20 mb-3">
            // 03. {t('nav.experience')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-100 light:text-slate-900">
            Professional <span className="text-gradient-cyan">Timeline</span>
          </h2>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative max-w-3xl mx-auto pl-6 sm:pl-8 border-l-2 border-slate-800 light:border-slate-300 space-y-10">
          {profileData.experience.map((item, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeIn('up', 0.15 + index * 0.1)}
              className="relative group"
            >
              {/* Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1 w-4 h-4 rounded-full bg-slate-950 border-2 border-cyan-400 group-hover:bg-cyan-400 group-hover:scale-125 transition-all" />

              <div className="glass-card glass-panel-hover p-6 rounded-2xl">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-mono text-cyan-400 font-semibold px-2.5 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/20">
                    {item.period}
                  </span>
                  <span className="text-xs font-mono text-slate-400 light:text-slate-500 font-medium">
                    {item.company}
                  </span>
                </div>

                <h3 className="text-xl font-heading font-bold text-slate-100 light:text-slate-900 mb-2">
                  {item.role[lang]}
                </h3>

                <p className="text-sm text-slate-400 light:text-slate-600 mb-4 leading-relaxed">
                  {item.description[lang]}
                </p>

                <div className="flex flex-wrap gap-2">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-0.5 rounded-md bg-slate-900 light:bg-slate-200 text-xs font-mono text-slate-300 light:text-slate-700 border border-slate-800 light:border-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

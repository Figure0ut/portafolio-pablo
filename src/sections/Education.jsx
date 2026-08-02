import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Award, CheckCircle2, BookOpen } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { profileData } from '../data/profileData'
import { fadeIn } from '../animations/variants'

export const Education = () => {
  const { t, isSpanish } = useLanguage()
  const lang = isSpanish ? 'es' : 'en'

  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeIn('up', 0.1)}
          className="flex flex-col items-center text-center mb-16"
        >
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/20 mb-3">
            // 05. {t('nav.education')} & Certifications
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-100 light:text-slate-900">
            Academic Background & <span className="text-gradient-cyan">Verified Badges</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Formal Education Degrees */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeIn('up', 0.2)}
            className="space-y-4"
          >
            <h3 className="text-lg font-heading font-bold text-slate-100 light:text-slate-900 flex items-center gap-2 mb-2">
              <GraduationCap className="w-5 h-5 text-cyan-400" />
              <span>Higher Education</span>
            </h3>

            {profileData.education.map((edu, index) => (
              <div
                key={index}
                className="glass-card p-6 rounded-2xl border border-slate-800 light:border-slate-300"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-mono text-cyan-400 font-semibold px-2.5 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/20">
                    {edu.period}
                  </span>
                </div>
                <h4 className="text-lg font-heading font-bold text-slate-100 light:text-slate-900">
                  {edu.degree[lang]}
                </h4>
                <p className="text-xs font-mono text-slate-400 light:text-slate-500 mt-1">
                  {edu.institution}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Real Certifications & Badges */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeIn('up', 0.3)}
            className="flex flex-col gap-3"
          >
            <h3 className="text-lg font-heading font-bold text-slate-100 light:text-slate-900 flex items-center gap-2 mb-2">
              <Award className="w-5 h-5 text-cyan-400" />
              <span>Verified Certifications</span>
            </h3>

            {profileData.certifications.map((cert) => (
              <div
                key={cert.name}
                className="glass-card glass-panel-hover p-4 rounded-xl flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <div>
                    <h4 className="text-sm font-heading font-bold text-slate-100 light:text-slate-900">
                      {cert.name}
                    </h4>
                    <span className="text-[10px] font-mono text-slate-400 light:text-slate-500">
                      {cert.issuer} • {cert.year}
                    </span>
                  </div>
                </div>

                <span className="text-[10px] font-mono font-semibold px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shrink-0">
                  {cert.badge}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

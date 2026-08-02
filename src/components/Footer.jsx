import React from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Code } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { profileData } from '../data/profileData'

export const Footer = () => {
  const { t } = useLanguage()
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { name: 'GitHub', icon: Github, href: profileData.personal.github },
    { name: 'LinkedIn', icon: Linkedin, href: profileData.personal.linkedin },
    { name: 'Email', icon: Mail, href: `mailto:${profileData.personal.email}` },
  ]

  return (
    <footer className="relative border-t border-slate-900 light:border-slate-200 bg-slate-950/80 light:bg-slate-100/80 backdrop-blur-md pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-900 light:border-slate-200">
          {/* Brand Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
            <div className="flex items-center gap-2">
              <span className="font-heading font-black text-xl text-cyan-400">Pablo Bernal</span>
              <span className="text-xs font-mono font-bold text-slate-300 light:text-slate-700 px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                Figure0ut
              </span>
            </div>
            <p className="text-xs text-slate-400 light:text-slate-600 max-w-sm">
              {t('footer.tagline')}
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2.5 rounded-xl bg-slate-900 light:bg-slate-200 border border-slate-800 light:border-slate-300 text-slate-400 light:text-slate-600 hover:text-cyan-400 light:hover:text-cyan-600 hover:border-cyan-500/30 transition-all shadow-sm"
                  aria-label={social.name}
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              )
            })}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 text-xs text-slate-500 light:text-slate-600 font-mono">
          <p>© {currentYear} Pablo Bernal (Figure0ut). {t('footer.rights')}</p>
          <div className="flex items-center gap-1.5 text-slate-400 light:text-slate-600">
            <Code className="w-3.5 h-3.5 text-cyan-400" />
            <span>{t('footer.builtWith')}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

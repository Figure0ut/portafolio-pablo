import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, User, MessageSquare, CheckCircle, Github, Linkedin, MapPin, Loader2, AlertCircle } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { profileData } from '../data/profileData'
import { fadeIn } from '../animations/variants'

export const Contact = () => {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) return

    setLoading(true)
    setError('')

    try {
      // Send directly via FormSubmit AJAX service to pablobernalg.c@gmail.com
      const response = await fetch(`https://formsubmit.co/ajax/${profileData.personal.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New Portfolio Contact from ${formData.name} (Figure0ut)`,
          _template: 'table',
          _captcha: 'false'
        })
      })

      const data = await response.json()

      if (response.ok || data.success === 'true') {
        setSubmitted(true)
        setFormData({ name: '', email: '', message: '' })
        setTimeout(() => setSubmitted(false), 7000)
      } else {
        throw new Error(data.message || 'Failed to submit form')
      }
    } catch (err) {
      console.error('Contact Form Error:', err)
      setError('Could not send message automatically. Please email pablobernalg.c@gmail.com directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeIn('up', 0.1)}
          className="flex flex-col items-center text-center mb-16"
        >
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/20 mb-3">
            // 06. {t('nav.contact')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-100 light:text-slate-900">
            Let's Build <span className="text-gradient-cyan">Something Exceptional</span>
          </h2>
          <p className="text-sm text-slate-400 light:text-slate-600 max-w-xl mt-3">
            Open for software engineering opportunities, AI integrations, or full-stack web roles.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact Info Sidebar */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeIn('right', 0.2)}
            className="lg:col-span-5 glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 light:border-slate-300 space-y-6"
          >
            <h3 className="text-xl font-heading font-bold text-slate-100 light:text-slate-900">
              Direct Channels
            </h3>

            <div className="space-y-4">
              <a
                href={`mailto:${profileData.personal.email}`}
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-900/80 light:bg-slate-200/80 border border-slate-800 light:border-slate-300 text-slate-300 light:text-slate-700 hover:text-cyan-400 hover:border-cyan-500/30 transition-all text-xs font-mono"
              >
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="truncate">{profileData.personal.email}</span>
              </a>

              <a
                href={profileData.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-900/80 light:bg-slate-200/80 border border-slate-800 light:border-slate-300 text-slate-300 light:text-slate-700 hover:text-cyan-400 hover:border-cyan-500/30 transition-all text-xs font-mono"
              >
                <Linkedin className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="truncate">LinkedIn Profile</span>
              </a>

              <a
                href={profileData.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-900/80 light:bg-slate-200/80 border border-slate-800 light:border-slate-300 text-slate-300 light:text-slate-700 hover:text-cyan-400 hover:border-cyan-500/30 transition-all text-xs font-mono"
              >
                <Github className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="truncate">GitHub / Figure0ut</span>
              </a>

              <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-900/80 light:bg-slate-200/80 border border-slate-800 light:border-slate-300 text-slate-300 light:text-slate-700 text-xs font-mono">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{profileData.personal.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Contact Form Card */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeIn('left', 0.3)}
            className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 light:border-slate-300"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-10 gap-3">
                <CheckCircle className="w-12 h-12 text-cyan-400 animate-bounce" />
                <h3 className="text-xl font-heading font-bold text-slate-100 light:text-slate-900">
                  Message Sent Successfully!
                </h3>
                <p className="text-xs text-slate-400 light:text-slate-600 font-mono">
                  Thank you for reaching out! Your message has been sent directly to Pablo Bernal's inbox ({profileData.personal.email}).
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-mono text-slate-300 light:text-slate-700 mb-2">
                    NAME
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your Name"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/80 light:bg-slate-200/80 border border-slate-800 light:border-slate-300 text-slate-100 light:text-slate-900 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 text-sm font-sans transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 light:text-slate-700 mb-2">
                    EMAIL
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/80 light:bg-slate-200/80 border border-slate-800 light:border-slate-300 text-slate-100 light:text-slate-900 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 text-sm font-sans transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 light:text-slate-700 mb-2">
                    MESSAGE
                  </label>
                  <div className="relative">
                    <MessageSquare className="w-4 h-4 text-slate-500 absolute left-3.5 top-4" />
                    <textarea
                      required
                      rows="4"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your project or opportunity..."
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/80 light:bg-slate-200/80 border border-slate-800 light:border-slate-300 text-slate-100 light:text-slate-900 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 text-sm font-sans transition-colors"
                    />
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-heading font-bold text-sm transition-all shadow-lg shadow-cyan-500/25 cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

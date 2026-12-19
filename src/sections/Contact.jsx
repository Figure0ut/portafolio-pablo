import React, { useState } from 'react'
import { useLanguage } from '../hooks/useLanguage'
import { profileData } from '../data/profileData'

export const Contact = () => {
  const { t } = useLanguage()
  const email = profileData.personal.email
  const empty = { name: '', email: '', message: '' }
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...form,
          _subject: `Portfolio message from ${form.name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || String(data.success) === 'false') throw new Error(data.message)
      setStatus('sent')
      setForm(empty)
    } catch {
      setStatus('error')
    }
  }

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className="section-label">{t('contact.title')}</h2>
        <div>
          <p className="section-intro">{t('contact.lead')}</p>
          <a className="mail-big" href={`mailto:${email}`}>{email}</a>

          {status === 'sent' ? (
            <div className="form" role="status">
              <p className="form-status">{t('contact.sent')}</p>
              <div><button className="btn btn-line" onClick={() => setStatus('idle')}>{t('contact.sendAnother')}</button></div>
            </div>
          ) : (
            <form className="form" onSubmit={onSubmit}>
              <p className="section-intro" style={{ margin: 0 }}>{t('contact.or')}</p>
              <label>{t('contact.name')}
                <input required autoComplete="name" value={form.name} onChange={set('name')} />
              </label>
              <label>{t('contact.email')}
                <input required type="email" autoComplete="email" value={form.email} onChange={set('email')} />
              </label>
              <label>{t('contact.message')}
                <textarea required value={form.message} onChange={set('message')} placeholder={t('contact.messagePh')} />
              </label>
              {status === 'error' && (
                <p className="form-status err" role="alert">{t('contact.error')} <a href={`mailto:${email}`}>{email}</a>.</p>
              )}
              <div>
                <button className="btn btn-pen" type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? t('contact.sending') : t('contact.send')}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

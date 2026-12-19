import React, { useEffect, useState } from 'react'
import { useLanguage } from '../hooks/useLanguage'
import { profileData } from '../data/profileData'

// Each X12 segment maps to a phrase in the headline (by key).
const SEGMENTS = [
  { id: 'ST', els: ['850', '0001'] },
  { id: 'N1', els: ['PE', 'PABLO BERNAL'], key: 'name' },
  { id: 'N4', els: ['MEDELLIN', '', 'CO'], key: 'name' },
  { id: 'REF', els: ['DEV', 'FULL STACK'], key: 'build' },
  { id: 'REF', els: ['SYS', 'EDI', 'SALESFORCE'], key: 'systems' },
  { id: 'REF', els: ['LNG', 'ES', 'EN'], key: 'langs' },
  { id: 'PER', els: ['IC', 'PEOPLE', 'EM', 'PABLOBERNALG.C@GMAIL.COM'], key: 'people' },
  { id: 'SE', els: ['8', '0001'] },
]
const DEMO_ORDER = ['name', 'build', 'systems', 'langs', 'people']

export const Hero = () => {
  const { t } = useLanguage()
  const [active, setActive] = useState(null)
  const [touch, setTouch] = useState(false)

  useEffect(() => {
    setTouch(window.matchMedia('(hover: none)').matches)
    // One short guided pass so the idea is visible without interaction.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timers = DEMO_ORDER.map((k, i) => setTimeout(() => setActive(k), 700 + i * 650))
    timers.push(setTimeout(() => setActive(null), 700 + DEMO_ORDER.length * 650 + 400))
    return () => timers.forEach(clearTimeout)
  }, [])

  const ph = (key, text) => (
    <span className={`ph${active === key ? ' on' : ''}`}>{text}</span>
  )

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <p className="x12" aria-label={t('hero.x12Label')}>
          {SEGMENTS.map((s, i) => (
            s.key ? (
              <button
                key={i}
                type="button"
                className={`seg${active === s.key ? ' on' : ''}`}
                data-key={s.key}
                aria-pressed={active === s.key}
                onMouseEnter={() => setActive(s.key)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(s.key)}
                onBlur={() => setActive(null)}
                onClick={() => setActive((a) => (a === s.key ? null : s.key))}
              >
                {s.id}<span className="el">*</span>{s.els.join('*')}<span className="el">~</span>
              </button>
            ) : (
              <span key={i} className="seg">
                {s.id}<span className="el">*</span>{s.els.join('*')}<span className="el">~</span>
              </span>
            )
          ))}
        </p>
        <p className="x12-note">{touch ? t('hero.x12NoteTouch') : t('hero.x12Note')}</p>

        <h1 id="hero-title" className="headline">
          {ph('name', t('hero.h_name'))}{' '}
          {ph('build', t('hero.h_build'))}
          {t('hero.h_and')}
          {ph('systems', t('hero.h_systems'))}
          {t('hero.h_comma')}
          {ph('langs', t('hero.h_langs'))}
          {t('hero.h_and2')}
          {ph('people', t('hero.h_people'))}
          {t('hero.h_end')}
        </h1>

        <p className="lede">{t('hero.lede')}</p>

        <div className="actions">
          <a className="btn btn-pen" href="#projects">{t('hero.ctaProjects')}</a>
          <a className="btn btn-line" href={`mailto:${profileData.personal.email}`}>{t('hero.ctaEmail')}</a>
          <span className="quiet-links">
            <a href={profileData.personal.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={profileData.personal.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </span>
        </div>

        <p className="open-to">{t('hero.open')}</p>
      </div>
    </section>
  )
}

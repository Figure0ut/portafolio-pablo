import React from 'react'
import { useLanguage } from '../hooks/useLanguage'
import { profileData } from '../data/profileData'

export const Education = () => {
  const { t, isSpanish } = useLanguage()
  const lang = isSpanish ? 'es' : 'en'

  return (
    <section id="education" className="section" aria-labelledby="edu-title">
      <div className="wrap">
        <h2 id="edu-title" className="section-label">{t('education.title')}</h2>
        <div className="edu-grid">
          <div>
            <h3>{t('education.degrees')}</h3>
            <ul className="rows">
              {profileData.education.map((e) => (
                <li key={e.institution}>
                  <span><span className="main">{e.degree[lang]}</span><span className="sub">{e.institution}</span></span>
                  <span className="yr">{e.period[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{t('education.certs')}</h3>
            <ul className="rows">
              {profileData.certifications.map((c) => (
                <li key={c.name}>
                  <span><span className="main">{c.name}</span><span className="sub">{c.issuer}</span></span>
                  <span className="yr">{c.year}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

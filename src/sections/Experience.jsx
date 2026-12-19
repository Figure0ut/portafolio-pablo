import React from 'react'
import { useLanguage } from '../hooks/useLanguage'
import { profileData } from '../data/profileData'

export const Experience = () => {
  const { t, isSpanish } = useLanguage()
  const lang = isSpanish ? 'es' : 'en'

  return (
    <section id="experience" className="section" aria-labelledby="exp-title">
      <div className="wrap">
        <h2 id="exp-title" className="section-label">{t('experience.title')}</h2>
        <ol className="timeline">
          {profileData.experience.map((e) => (
            <li key={e.company + e.period.en}>
              <time>{e.period[lang]}</time>
              <div>
                <h3>{e.role[lang]}</h3>
                <p className="where">{e.company}, {e.place[lang]}</p>
                <p>{e.description[lang]}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

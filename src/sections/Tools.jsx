import React from 'react'
import { useLanguage } from '../hooks/useLanguage'
import { profileData } from '../data/profileData'

export const Tools = () => {
  const { t, isSpanish } = useLanguage()
  const lang = isSpanish ? 'es' : 'en'

  return (
    <section id="tools" className="section" aria-labelledby="tools-title">
      <div className="wrap">
        <h2 id="tools-title" className="section-label">{t('tools.title')}</h2>
        <div>
          <p className="section-intro">{t('tools.intro')}</p>
          <div className="tools">
            {profileData.tools.map((g) => (
              <div key={g.group.en}>
                <h3>{g.group[lang]}</h3>
                <ul>{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

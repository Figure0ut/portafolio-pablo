import React from 'react'
import { useLanguage } from '../hooks/useLanguage'
import { profileData } from '../data/profileData'

export const Projects = () => {
  const { t, isSpanish } = useLanguage()
  const lang = isSpanish ? 'es' : 'en'

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="wrap">
        <h2 id="projects-title" className="section-label">{t('projects.title')}</h2>
        <div>
          <p className="section-intro">{t('projects.intro')}</p>
          {profileData.projects.map((p, i) => (
            <article key={p.id} className={`project${i === 0 ? ' featured' : ''}`}>
              <h3>{p.title}</h3>
              <p className="tagline">{p.tagline[lang]}</p>
              <div className="ps">
                <div>
                  <h4>{t('projects.problem')}</h4>
                  <p>{p.problem[lang]}</p>
                </div>
                <div>
                  <h4>{t('projects.solution')}</h4>
                  <p>{p.solution[lang]}</p>
                </div>
              </div>
              <p className="stack"><strong>{t('projects.stack')}</strong>{p.stack.join(', ')}</p>
              {p.clientWork ? (
                <p className="client-note">{t('projects.client')}</p>
              ) : (
                <div className="actions">
                  {p.liveDemo && (
                    <a className="btn btn-pen" href={p.liveDemo} target="_blank" rel="noopener noreferrer">{t('projects.demo')}</a>
                  )}
                  {p.github && (
                    <a className="btn btn-line" href={p.github} target="_blank" rel="noopener noreferrer">{t('projects.code')}</a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

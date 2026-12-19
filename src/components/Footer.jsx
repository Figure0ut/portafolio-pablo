import React from 'react'
import { useLanguage } from '../hooks/useLanguage'
import { profileData } from '../data/profileData'

export const Footer = () => {
  const { t } = useLanguage()
  const p = profileData.personal
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span>© {new Date().getFullYear()} {p.name} ({p.brandName})</span>
        <a href="https://github.com/Figure0ut/portafolio-pablo" target="_blank" rel="noopener noreferrer">{t('footer.built')}</a>
      </div>
    </footer>
  )
}

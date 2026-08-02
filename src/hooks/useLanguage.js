import { useTranslation } from 'react-i18next'

export const useLanguage = () => {
  const { i18n, t } = useTranslation()

  const currentLanguage = i18n.language || 'en'
  const isSpanish = currentLanguage.startsWith('es')

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang)
  }

  const toggleLanguage = () => {
    const nextLang = isSpanish ? 'en' : 'es'
    i18n.changeLanguage(nextLang)
  }

  return {
    t,
    currentLanguage,
    isSpanish,
    changeLanguage,
    toggleLanguage
  }
}

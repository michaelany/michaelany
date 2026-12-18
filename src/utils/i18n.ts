import i18n, {type InitOptions} from 'i18next'
import {initReactI18next} from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import {EN, RU} from '#translations/index'

i18n.on('languageChanged', lng => {
  const isRU = lng === 'ru'
  document.documentElement.setAttribute('lang', lng)
  document.title = `Michael Any | ${isRU ? 'Фронтенд-разработчик' : 'Frontend Engineer'} | ${isRU ? 'Ютубер' : 'YouTuber'}`
})

const options: InitOptions = {
  resources: {
    en: {
      translation: EN,
    },
    ru: {
      translation: RU,
    },
  },
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
}

i18n.use(LanguageDetector).use(initReactI18next).init(options)

export default i18n

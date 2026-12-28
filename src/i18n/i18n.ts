import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { en } from './locales/en.ts'
import { es } from './locales/es.ts'

export const DEFAULT_LANGUAGE = 'es'
export const SUPPORTED_LANGUAGES = ['es', 'en']

void i18n.use(initReactI18next).init({
  resources: {
    es: { translation: es },
    en: { translation: en },
  },
  lng: DEFAULT_LANGUAGE,
  fallbackLng: DEFAULT_LANGUAGE,
  supportedLngs: SUPPORTED_LANGUAGES,
  // Without this the first render would show the keys instead of the text.
  initAsync: false,
  interpolation: {
    // React already escapes text, so escaping here would do it twice.
    escapeValue: false,
  },
})

export default i18n

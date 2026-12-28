import { useTranslation } from 'react-i18next'

export function Header() {
  const { t } = useTranslation()

  return (
    <header className="site-header">
      <h1>{t('app.title')}</h1>
      <p>{t('app.description')}</p>
    </header>
  )
}

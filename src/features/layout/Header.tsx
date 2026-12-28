import { useTranslation } from 'react-i18next'
import { LeafStamp } from './LeafStamp.tsx'

export function Header() {
  const { t } = useTranslation()

  return (
    <header className="site-header">
      <div className="site-title">
        <h1>{t('app.title')}</h1>
        <LeafStamp />
      </div>
      <p>{t('app.description')}</p>
    </header>
  )
}

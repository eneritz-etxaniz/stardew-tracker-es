import { useTranslation } from 'react-i18next'

export const STARDEW_CHECKUP_URL =
  'https://github.com/MouseyPounds/stardew-checkup'
export const SPANISH_WIKI_URL = 'https://es.stardewvalleywiki.com/'

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="site-footer">
      <p>
        {t('footer.inspiredBy')}{' '}
        <a href={STARDEW_CHECKUP_URL}>Stardew Checkup</a>{' '}
        {t('footer.inspiredByAuthor')}
      </p>
      <p>
        {t('footer.namesFrom')}{' '}
        <a href={SPANISH_WIKI_URL}>{t('footer.wiki')}</a>{' '}
        {t('footer.wikiLicence')}
      </p>
      <p>{t('footer.fanProject')}</p>
    </footer>
  )
}

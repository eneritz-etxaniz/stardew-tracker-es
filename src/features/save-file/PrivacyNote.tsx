import { useTranslation } from 'react-i18next'

export function PrivacyNote() {
  const { t } = useTranslation()

  return <p className="margin-note">{t('upload.stays')}</p>
}

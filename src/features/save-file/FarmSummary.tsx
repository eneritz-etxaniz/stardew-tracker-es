import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import { splitPlayTime } from './formatPlayTime.ts'
import type { SaveSummary } from './parseSaveFile.ts'

type FarmSummaryProps = {
  summary: SaveSummary
}

export function FarmSummary({ summary }: FarmSummaryProps) {
  const { t, i18n } = useTranslation()
  const titleId = useId()
  const money = new Intl.NumberFormat(i18n.language).format(summary.money)
  const playTime = splitPlayTime(summary.millisecondsPlayed)

  return (
    <section className="sheet-tape farm-summary" aria-labelledby={titleId}>
      <div className="sheet">
        <h2 id={titleId}>{t('summary.farm', { name: summary.farmName })}</h2>
        <dl className="ledger">
          <div className="ledger-row">
            <dt>{t('summary.farmer')}</dt>
            <dd>{summary.farmerName}</dd>
          </div>
          <div className="ledger-row">
            <dt>{t('summary.money')}</dt>
            <dd>{t('summary.moneyValue', { amount: money })}</dd>
          </div>
          <div className="ledger-row">
            <dt>{t('summary.playTime')}</dt>
            <dd>{t('summary.playTimeValue', playTime)}</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

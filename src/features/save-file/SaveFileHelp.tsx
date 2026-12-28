import { useId } from 'react'
import { useTranslation } from 'react-i18next'

export function SaveFileHelp() {
  const { t } = useTranslation()
  const id = useId()

  const steps = [
    {
      key: 'openFolder',
      details: [t('help.openWindows'), t('help.openMacLinux')],
    },
    { key: 'openFarm', details: [] },
    { key: 'chooseFile', details: [] },
  ]

  return (
    <aside className="index-card" aria-labelledby={`${id}-title`}>
      <PushPin />
      <h2 id={`${id}-title`}>{t('help.title')}</h2>
      <ol className="checklist">
        {steps.map((step) => (
          <li key={step.key}>
            <input
              id={`${id}-${step.key}`}
              type="checkbox"
              className="visually-hidden"
            />
            <label htmlFor={`${id}-${step.key}`}>
              <span className="checkbox" aria-hidden="true">
                <svg viewBox="0 0 24 24" focusable="false">
                  <path d="M4 13 C7 15 8 17 10 20 C13 12 16 8 21 4" />
                </svg>
              </span>
              <span>{t(`help.${step.key}`)}</span>
            </label>
            {step.details.map((detail) => (
              <p key={detail} className="checklist-detail">
                {detail}
              </p>
            ))}
          </li>
        ))}
      </ol>
    </aside>
  )
}

function PushPin() {
  return (
    <svg
      className="push-pin"
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="22" cy="24" rx="11" ry="4" className="push-pin-shadow" />
      <circle cx="20" cy="18" r="11" className="push-pin-head" />
      <circle cx="16" cy="14" r="3.5" className="push-pin-shine" />
    </svg>
  )
}

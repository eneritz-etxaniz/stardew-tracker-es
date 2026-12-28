import { Fragment } from 'react'
import { useTranslation } from 'react-i18next'

type SeedTagProps = {
  fileName: string
  onRemove: () => void
}

export function SeedTag({ fileName, onRemove }: SeedTagProps) {
  const { t } = useTranslation()

  return (
    <div className="seed-tag" role="status">
      <span className="seed-tag-label">{t('upload.chosen')}</span>
      <span className="seed-tag-name">
        {/* Save file names are long, so they may only wrap after an underscore. */}
        {fileName.split('_').map((part, index) => (
          <Fragment key={index}>
            {index > 0 ? (
              <>
                _<wbr />
              </>
            ) : null}
            {part}
          </Fragment>
        ))}
      </span>
      <button type="button" className="seed-tag-remove" onClick={onRemove}>
        {t('upload.remove')}
      </button>
    </div>
  )
}

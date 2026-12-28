import { Fragment } from 'react'
import { useTranslation } from 'react-i18next'

type SeedTagProps = {
  fileName: string
}

export function SeedTag({ fileName }: SeedTagProps) {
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
      <span className="seed-tag-stamp">{t('upload.ready')}</span>
    </div>
  )
}

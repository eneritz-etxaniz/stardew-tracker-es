import { useId, useState, type ChangeEvent, type DragEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { pickFirstFile } from './pickFirstFile.ts'

type SaveFileUploadProps = {
  selectedFile: File | null
  onSelect: (file: File) => void
}

export function SaveFileUpload({
  selectedFile,
  onSelect,
}: SaveFileUploadProps) {
  const { t } = useTranslation()
  const inputId = useId()
  const [isDragging, setIsDragging] = useState(false)

  function handleFiles(files: FileList | null) {
    const file = pickFirstFile(files)
    if (file) {
      onSelect(file)
    }
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    handleFiles(event.target.files)
  }

  function handleDragOver(event: DragEvent<HTMLLabelElement>) {
    // Without this the browser opens the dropped file instead of handing it to us.
    event.preventDefault()
    setIsDragging(true)
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault()
    setIsDragging(false)
    handleFiles(event.dataTransfer.files)
  }

  return (
    <section className="sheet-tape" aria-labelledby={`${inputId}-title`}>
      <div className="sheet">
        <h2 id={`${inputId}-title`}>{t('upload.title')}</h2>
        <input
          id={inputId}
          className="visually-hidden"
          type="file"
          onChange={handleChange}
        />
        <label
          htmlFor={inputId}
          className={isDragging ? 'drop-zone is-dragging' : 'drop-zone'}
          onDragOver={handleDragOver}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
        >
          <span className="drop-zone-main">{t('upload.dropHere')}</span>
          <span className="drop-zone-or">{t('upload.orChoose')}</span>
        </label>
        {selectedFile ? (
          <p className="upload-chosen" role="status">
            {t('upload.chosen')} <strong>{selectedFile.name}</strong>
          </p>
        ) : null}
        <p>{t('upload.stays')}</p>
        <details>
          <summary>{t('upload.whereTitle')}</summary>
          <p>{t('upload.whereWindows')}</p>
          <p>{t('upload.whereMacLinux')}</p>
          <p>{t('upload.whichFile')}</p>
        </details>
      </div>
    </section>
  )
}

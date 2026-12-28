import { useId, useState, type ChangeEvent, type DragEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { pickFirstFile } from './pickFirstFile.ts'
import { SeedTag } from './SeedTag.tsx'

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
  const titleId = `${inputId}-title`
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
    <section className="sheet-tape" aria-labelledby={titleId}>
      <div className="sheet">
        <h2 id={titleId}>{t('upload.title')}</h2>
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
          <span>{t('upload.orChoose')}</span>
        </label>
        {selectedFile ? <SeedTag fileName={selectedFile.name} /> : null}
      </div>
    </section>
  )
}

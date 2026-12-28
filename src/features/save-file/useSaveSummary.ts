import { useEffect, useState } from 'react'
import { parseSaveFile, type SaveSummary } from './parseSaveFile.ts'

type ReadResult = {
  file: File
  summary: SaveSummary | null
}

export function useSaveSummary(file: File | null): SaveSummary | null {
  const [result, setResult] = useState<ReadResult | null>(null)

  useEffect(() => {
    if (!file) {
      return
    }

    // The file is read in the background, so a slow read must not overwrite a newer file.
    let isCurrent = true
    void file.text().then((text) => {
      if (isCurrent) {
        setResult({ file, summary: parseSaveFile(text) })
      }
    })

    return () => {
      isCurrent = false
    }
  }, [file])

  // A result only counts for the file it was read from.
  return result && result.file === file ? result.summary : null
}

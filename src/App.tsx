import { useState } from 'react'
import { Footer } from './features/layout/Footer.tsx'
import { Header } from './features/layout/Header.tsx'
import { FarmSummary } from './features/save-file/FarmSummary.tsx'
import { PrivacyNote } from './features/save-file/PrivacyNote.tsx'
import { SaveFileHelp } from './features/save-file/SaveFileHelp.tsx'
import { SaveFileUpload } from './features/save-file/SaveFileUpload.tsx'
import { useSaveSummary } from './features/save-file/useSaveSummary.ts'

function App() {
  const [saveFile, setSaveFile] = useState<File | null>(null)
  const summary = useSaveSummary(saveFile)

  return (
    <div className="site">
      <Header />
      <main className="site-main">
        <PrivacyNote />
        <div className="upload-layout">
          <SaveFileUpload
            selectedFile={saveFile}
            onSelect={setSaveFile}
            onRemove={() => setSaveFile(null)}
          />
          <SaveFileHelp />
        </div>
        {summary ? <FarmSummary summary={summary} /> : null}
      </main>
      <Footer />
    </div>
  )
}

export default App

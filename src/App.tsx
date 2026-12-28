import { useState } from 'react'
import { Footer } from './features/layout/Footer.tsx'
import { Header } from './features/layout/Header.tsx'
import { SaveFileUpload } from './features/save-file/SaveFileUpload.tsx'

function App() {
  const [saveFile, setSaveFile] = useState<File | null>(null)

  return (
    <div className="site">
      <Header />
      <main className="site-main">
        <SaveFileUpload selectedFile={saveFile} onSelect={setSaveFile} />
      </main>
      <Footer />
    </div>
  )
}

export default App

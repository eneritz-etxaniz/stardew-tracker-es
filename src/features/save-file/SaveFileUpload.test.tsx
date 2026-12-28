import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import '../../i18n/i18n.ts'
import { SaveFileUpload } from './SaveFileUpload.tsx'

describe('SaveFileUpload', () => {
  it('shows a file input with a label in Spanish', () => {
    const html = renderToStaticMarkup(
      <SaveFileUpload selectedFile={null} onSelect={() => {}} />,
    )
    expect(html).toContain('type="file"')
    expect(html).toContain('Arrastra aquí tu partida')
    expect(html).not.toContain('role="status"')
  })

  it('shows the name of the chosen file', () => {
    const file = new File(['<SaveGame />'], 'Granja_123456789')
    const html = renderToStaticMarkup(
      <SaveFileUpload selectedFile={file} onSelect={() => {}} />,
    )
    expect(html).toContain('Granja_123456789')
  })
})

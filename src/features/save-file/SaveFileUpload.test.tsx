import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import '../../i18n/i18n.ts'
import { SaveFileUpload } from './SaveFileUpload.tsx'

describe('SaveFileUpload', () => {
  it('shows a file input with a label in Spanish', () => {
    const html = renderToStaticMarkup(
      <SaveFileUpload
        selectedFile={null}
        onSelect={() => {}}
        onRemove={() => {}}
      />,
    )
    expect(html).toContain('type="file"')
    expect(html).toContain('Arrastra aquí tu partida')
    expect(html).not.toContain('seed-tag')
  })

  it('shows the chosen file on a tag', () => {
    const file = new File(['<SaveGame />'], 'Granja_123456789')
    const html = renderToStaticMarkup(
      <SaveFileUpload
        selectedFile={file}
        onSelect={() => {}}
        onRemove={() => {}}
      />,
    )
    expect(html).toContain('Granja_<wbr/>123456789')
    expect(html).toContain('>Quitar</button>')
  })
})

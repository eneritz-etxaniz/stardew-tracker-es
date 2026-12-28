import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import '../../i18n/i18n.ts'
import { SaveFileHelp } from './SaveFileHelp.tsx'

describe('SaveFileHelp', () => {
  const html = renderToStaticMarkup(<SaveFileHelp />)

  it('lists the three steps as boxes to tick', () => {
    expect(html.match(/type="checkbox"/g)).toHaveLength(3)
    expect(html).toContain('Entra en la carpeta de tu granja.')
  })

  it('gives the folder for Windows and for macOS and Linux', () => {
    expect(html).toContain('%AppData%\\StardewValley\\Saves')
    expect(html).toContain('~/.config/StardewValley/Saves')
  })
})

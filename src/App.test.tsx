import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import App from './App.tsx'
import './i18n/i18n.ts'

describe('App', () => {
  it('shows the title and description in Spanish', () => {
    const html = renderToStaticMarkup(<App />)
    expect(html).toContain('<h1>Stardew Tracker</h1>')
    expect(html).toContain(
      'Mira tu progreso en Stardew Valley a partir de tu partida guardada.',
    )
  })
})

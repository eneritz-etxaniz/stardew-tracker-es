import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import '../../i18n/i18n.ts'
import { Footer, SPANISH_WIKI_URL, STARDEW_CHECKUP_URL } from './Footer.tsx'

describe('Footer', () => {
  const html = renderToStaticMarkup(<Footer />)

  it('credits Stardew Checkup with a link to it', () => {
    expect(html).toContain(
      `<a href="${STARDEW_CHECKUP_URL}">Stardew Checkup</a>`,
    )
    expect(html).toContain('MouseyPounds')
  })

  it('credits the Spanish wiki and its licence', () => {
    expect(html).toContain(`<a href="${SPANISH_WIKI_URL}">`)
    expect(html).toContain('CC BY-NC-SA 3.0')
  })

  it('says it is a fan project in Spanish', () => {
    expect(html).toContain('proyecto de fans')
  })
})

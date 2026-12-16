import { afterEach, describe, expect, it } from 'vitest'
import i18n, { DEFAULT_LANGUAGE } from './i18n.ts'

describe('i18n', () => {
  afterEach(async () => {
    await i18n.changeLanguage(DEFAULT_LANGUAGE)
  })

  it('uses Spanish by default', () => {
    expect(i18n.language).toBe('es')
    expect(i18n.t('app.description')).toBe(
      'Mira tu progreso en Stardew Valley a partir de tu partida guardada.',
    )
  })

  it('shows English text when the language is English', async () => {
    await i18n.changeLanguage('en')
    expect(i18n.t('app.description')).toBe(
      'See your Stardew Valley progress from your save file.',
    )
  })

  it('falls back to Spanish for a language it does not have', async () => {
    await i18n.changeLanguage('fr')
    expect(i18n.t('app.description')).toBe(
      'Mira tu progreso en Stardew Valley a partir de tu partida guardada.',
    )
  })
})

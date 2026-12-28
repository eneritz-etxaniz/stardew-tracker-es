import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import '../../i18n/i18n.ts'
import { FarmSummary } from './FarmSummary.tsx'

describe('FarmSummary', () => {
  const html = renderToStaticMarkup(
    <FarmSummary
      summary={{
        farmName: 'Los Girasoles',
        farmerName: 'Lucía',
        money: 12345,
        millisecondsPlayed: 9_000_000,
      }}
    />,
  )

  it('shows the farm name as the title', () => {
    expect(html).toContain('Granja Los Girasoles')
  })

  it('shows the farmer, the money and the play time in Spanish', () => {
    expect(html).toContain('Lucía')
    expect(html).toContain('12.345 g')
    expect(html).toContain('2 h 30 min')
  })
})

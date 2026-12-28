// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { parseSaveFile } from './parseSaveFile.ts'

// A made-up save with only the fields the app reads. No real player data.
const SAMPLE_SAVE = `<?xml version="1.0" encoding="utf-8"?>
<SaveGame xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <player>
    <name>Lucía</name>
    <farmName>Los Girasoles</farmName>
    <money>12345</money>
    <millisecondsPlayed>9000000</millisecondsPlayed>
    <friendshipData>
      <item>
        <key><string>Abigail</string></key>
        <value><Friendship><Points>750</Points></Friendship></value>
      </item>
    </friendshipData>
  </player>
  <farmhands>
    <Farmer>
      <name>Pablo</name>
      <money>99</money>
    </Farmer>
  </farmhands>
</SaveGame>`

describe('parseSaveFile', () => {
  it('reads the farm name, farmer name, money and play time', () => {
    expect(parseSaveFile(SAMPLE_SAVE)).toEqual({
      farmName: 'Los Girasoles',
      farmerName: 'Lucía',
      money: 12345,
      millisecondsPlayed: 9000000,
    })
  })

  it('reads the main farmer and not the farmhands', () => {
    expect(parseSaveFile(SAMPLE_SAVE)?.farmerName).toBe('Lucía')
  })

  it('returns null for text that is not XML', () => {
    expect(parseSaveFile('this is not a save file')).toBeNull()
  })

  it('returns null for XML that is not a save file', () => {
    expect(parseSaveFile('<recipe><name>Pizza</name></recipe>')).toBeNull()
  })

  it('returns null when a field is missing', () => {
    const withoutMoney = SAMPLE_SAVE.replace('<money>12345</money>', '')
    expect(parseSaveFile(withoutMoney)).toBeNull()
  })
})

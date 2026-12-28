import { describe, expect, it } from 'vitest'
import { pickFirstFile } from './pickFirstFile.ts'

function makeFile(name: string): File {
  return new File(['<SaveGame />'], name)
}

describe('pickFirstFile', () => {
  it('returns null when there are no files', () => {
    expect(pickFirstFile(null)).toBeNull()
    expect(pickFirstFile([])).toBeNull()
  })

  it('returns the only file', () => {
    const file = makeFile('Granja_123')
    expect(pickFirstFile([file])).toBe(file)
  })

  it('keeps only the first file when several are dropped', () => {
    const first = makeFile('Granja_123')
    const second = makeFile('Granja_123_old')
    expect(pickFirstFile([first, second])).toBe(first)
  })
})

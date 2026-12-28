import { describe, expect, it } from 'vitest'
import { splitPlayTime } from './formatPlayTime.ts'

describe('splitPlayTime', () => {
  it('splits milliseconds into hours and minutes', () => {
    expect(splitPlayTime(9_000_000)).toEqual({ hours: 2, minutes: 30 })
  })

  it('drops the seconds', () => {
    expect(splitPlayTime(59_999)).toEqual({ hours: 0, minutes: 0 })
  })

  it('handles long games', () => {
    const twoHundredHours = 200 * 60 * 60_000 + 5 * 60_000
    expect(splitPlayTime(twoHundredHours)).toEqual({ hours: 200, minutes: 5 })
  })
})

const MILLISECONDS_PER_MINUTE = 60_000
const MINUTES_PER_HOUR = 60

export function splitPlayTime(milliseconds: number): {
  hours: number
  minutes: number
} {
  const totalMinutes = Math.floor(milliseconds / MILLISECONDS_PER_MINUTE)
  return {
    hours: Math.floor(totalMinutes / MINUTES_PER_HOUR),
    minutes: totalMinutes % MINUTES_PER_HOUR,
  }
}

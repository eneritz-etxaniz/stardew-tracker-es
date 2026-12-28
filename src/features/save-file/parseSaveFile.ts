export type SaveSummary = {
  farmName: string
  farmerName: string
  money: number
  millisecondsPlayed: number
}

function readChildText(parent: Element, tagName: string): string | null {
  for (const child of Array.from(parent.children)) {
    if (child.tagName === tagName) {
      return child.textContent
    }
  }
  return null
}

function readNumber(parent: Element, tagName: string): number | null {
  const text = readChildText(parent, tagName)
  if (text === null || text.trim() === '') {
    return null
  }
  const value = Number(text)
  return Number.isFinite(value) ? value : null
}

export function parseSaveFile(xml: string): SaveSummary | null {
  const document = new DOMParser().parseFromString(xml, 'application/xml')
  const root = document.documentElement

  if (document.getElementsByTagName('parsererror').length > 0) {
    return null
  }
  if (root.tagName !== 'SaveGame') {
    return null
  }

  const player = Array.from(root.children).find(
    (child) => child.tagName === 'player',
  )
  if (!player) {
    return null
  }

  const farmName = readChildText(player, 'farmName')
  const farmerName = readChildText(player, 'name')
  const money = readNumber(player, 'money')
  const millisecondsPlayed = readNumber(player, 'millisecondsPlayed')

  if (
    farmName === null ||
    farmerName === null ||
    money === null ||
    millisecondsPlayed === null
  ) {
    return null
  }

  return { farmName, farmerName, money, millisecondsPlayed }
}

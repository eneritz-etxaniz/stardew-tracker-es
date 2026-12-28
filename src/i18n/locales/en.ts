import type { Translations } from './es.ts'

export const en: Translations = {
  app: {
    title: 'Stardew Tracker',
    description: 'See your Stardew Valley progress from your save file.',
  },
  upload: {
    title: 'Your save file',
    dropHere: 'Drop your save file here',
    orChoose: 'or click to choose the file',
    chosen: 'Chosen save file',
    remove: 'Remove',
    stays: 'Your save file is read in your browser and never sent anywhere.',
  },
  summary: {
    farm: '{{name}} Farm',
    farmer: 'Name',
    money: 'Money',
    moneyValue: '{{amount}}g',
    playTime: 'Play time',
    playTimeValue: '{{hours}} h {{minutes}} min',
  },
  help: {
    title: 'Where is my save file?',
    openFolder: 'Open the saves folder.',
    openWindows:
      'On Windows, press Windows + R, type %AppData%\\StardewValley\\Saves and press Enter.',
    openMacLinux: 'On macOS and Linux, it is in ~/.config/StardewValley/Saves.',
    openFarm: 'Open the folder of your farm.',
    chooseFile:
      'Choose the file with the same name as the folder, with no extension.',
  },
  footer: {
    inspiredBy: 'Inspired by',
    inspiredByAuthor: 'by MouseyPounds.',
    namesFrom: 'Names come from the',
    wiki: 'Spanish Stardew Valley Wiki',
    wikiLicence: '(CC BY-NC-SA 3.0).',
    fanProject:
      'Stardew Valley is made by ConcernedApe. This is a fan project, not linked to the game.',
  },
}

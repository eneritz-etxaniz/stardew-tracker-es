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
    chosen: 'Chosen save file:',
    stays: 'Your save file is read in your browser and never sent anywhere.',
    whereTitle: 'Where is my save file?',
    whereWindows:
      'On Windows, press Windows + R, type %AppData%\\StardewValley\\Saves and press Enter.',
    whereMacLinux:
      'On macOS and Linux, it is in ~/.config/StardewValley/Saves.',
    whichFile:
      'Open the folder of your farm and choose the file with the same name as the folder, with no extension.',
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

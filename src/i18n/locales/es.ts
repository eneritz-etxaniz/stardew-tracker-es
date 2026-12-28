export const es = {
  app: {
    title: 'Stardew Tracker',
    description:
      'Mira tu progreso en Stardew Valley a partir de tu partida guardada.',
  },
  upload: {
    title: 'Tu partida',
    dropHere: 'Arrastra aquí tu partida',
    orChoose: 'o pulsa para elegir el archivo',
    chosen: 'Partida elegida',
    remove: 'Quitar',
    stays: 'Tu partida se lee en tu navegador y no se envía a ningún sitio.',
  },
  summary: {
    farm: 'Granja {{name}}',
    farmer: 'Nombre',
    money: 'Dinero',
    moneyValue: '{{amount}} g',
    playTime: 'Tiempo de juego',
    playTimeValue: '{{hours}} h {{minutes}} min',
  },
  help: {
    title: '¿Dónde está mi partida?',
    openFolder: 'Abre la carpeta de partidas.',
    openWindows:
      'En Windows, pulsa Windows + R, escribe %AppData%\\StardewValley\\Saves y pulsa Enter.',
    openMacLinux: 'En macOS y Linux, está en ~/.config/StardewValley/Saves.',
    openFarm: 'Entra en la carpeta de tu granja.',
    chooseFile:
      'Elige el archivo que se llama igual que la carpeta, sin extensión.',
  },
  footer: {
    inspiredBy: 'Inspirado en',
    inspiredByAuthor: 'de MouseyPounds.',
    namesFrom: 'Los nombres vienen de la',
    wiki: 'Wiki de Stardew Valley en español',
    wikiLicence: '(CC BY-NC-SA 3.0).',
    fanProject:
      'Stardew Valley es de ConcernedApe. Este es un proyecto de fans, sin relación con el juego.',
  },
}

export type Translations = typeof es

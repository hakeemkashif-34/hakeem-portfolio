// Every colour used in the background scene. Retune the whole scene here.
export const palette = {
  // Sky
  skyTop: '#7fb8ec',
  skyMid: '#b9b4ee',
  skyHorizon: '#f6c6d6',

  // Clouds
  cloudLight: '#ffffff',
  cloudShade: '#e4dcf5',

  // Distant hills
  hillFar: '#c4bce6',
  hillNear: '#a59dd8',

  // Plateau
  plateauFar: '#f7c9a8',
  plateauNear: '#f0a284',
  ridgeLight: '#fbd8bd',
  ridgeDark: '#e08b70',
  lip: '#fde5cf',
  lipShadow: '#b8604c',

  // Canyon walls
  wallTop: '#c96a4a',
  wallMid: '#9a4a4a',
  wallDeep: '#3e2450',
  streakDark: '#7a3a40',
  streakLight: '#d98a64',
  wallSideLit: '#d77d57',
  wallSideShade: '#6e3548',

  // Pillars
  pillarBackBody: '#8e5a78',
  pillarBackTop: '#c79aaa',
  pillarFrontBody: '#b4583e',
  pillarFrontTop: '#f2b08c',
  pillarBackShade: '#5e3a5e',
  pillarFrontShade: '#7a3434',
  pillarRim: '#8a4a3c',

  // Haze
  haze: '#b9a3d9',

  // Island rock (shared by every island)
  rockHighlight: '#ece4ff',
  rockLight: '#cdbdf2',
  rockMid: '#9f88d8',
  rockDark: '#634e9e',
  rockTip: '#3f3070',
  rockStreak: '#5a4692',

  // Island surfaces: light, main, dark
  workLight: '#b4d5fc',
  workMain: '#5b9bf0',
  workDark: '#3567c4',
  projectsLight: '#aef0da',
  projectsMain: '#4cc3a0',
  projectsDark: '#22897d',
  aboutLight: '#ffe2a6',
  aboutMain: '#ffb454',
  aboutDark: '#e0822a',
  leadershipLight: '#ffc9d0',
  leadershipMain: '#ff8b9a',
  leadershipDark: '#e8615a',
  educationLight: '#c6c9fa',
  educationMain: '#7f84e2',
  educationDark: '#5257bf',

  // Shared object accents
  windowLit: '#ffe58a',
  windowDark: '#2f4f99',
  screen: '#2b2350',
  screenGlow: '#8fd3ff',
  screenInner: '#1e1a3d',
  screenNight: '#2e2a5a',
  screenSoft: '#3b3270',
  wood: '#a8704a',
  woodDark: '#7a4c32',
  metal: '#5b5f7a',
  metalLight: '#b9bdd4',
  cream: '#fff6e8',
  leafLight: '#7fd88a',
  leaf: '#3fae6a',
  leafDark: '#2b7f55',
  trunk: '#8a5a3c',
  gold: '#ffd166',
  goldDeep: '#f0a830',
  signalRed: '#ff4d5e',
  codePink: '#ff8fc7',
  codeBlue: '#7cc4ff',
  codeGold: '#ffd166',
  codeMint: '#9bf2c8',

  // Lines to the islands
  lineCore: '#fff0c2',
  lineGlow: '#ffc861',

  // Memory ball platform
  platformTop: '#f3e6ff',
  platformSide: '#b7a2e3',
  platformShade: '#6d58a8',
  platformGlow: '#ffe4a0',

  // Island labels
  labelBg: 'rgba(255, 255, 255, 0.88)',

  // Title
  titleText: '#2b2350',
  titleGlow: 'rgba(255, 255, 255, 0.7)',

  // Dev-only debug overlay
  debugBand: '#00c2ff',
  debugClear: '#ff3d7f',
  debugPoint: '#00ff9c',
} as const

// Every colour used in the background scene. Retune the whole scene here.
export const palette = {
  // Sky
  skyTop: '#7fb8ec',
  skyMid: '#b9b4ee',
  skyHorizon: '#f6c6d6',

  // Clouds
  cloudLight: '#ffffff',
  cloudShade: '#e4dcf5',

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

  // Canyon depths
  canyonAbyss: '#140a22',
  mist: '#8a78bf',
  pebble: '#7d68b8',
  islandShadow: '#1c0f2e',

  // Memory shelves
  shelfBody: '#3a2866',
  shelfFrame: '#6a55a8',
  shelfCap: '#8b77c9',
  shelfLedge: '#43336f',
  shelfHaze: '#e7c3dc',
  /** Soft grey wash that tones the shelves down so the islands stand out. */
  shelfGrey: '#c9c3d8',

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

  // Memory ball glass tube
  tubeEdge: 'rgba(255, 255, 255, 0.75)',
  tubeSide: 'rgba(236, 228, 255, 0.55)',
  tubeMiddle: 'rgba(255, 255, 255, 0.12)',
  tubeShine: 'rgba(255, 255, 255, 0.9)',
  tubeGlow: 'rgba(255, 228, 160, 0.45)',

  // Island string lights
  bulbWarm: '#ffe08a',
  bulbPink: '#ffb3d1',
  bulbMint: '#b8ffe0',
  wire: '#4a3a7a',

  // Extra object accents
  glass: '#d8ecff',
  roofRed: '#ef5b5b',
  carYellow: '#ffcc4d',
  stageLight: '#fff3c4',
  chalk: '#2f5d50',
  backpack: '#ff7a59',
  blanketRed: '#f26b6b',

  // Dims an island (other islands on hover, and sleeping islands at night)
  islandShade: '#1d1a33',

  // Hover effects
  sparkle: '#fff6d6',

  // Island labels
  labelBg: '#2e2a5e',
  labelText: '#f3f0ff',

  // Opening sequence (night)
  nightSkyTop: '#0b1033',
  nightSkyHorizon: '#24245a',
  nightVeil: '#070a22',
  nightTitle: '#f3f1ff',
  nightTitleGlow: 'rgba(170, 190, 255, 0.85)',

  // Prompt under the title
  promptText: '#2b2350',
  promptGlow: 'rgba(255, 255, 255, 0.75)',
  memoryText: '#ffe14d',
  memoryGlow: 'rgba(36, 24, 70, 0.9)',

  // Title
  titleText: '#2b2350',
  titleGlow: 'rgba(255, 255, 255, 0.7)',
  /** Soft warm glow around "Hakeem's". */
  nameGlow: 'rgba(255, 240, 190, 0.95)',

  // Island pages (top bar, cards, text)
  pageInk: '#f3f0ff',
  /** Company names that link out (Work Experience): turquoise, bright but not neon. */
  pageCompanyLink: '#5ad6c8',
  /** About Me intro links, each in a brand-like colour that stays readable on the dark terminal card. */
  linkFullscript: '#7fdc9c',
  linkShopify: '#bfe07a',
  linkKma: '#9ec2ff',
  linkClearPath: '#f0d58c',
  linkYoutube: '#ff7a7a',
  linkWoba: '#ffab66',
  pageInkSoft: '#c9c3e8',
  /** Dark purple surfaces with light text. Tint is the deeper shade (inputs, tags, inner panels). */
  pageCard: '#2e2a5e',
  pageCardEdge: '#4a4589',
  pageTint: '#241f4d',
  pageShadow: 'rgba(8, 5, 25, 0.45)',
  pageBarBg: 'rgba(46, 42, 94, 0.95)',
  /** Dark text on a solid island colour (buttons, badges, the active tab). */
  pageOnAccent: '#1c1538',
  /** Page background: a deep purple sky, a soft glow at the bottom, faint clouds. */
  pageBgTop: '#1b1644',
  pageBgMid: '#221b50',
  pageBgBottom: '#2b215b',
  pageGlow: '#46306e',
  pageCloud: '#312b69',
  pageCloudShade: '#2a245f',
  /** The top-left name tag: teal brackets, light name. */
  tagBracket: '#5fd8c8',
  tagName: '#f3f0ff',
  pageFocus: '#f0a830',
  statusGreen: '#2f9e6a',
  statusGreenSoft: '#274556',
  statusGreenText: '#7ee0b0',
  errorRed: '#ff9f94',
  terminalBody: '#2b2350',
  terminalBar: '#3b3270',
  terminalText: '#f6eedd',
  terminalPrompt: '#9bf2c8',
  terminalCommand: '#ffd166',
  contactMain: '#f0a830',
  contactDark: '#b86e12',
  contactLight: '#ffe2a6',

  // Dev-only debug overlay
  debugBand: '#00c2ff',
  debugClear: '#ff3d7f',
  debugPoint: '#00ff9c',
} as const

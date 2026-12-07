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

  // Title
  titleText: '#2b2350',
  titleGlow: 'rgba(255, 255, 255, 0.7)',

  // Dev-only debug overlay
  debugBand: '#00c2ff',
  debugClear: '#ff3d7f',
} as const

import type { CSSProperties } from 'react'
import { palette as c } from '../scene/palette'

/** Scene text colours as CSS variables. Set on the home page root. */
export const sceneThemeVars = {
  '--sky-top': c.skyTop,
  '--title-text': c.titleText,
  '--title-glow': c.titleGlow,
  '--prompt-backing': c.promptBacking,
  '--memory-text': c.memoryText,
  '--memory-glow': c.memoryGlow,
  '--line-core': c.lineCore,
  '--line-glow-soft': `${c.lineGlow}80`,
  '--line-glow-faint': `${c.lineGlow}2e`,
  '--sparkle': c.sparkle,
  '--dust': c.dust,
  '--night-title': c.nightTitle,
  '--night-title-glow': c.nightTitleGlow,
  '--label-bg': c.labelBg,
  '--label-text': c.labelText,
  '--label-glow': c.lineGlow,
  // "Hakeem" in the title: a gradient through the island colours (darker shades, readable on the sky).
  '--name-gradient': `linear-gradient(90deg, ${c.workDark}, ${c.projectsDark}, ${c.aboutDark}, ${c.leadershipDark}, ${c.educationDark})`,
  '--name-glow': c.titleGlow,
  '--name-glow-warm': c.memoryGlow,
  // Memory ball tube
  '--tube-edge': c.tubeEdge,
  '--tube-side': c.tubeSide,
  '--tube-middle': c.tubeMiddle,
  '--tube-shine': c.tubeShine,
  '--tube-glow': c.tubeGlow,
} as CSSProperties

/** The colour set each page is tinted with. */
export type Accent = 'work' | 'projects' | 'about' | 'leadership' | 'education' | 'contact' | 'home'

type AccentColours = { light: string; main: string; dark: string; text: string }

export const ACCENTS: Record<Accent, AccentColours> = {
  work: { light: c.workLight, main: c.workMain, dark: c.workDark, text: c.workText },
  projects: { light: c.projectsLight, main: c.projectsMain, dark: c.projectsDark, text: c.projectsText },
  about: { light: c.aboutLight, main: c.aboutMain, dark: c.aboutDark, text: c.aboutText },
  leadership: { light: c.leadershipLight, main: c.leadershipMain, dark: c.leadershipDark, text: c.leadershipText },
  education: { light: c.educationLight, main: c.educationMain, dark: c.educationDark, text: c.educationText },
  contact: { light: c.contactLight, main: c.contactMain, dark: c.contactDark, text: c.contactText },
  home: { light: c.platformTop, main: c.platformSide, dark: c.platformShade, text: c.pageInk },
}

/** CSS variables for one accent. Put on any element to tint what is inside it. */
export function accentVars(accent: Accent): CSSProperties {
  const a = ACCENTS[accent]
  return {
    '--accent-light': a.light,
    '--accent': a.main,
    '--accent-dark': a.dark,
    '--accent-text': a.text,
  } as CSSProperties
}

/** Shared page colours as CSS variables. Set on the page layout root. */
export const pageThemeVars = {
  '--sky-top': c.skyTop,
  '--sky-mid': c.skyMid,
  '--sky-horizon': c.skyHorizon,
  '--plateau-glow': c.plateauFar,
  '--cloud': c.cloudLight,
  '--cloud-shade': c.cloudShade,
  '--ink': c.pageInk,
  '--ink-soft': c.pageInkSoft,
  '--card': c.pageCard,
  '--card-edge': c.pageCardEdge,
  '--tint': c.pageTint,
  '--shadow': c.pageShadow,
  '--bar-bg': c.pageBarBg,
  '--focus': c.pageFocus,
  '--status-green': c.statusGreen,
  '--status-green-soft': c.statusGreenSoft,
  '--error': c.errorRed,
  '--terminal-body': c.terminalBody,
  '--terminal-bar': c.terminalBar,
  '--terminal-text': c.terminalText,
  '--terminal-prompt': c.terminalPrompt,
  '--terminal-command': c.terminalCommand,
  '--dot-red': c.signalRed,
  '--dot-gold': c.gold,
  '--dot-green': c.leafLight,
} as CSSProperties

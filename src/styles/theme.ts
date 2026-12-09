import type { CSSProperties } from 'react'
import { palette as c } from '../scene/palette'

/** Scene text colours as CSS variables. Set on the home page root. */
export const sceneThemeVars = {
  '--sky-top': c.skyTop,
  '--title-text': c.titleText,
  '--title-glow': c.titleGlow,
  '--name-glow': c.nameGlow,
  '--prompt-text': c.promptText,
  '--prompt-glow': c.promptGlow,
  '--memory-text': c.memoryText,
  '--memory-glow': c.memoryGlow,
  '--line-core': c.lineCore,
  '--line-glow-soft': `${c.lineGlow}80`,
  '--line-glow-faint': `${c.lineGlow}2e`,
  '--sparkle': c.sparkle,
  '--night-title': c.nightTitle,
  '--night-title-glow': c.nightTitleGlow,
  '--label-bg': c.labelBg,
  '--label-text': c.labelText,
  '--label-glow': c.lineGlow,
  // Memory ball tube
  '--tube-edge': c.tubeEdge,
  '--tube-side': c.tubeSide,
  '--tube-middle': c.tubeMiddle,
  '--tube-shine': c.tubeShine,
  '--tube-glow': c.tubeGlow,
} as CSSProperties

/** The colour set each page is tinted with. */
export type Accent = 'work' | 'projects' | 'about' | 'leadership' | 'education' | 'contact' | 'home'

/** light: text on dark surfaces. main: solid fills (dark text on it). dark: shadows. */
type AccentColours = { light: string; main: string; dark: string }

export const ACCENTS: Record<Accent, AccentColours> = {
  work: { light: c.workLight, main: c.workMain, dark: c.workDark },
  projects: { light: c.projectsLight, main: c.projectsMain, dark: c.projectsDark },
  about: { light: c.aboutLight, main: c.aboutMain, dark: c.aboutDark },
  leadership: { light: c.leadershipLight, main: c.leadershipMain, dark: c.leadershipDark },
  education: { light: c.educationLight, main: c.educationMain, dark: c.educationDark },
  contact: { light: c.contactLight, main: c.contactMain, dark: c.contactDark },
  home: { light: c.platformTop, main: c.platformSide, dark: c.platformShade },
}

/** Mixes 2 hex colours: `amount` of `a`, the rest `b`. */
function mix(a: string, b: string, amount: number) {
  const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const [x, y] = [rgb(a), rgb(b)]
  return `#${x.map((v, i) => Math.round(v * amount + y[i] * (1 - amount)).toString(16).padStart(2, '0')).join('')}`
}

/**
 * CSS variables for one accent. Put on any element to tint what is inside it.
 * --accent-text: the light shade, for text on the dark cards. --accent: solid fills, with --on-accent text.
 * --accent-soft: the island colour mixed into the deep purple, for hover and selected backgrounds (light text on it).
 */
export function accentVars(accent: Accent): CSSProperties {
  const a = ACCENTS[accent]
  return {
    '--accent-text': a.light,
    '--accent': a.main,
    '--accent-dark': a.dark,
    '--accent-soft': mix(a.main, c.pageTint, 0.28),
  } as CSSProperties
}

/** Shared page colours as CSS variables. Set on the page layout root. */
export const pageThemeVars = {
  '--page-bg-top': c.pageBgTop,
  '--page-bg-mid': c.pageBgMid,
  '--page-bg-bottom': c.pageBgBottom,
  '--page-glow': c.pageGlow,
  '--ink': c.pageInk,
  '--company-link': c.pageCompanyLink,
  '--link-fullscript': c.linkFullscript,
  '--link-shopify': c.linkShopify,
  '--link-kma': c.linkKma,
  '--link-clear-path': c.linkClearPath,
  '--link-youtube': c.linkYoutube,
  '--link-woba': c.linkWoba,
  '--on-accent': c.pageOnAccent,
  '--tag-bracket': c.tagBracket,
  '--tag-name': c.tagName,
  // The Contact button uses the same look as "Get in touch" on the home scene.
  '--label-bg': c.labelBg,
  '--label-text': c.labelText,
  '--label-glow': c.lineGlow,
  '--line-core': c.lineCore,
  '--ink-soft': c.pageInkSoft,
  '--card': c.pageCard,
  '--card-edge': c.pageCardEdge,
  '--tint': c.pageTint,
  '--shadow': c.pageShadow,
  '--bar-bg': c.pageBarBg,
  '--focus': c.pageFocus,
  '--status-green': c.statusGreen,
  '--status-green-soft': c.statusGreenSoft,
  '--status-green-text': c.statusGreenText,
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

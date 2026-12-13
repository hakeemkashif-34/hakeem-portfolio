import { ISLANDS, islandBox } from '../layout'

/** Phone layout sizes. */
export const PHONE = {
  /** Space kept on each side of the widest island box, in px. */
  sideGap: 12,
  /** The largest an island is drawn, in screen pixels per viewBox unit (on wider phones). */
  maxScale: 1.05,
  /** How much of an island must be on screen before its animation plays. */
  inViewShare: 0.55,
  /** The phone intro plays this many times faster than the desktop one (2 is half as long). */
  introSpeed: 2,
} as const

/** Widest island box, in viewBox units (About Me). */
const WIDEST = Math.max(...ISLANDS.map((island) => islandBox(island).w))

/** Screen pixels per viewBox unit for the stacked islands: every island at the same scale, the widest fitting the screen. */
export const phoneIslandScale = (screenWidth: number) => Math.min(PHONE.maxScale, (screenWidth - PHONE.sideGap * 2) / WIDEST)

import { palette as c } from '../palette'

/**
 * Shared sizes for the Work Experience island, so the art and its moving overlay (idle/WorkIdle.tsx) line up.
 * All in the island's own units (0, 0 is the centre of the top surface).
 */
export type Rack = { x: number; base: number; height: number }
export type Tower = { x: number; base: number; width: number; height: number }

// Every object stands at least 12px (at 1440x900) inside the rim of the top surface.
export const RACKS: Rack[] = [
  { x: -100, base: 0, height: 56 },
  { x: -72, base: -4, height: 44 },
]
export const TOWER: Tower = { x: 50, base: -1, width: 34, height: 134 }
/** Monitor stand centres on the desk, and the desk top. */
export const MONITOR_XS = [-18, 18]
export const DESK_Y = -13

/** A monitor's screen, relative to the bottom of its stand. */
export const SCREEN = { x: -16.5, y: -33.5, w: 33, h: 24 }
/** Distance between one row of code and the next. */
export const CODE_ROW = 3.6

/** Rows of "code" on a monitor: indent, length, colour. */
export type CodeRow = [number, number, string]

export const LEFT_CODE: CodeRow[] = [
  [0, 16, c.codePink],
  [4, 20, c.codeBlue],
  [4, 12, c.codeGold],
  [8, 16, c.codeMint],
  [4, 10, c.codeBlue],
  [0, 8, c.codePink],
]

export const RIGHT_CODE: CodeRow[] = [
  [0, 12, c.codeGold],
  [4, 22, c.codeMint],
  [8, 14, c.codePink],
  [8, 18, c.codeBlue],
  [4, 8, c.codeGold],
  [0, 14, c.codeMint],
]


export const TOWER_ROWS = 10

/** Status light centres down a rack, one per unit. */
export const rackLeds = (r: Rack) =>
  Array.from({ length: Math.floor((r.height - 6) / 9) }, (_, u) => ({ x: r.x + 6.5, y: r.base - r.height + 7.5 + u * 9, u }))

/** One tower window (row * 3 + column): position, size and whether it is lit. */
export function towerWindow(t: Tower, i: number) {
  const top = t.base - t.height
  const cellH = (t.height - 14) / TOWER_ROWS
  const row = Math.floor(i / 3)
  const col = i % 3
  return {
    x: t.x + 6 + col * ((t.width - 12) / 3) + 1,
    y: top + 8 + row * cellH + 1,
    width: (t.width - 12) / 3 - 2,
    height: cellH - 2.4,
    lit: (i * 7) % 5 !== 0,
  }
}

/** The code repeats every this many units, so the scroll loops with no jump. */
export const CODE_PERIOD = LEFT_CODE.length * CODE_ROW

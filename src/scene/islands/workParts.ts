/**
 * Shared sizes for the Work Experience island, so the art and its moving overlay (idle/WorkIdle.tsx) line up.
 * All in the island's own units (0, 0 is the centre of the top surface).
 */
export type Rack = { x: number; base: number; height: number }
export type Tower = { x: number; base: number; width: number; height: number }

export const RACKS: Rack[] = [
  { x: -112, base: -6, height: 62 },
  { x: -82, base: -8, height: 50 },
]
export const TOWER: Tower = { x: 48, base: -12, width: 42, height: 124 }
/** Monitor stand centres on the desk. */
export const MONITOR_XS = [-20, 20]

export const TOWER_ROWS = 10

export const rackUnits = (r: Rack) => Math.floor((r.height - 6) / 9)

/** Status light centres down a rack, one per unit. */
export const rackLeds = (r: Rack) =>
  Array.from({ length: rackUnits(r) }, (_, u) => ({ x: r.x + 6.5, y: r.base - r.height + 7.5 + u * 9, u }))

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

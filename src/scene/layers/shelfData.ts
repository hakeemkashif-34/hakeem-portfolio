import { ISLANDS, SHELF_SECTIONS, SHELVES, VIEW_WIDTH, type IslandId } from '../layout'
import { seededRandom } from '../random'

// Shared shelf geometry: towers and the top of the shelf band, in viewBox units.

export const { base, rowHeight: ROW, ballSpacing: SPACING } = SHELVES
export const BALL_R = 4.3

export type Tower = { x: number; w: number; top: number; section: IslandId }

/**
 * Clear space around each island label: towers under or beside a label stop this far below its bottom,
 * and the clear zone reaches this far past each side of the label (viewBox units).
 */
const LABEL_GAP_BELOW = 16
const LABEL_GAP_SIDE = 30
/** A label's half width, estimated from its text (it is about 8.5 units a letter plus its padding). */
const labelHalfWidth = (name: string) => name.length * 8.5 + 14
const LABEL_ZONES = ISLANDS.map((i) => {
  const half = labelHalfWidth(i.name) + LABEL_GAP_SIDE
  return { left: i.cx - half, right: i.cx + half, lowestTop: i.labelY + LABEL_GAP_BELOW }
})

/** The highest a tower spanning x to x + w may reach, so it never crowds a label. */
function capTop(x: number, w: number, top: number) {
  for (const z of LABEL_ZONES) if (x < z.right && x + w > z.left) top = Math.max(top, z.lowestTop)
  return top
}

const sectionAt = (x: number): IslandId => (SHELF_SECTIONS.find((s) => x >= s.left && x < s.right) ?? SHELF_SECTIONS[0]).id

/** A row of towers across the horizon. Widths are whole ball columns and heights whole shelf rows. */
function buildTowers(seed: number, [minTop, maxTop]: readonly [number, number], minCols: number, maxCols: number, startX: number): Tower[] {
  const rand = seededRandom(seed)
  const towers: Tower[] = []
  let x = startX
  while (x < VIEW_WIDTH + 60) {
    const cols = minCols + Math.floor(rand() * (maxCols - minCols + 1))
    const w = cols * SPACING
    const wanted = minTop + rand() * (maxTop - minTop)
    // Snap to the ball grid so balls sit neatly inside each tower.
    const snapped = Math.round(x / SPACING) * SPACING
    const top = capTop(snapped, w, wanted)
    // A capped tower rounds down, so it stays below the label; the rest keep their usual height.
    const rows = Math.max(1, top === wanted ? Math.round((base - top) / ROW) : Math.floor((base - top) / ROW))
    towers.push({ x: snapped, w, top: base - rows * ROW, section: sectionAt(snapped + w / 2) })
    x = snapped + w + 10 + Math.floor(rand() * 3) * SPACING
  }
  return towers
}

export const FAR_TOWERS = buildTowers(5, SHELVES.farTop, 4, 7, -70)
export const NEAR_TOWERS = buildTowers(9, SHELVES.nearTop, 6, 10, -40)

/** Top of the shelf band, a little above the tallest near tower. */
export const SHELF_TOP = Math.min(...NEAR_TOWERS.map((t) => t.top)) - 10

import { SHELF_SECTIONS, SHELVES, VIEW_WIDTH, type IslandId } from '../layout'
import { seededRandom } from '../random'

// Shared shelf geometry: towers, twinkle positions and the top of the shelf band, in viewBox units.

export const { base, rowHeight: ROW, ballSpacing: SPACING } = SHELVES
export const BALL_R = 4.3

export type Tower = { x: number; w: number; top: number; section: IslandId }

const sectionAt = (x: number): IslandId => (SHELF_SECTIONS.find((s) => x >= s.left && x < s.right) ?? SHELF_SECTIONS[0]).id

/** A row of towers across the horizon. Widths are whole ball columns and heights whole shelf rows. */
function buildTowers(seed: number, [minTop, maxTop]: readonly [number, number], minCols: number, maxCols: number, startX: number): Tower[] {
  const rand = seededRandom(seed)
  const towers: Tower[] = []
  let x = startX
  while (x < VIEW_WIDTH + 60) {
    const cols = minCols + Math.floor(rand() * (maxCols - minCols + 1))
    const w = cols * SPACING
    const rows = Math.round((base - (minTop + rand() * (maxTop - minTop))) / ROW)
    // Snap to the ball grid so balls sit neatly inside each tower.
    const snapped = Math.round(x / SPACING) * SPACING
    towers.push({ x: snapped, w, top: base - rows * ROW, section: sectionAt(snapped + w / 2) })
    x = snapped + w + 10 + Math.floor(rand() * 3) * SPACING
  }
  return towers
}

export const FAR_TOWERS = buildTowers(5, SHELVES.farTop, 4, 7, -70)
export const NEAR_TOWERS = buildTowers(9, SHELVES.nearTop, 6, 10, -40)

/** About 24 ball positions that twinkle, picked on the ball grid inside near towers. */
function buildTwinkles() {
  const rand = seededRandom(77)
  return Array.from({ length: 24 }, () => {
    const t = NEAR_TOWERS[Math.floor(rand() * NEAR_TOWERS.length)]
    const col = 1 + Math.floor(rand() * (t.w / SPACING - 2))
    const rows = (base - t.top) / ROW
    const row = Math.floor(rand() * (rows - 1))
    return { x: t.x + col * SPACING + SPACING / 2, y: t.top + row * ROW + ROW / 2 - 0.5 }
  })
}

export const TWINKLES = buildTwinkles()


/** Top of the shelf band, a little above the tallest near tower. */
export const SHELF_TOP = Math.min(...NEAR_TOWERS.map((t) => t.top)) - 10

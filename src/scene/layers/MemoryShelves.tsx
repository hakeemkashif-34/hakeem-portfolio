import { palette as c } from '../palette'
import { ISLANDS, SHELF_SECTIONS, SHELVES, VIEW_WIDTH, type IslandId } from '../layout'
import { ISLAND_COLOURS } from '../islands/islandColours'
import { seededRandom } from '../random'

const { base, rowHeight: ROW, ballSpacing: SPACING } = SHELVES
const TILE_COLS = 6
const TILE_ROWS = 4
const TILE_W = TILE_COLS * SPACING
const TILE_H = TILE_ROWS * ROW
/** Pattern origin, so shelf rows end exactly at the base. */
const ORIGIN_Y = base % TILE_H
const BALL_R = 4.3

/** Every ball colour used on the shelves, for the gradients. */
const BALL_COLOURS = Array.from(
  new Set(ISLANDS.flatMap(({ id }) => [ISLAND_COLOURS[id].main, ISLAND_COLOURS[id].light])),
)

const ballGradientId = (colour: string) => `ball-${colour.slice(1)}`
const ballGlowId = (colour: string) => `ball-glow-${colour.slice(1)}`

/** One pattern tile per section, in the island's own main and light colours only. */
function buildTile(id: IslandId, seed: number) {
  const rand = seededRandom(seed)
  const { main, light } = ISLAND_COLOURS[id]
  return Array.from({ length: TILE_COLS * TILE_ROWS }, (_, i) => {
    const roll = rand()
    const colour = roll < 0.7 ? main : light
    return { x: (i % TILE_COLS) * SPACING + SPACING / 2, y: Math.floor(i / TILE_COLS) * ROW + ROW / 2 - 0.5, colour }
  })
}

type Tower = { x: number; w: number; top: number; section: IslandId }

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

const FAR_TOWERS = buildTowers(5, SHELVES.farTop, 4, 7, -70)
const NEAR_TOWERS = buildTowers(9, SHELVES.nearTop, 6, 10, -40)

/** About 40 ball positions that twinkle, picked on the ball grid inside near towers. */
function buildTwinkles() {
  const rand = seededRandom(77)
  return Array.from({ length: 40 }, () => {
    const t = NEAR_TOWERS[Math.floor(rand() * NEAR_TOWERS.length)]
    const col = 1 + Math.floor(rand() * (t.w / SPACING - 2))
    const rows = (base - t.top) / ROW
    const row = Math.floor(rand() * (rows - 1))
    return { x: t.x + col * SPACING + SPACING / 2, y: t.top + row * ROW + ROW / 2 - 0.5 }
  })
}

const TWINKLES = buildTwinkles()

/** Pattern tiles and gradients for the shelves. Rendered inside the scene's <defs>. */
export function ShelfDefs() {
  return (
    <>
      {BALL_COLOURS.map((colour) => (
        <radialGradient key={colour} id={ballGradientId(colour)} cx="0.5" cy="0.5" r="0.5" fx="0.32" fy="0.3">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.32" stopColor={colour} />
          <stop offset="0.85" stopColor={colour} />
          <stop offset="1" stopColor={c.shelfBody} stopOpacity="0.7" />
        </radialGradient>
      ))}
      {BALL_COLOURS.map((colour) => (
        <radialGradient key={colour} id={ballGlowId(colour)}>
          <stop offset="0.4" stopColor={colour} stopOpacity="0.55" />
          <stop offset="1" stopColor={colour} stopOpacity="0" />
        </radialGradient>
      ))}
      {SHELF_SECTIONS.map(({ id }, i) => (
        <pattern key={id} id={`shelf-${id}`} patternUnits="userSpaceOnUse" x="0" y={ORIGIN_Y} width={TILE_W} height={TILE_H}>
          <rect width={TILE_W} height={TILE_H} fill={c.shelfBody} />
          {buildTile(id, 400 + i).map((b, k) => (
            <g key={k}>
              <circle cx={b.x} cy={b.y} r={BALL_R * 1.45} fill={`url(#${ballGlowId(b.colour)})`} />
              <circle cx={b.x} cy={b.y} r={BALL_R} fill={`url(#${ballGradientId(b.colour)})`} />
            </g>
          ))}
          {Array.from({ length: TILE_ROWS }, (_, r) => (
            <rect key={r} x="0" y={(r + 1) * ROW - 1.6} width={TILE_W} height="1.6" fill={c.shelfLedge} />
          ))}
        </pattern>
      ))}
      <linearGradient id="shelf-shade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={c.shelfBody} stopOpacity="0.75" />
        <stop offset="0.3" stopColor={c.shelfBody} stopOpacity="0" />
        <stop offset="0.65" stopColor={c.shelfBody} stopOpacity="0" />
        <stop offset="1" stopColor={c.shelfBody} stopOpacity="0.85" />
      </linearGradient>
      {/* Fades in from the top, so it never shows a hard edge against the sky. */}
      <linearGradient id="far-shelf-haze" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={c.shelfHaze} stopOpacity="0" />
        <stop offset="0.35" stopColor={c.shelfHaze} stopOpacity="0.35" />
        <stop offset="1" stopColor={c.shelfHaze} stopOpacity="0.4" />
      </linearGradient>
      <linearGradient id="shelf-haze" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={c.shelfHaze} stopOpacity="0" />
        <stop offset="0.6" stopColor={c.shelfHaze} stopOpacity="0.08" />
        <stop offset="1" stopColor={c.shelfHaze} stopOpacity="0.4" />
      </linearGradient>
      {ISLANDS.map(({ id }) => (
        <radialGradient key={id} id={`section-glow-${id}`} cx="0.5" cy="0.6" r="0.6">
          <stop offset="0" stopColor={ISLAND_COLOURS[id].light} stopOpacity="0.6" />
          <stop offset="1" stopColor={ISLAND_COLOURS[id].light} stopOpacity="0" />
        </radialGradient>
      ))}
    </>
  )
}

function TowerShape({ t, far }: { t: Tower; far?: boolean }) {
  const h = base - t.top
  return (
    <g>
      <rect x={t.x} y={t.top} width={t.w} height={h} fill={`url(#shelf-${t.section})`} />
      <rect x={t.x} y={t.top} width={t.w} height={h} fill="url(#shelf-shade)" />
      {/* Greyed out a little, so the shelves stay faintly coloured but sit behind the islands. */}
      <rect x={t.x} y={t.top} width={t.w} height={h} fill={c.shelfGrey} opacity="0.4" />
      <rect x={t.x - 3} y={t.top} width={4} height={h} fill={c.shelfFrame} />
      <rect x={t.x + t.w - 1} y={t.top} width={4} height={h} fill={c.shelfFrame} />
      <ellipse cx={t.x + t.w / 2} cy={t.top} rx={t.w / 2 + 4} ry={far ? 5 : 7} fill={c.shelfCap} />
      <rect x={t.x - 3} y={t.top + 3} width={t.w + 6} height={3} fill={c.shelfFrame} />
    </g>
  )
}

/** Rows of tall memory shelves along the horizon, grouped into one coloured section per island. */
function MemoryShelves() {
  const top = Math.min(...NEAR_TOWERS.map((t) => t.top)) - 10
  return (
    <g id="layer-shelves">
      <g opacity="0.75">
        {FAR_TOWERS.map((t) => (
          <TowerShape key={t.x} t={t} far />
        ))}
        <rect x="-60" y={top} width={VIEW_WIDTH + 120} height={base - top} fill="url(#far-shelf-haze)" />
      </g>
      {NEAR_TOWERS.map((t) => (
        <TowerShape key={t.x} t={t} />
      ))}
      <g className="shelf-twinkles">
        {TWINKLES.map((p, i) => (
          <circle key={i} className="shelf-twinkle" cx={p.x} cy={p.y} r={BALL_R * 0.9} fill={c.sparkle} opacity="0" />
        ))}
      </g>
      {SHELF_SECTIONS.map((s) => (
        <rect
          key={s.id}
          className="shelf-glow"
          data-shelf-glow={s.id}
          x={s.left}
          y={top - 20}
          width={s.right - s.left}
          height={base - top + 20}
          fill={`url(#section-glow-${s.id})`}
        />
      ))}
      <rect x="-60" y={top} width={VIEW_WIDTH + 120} height={base - top} fill="url(#shelf-haze)" />
    </g>
  )
}

export default MemoryShelves

import { palette as c } from '../palette'
import { ISLANDS, SHELF_SECTIONS, VIEW_WIDTH, type IslandId } from '../layout'
import { BALL_R, FAR_TOWERS, NEAR_TOWERS, ROW, SHELF_TOP, SPACING, base, type Tower } from './shelfData'
import { ISLAND_COLOURS } from '../islands/islandColours'
import { seededRandom } from '../random'

const TILE_COLS = 6
const TILE_ROWS = 4
const TILE_W = TILE_COLS * SPACING
const TILE_H = TILE_ROWS * ROW
/** Pattern origin, so shelf rows end exactly at the base. */
const ORIGIN_Y = base % TILE_H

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
  const top = SHELF_TOP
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
      <rect x="-60" y={top} width={VIEW_WIDTH + 120} height={base - top} fill="url(#shelf-haze)" />
    </g>
  )
}

export default MemoryShelves

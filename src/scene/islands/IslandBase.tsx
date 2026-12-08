import type { ReactNode } from 'react'
import { palette as c } from '../palette'
import { OBJECT_SCALE, type IslandId } from '../layout'
import { seededRandom } from '../random'
import { ISLAND_COLOURS } from './islandColours'

type IslandBaseProps = {
  id: IslandId
  width: number
  depth: number
  seed: number
  /** The island's objects, drawn on top of the surface. */
  children: ReactNode
}

type Lobe = { x: number; y: number; w: number }

// Puffy underside: [centre x, depth, half-width], as shares of the rim half-width and the depth.
// The middle lobe is the deepest and its bottom is the island's tip.
const LOBES: [number, number, number][] = [
  [-0.7, 0.52, 0.34],
  [-0.36, 0.82, 0.37],
  [0, 1, 0.38],
  [0.36, 0.8, 0.37],
  [0.7, 0.5, 0.34],
]

const BULB_COLOURS = [c.bulbWarm, c.bulbPink, c.bulbWarm, c.bulbMint]

const f = (n: number) => n.toFixed(1)

/** Builds the rock outline and its shading, the same on every load. */
function buildRock(width: number, depth: number, seed: number) {
  const rand = seededRandom(seed)
  const hw = width / 2
  const lobes: Lobe[] = LOBES.map(([x, y, w], i) => ({
    x: x * hw,
    // Keep the middle lobe exact so the tip is exactly (0, depth).
    y: (i === 2 ? 1 : y + (rand() - 0.5) * 0.08) * depth,
    w: w * hw,
  }))
  const creases = lobes.slice(0, -1).map((a, i) => {
    const b = lobes[i + 1]
    return { x: (a.x + a.w + b.x - b.w) / 2, y: Math.min(a.y, b.y) * 0.88 }
  })

  const first = lobes[0]
  const last = lobes[lobes.length - 1]
  let d = `M${f(-hw)},0 C${f(-hw - 4)},${f(first.y * 0.5)} ${f(first.x - first.w * 0.6)},${f(first.y)} ${f(first.x)},${f(first.y)}`
  creases.forEach((cr, i) => {
    const a = lobes[i]
    const b = lobes[i + 1]
    d += ` C${f(a.x + a.w * 0.6)},${f(a.y)} ${f(cr.x - 2)},${f(cr.y + (a.y - cr.y) * 0.5)} ${f(cr.x)},${f(cr.y)}`
    d += ` C${f(cr.x + 2)},${f(cr.y + (b.y - cr.y) * 0.5)} ${f(b.x - b.w * 0.6)},${f(b.y)} ${f(b.x)},${f(b.y)}`
  })
  d += ` C${f(last.x + last.w * 0.6)},${f(last.y)} ${f(hw + 4)},${f(last.y * 0.5)} ${f(hw)},0 Z`

  const highlights = lobes.map((l) => ({ cx: l.x - l.w * 0.3, cy: l.y * 0.55, rx: l.w * 0.4, ry: l.y * 0.22 }))
  const creaseLines = creases.map((cr) => `M${f(cr.x)},${f(cr.y)} Q${f(cr.x + (rand() - 0.5) * 4)},${f(cr.y * 0.82)} ${f(cr.x + (rand() - 0.5) * 6)},${f(cr.y * 0.62)}`)
  const streaks = lobes.flatMap((l) =>
    Array.from({ length: 2 }, () => {
      const x = l.x + (rand() - 0.5) * l.w
      const y0 = l.y * (0.25 + rand() * 0.2)
      const y1 = l.y * (0.6 + rand() * 0.25)
      return `M${f(x)},${f(y0)} Q${f(x + (rand() - 0.5) * 6)},${f((y0 + y1) / 2)} ${f(x + (rand() - 0.5) * 4)},${f(y1)}`
    }),
  )
  const pebbles = [
    { x: lobes[1].x, y: lobes[1].y + 10, r: Math.max(3, width * 0.014) },
    { x: lobes[3].x + 6, y: lobes[3].y + 16, r: Math.max(2.5, width * 0.011) },
  ]

  return { d, highlights, creaseLines, streaks, pebbles }
}

/** Bulbs along the front of the rim, on an ellipse just outside the surface. */
function buildBulbs(width: number) {
  const rx = width / 2 + 2
  const ry = width * 0.11 + 5
  const count = Math.round(width / 22)
  return Array.from({ length: count }, (_, i) => {
    const a = (Math.PI * (0.06 + (0.88 * i) / (count - 1)))
    return { x: Math.cos(a) * rx, y: 6 + Math.sin(a) * ry, fill: BULB_COLOURS[i % BULB_COLOURS.length] }
  })
}

const pebblePath = (x: number, y: number, r: number) =>
  `M${f(x - r)},${f(y)} L${f(x - r * 0.3)},${f(y - r * 0.8)} L${f(x + r)},${f(y - r * 0.3)} L${f(x + r * 0.5)},${f(y + r * 0.9)} Z`

/** The puffy floating rock underside, the coloured top surface and its rim lights. Origin is the top surface centre. */
function IslandBase({ id, width, depth, seed, children }: IslandBaseProps) {
  const rock = buildRock(width, depth, seed)
  const bulbs = buildBulbs(width)
  const colours = ISLAND_COLOURS[id]
  const rx = width / 2
  const ry = width * 0.11

  return (
    <g>
      <g className="island-rock">
        <path d={rock.d} fill="url(#rock-gradient)" />
        {rock.highlights.map((h, i) => (
          <ellipse key={i} cx={h.cx} cy={h.cy} rx={h.rx} ry={h.ry} fill={c.rockHighlight} opacity="0.18" />
        ))}
        {rock.creaseLines.map((d, i) => (
          <path key={i} d={d} fill="none" stroke={c.rockTip} strokeWidth="2" strokeLinecap="round" opacity="0.35" />
        ))}
        {rock.streaks.map((d, i) => (
          <path key={i} d={d} fill="none" stroke={i % 3 === 0 ? c.rockHighlight : c.rockStreak} strokeWidth="1.6" strokeLinecap="round" opacity="0.4" />
        ))}
        {rock.pebbles.map((p, i) => (
          <path key={i} d={pebblePath(p.x, p.y, p.r)} fill={c.rockMid} stroke={c.rockDark} strokeWidth="1" />
        ))}
      </g>

      {/* Rock rim, soil lip, then the surface. */}
      <ellipse cx="0" cy="8" rx={rx + 5} ry={ry + 2} fill={c.rockMid} />
      <ellipse cx="0" cy="5" rx={rx} ry={ry} fill={colours.dark} />
      <ellipse cx="0" cy="0" rx={rx} ry={ry} fill={`url(#surface-${id})`} />
      <ellipse cx={-rx * 0.12} cy={-ry * 0.2} rx={rx * 0.7} ry={ry * 0.55} fill={colours.light} opacity="0.35" />

      <g transform={`scale(${OBJECT_SCALE})`}>{children}</g>

      {/* String lights along the front rim. */}
      <g className="island-bulbs">
        <path d={`M${f(-rx - 2)},6 A${f(rx + 2)},${f(ry + 5)} 0 0 0 ${f(rx + 2)},6`} fill="none" stroke={c.wire} strokeWidth="1" opacity="0.7" />
        {bulbs.map((b, i) => (
          <g key={i} className={i % 3 === 1 ? 'island-twinkle' : undefined}>
            <circle cx={b.x} cy={b.y} r="5.5" fill="url(#bulb-glow)" />
            <circle cx={b.x} cy={b.y} r="2.1" fill={b.fill} />
          </g>
        ))}
      </g>
    </g>
  )
}

export default IslandBase

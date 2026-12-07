import type { ReactNode } from 'react'
import { palette as c } from '../palette'
import type { IslandId } from '../layout'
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

type Pt = [number, number]

const STEPS = 12

/**
 * Half-width of the rock at depth fraction t (0 = rim, 1 = tip), as a share of the rim half-width.
 * Bulges out a little below the rim, then curves in to a point.
 */
const profile = (t: number) => (1 + 0.09 * Math.sin(Math.PI * Math.min(t * 1.6, 1))) * Math.pow(1 - Math.pow(t, 1.7), 0.62)

/** Smooth path through points, using midpoints as curve ends. First and last points are exact. */
function smooth(pts: Pt[], start: 'M' | 'L' = 'M'): string {
  let d = `${start}${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`
  for (let i = 1; i < pts.length - 1; i++) {
    const [x, y] = pts[i]
    const mx = (x + pts[i + 1][0]) / 2
    const my = (y + pts[i + 1][1]) / 2
    d += ` Q${x.toFixed(1)},${y.toFixed(1)} ${mx.toFixed(1)},${my.toFixed(1)}`
  }
  const last = pts[pts.length - 1]
  return `${d} L${last[0].toFixed(1)},${last[1].toFixed(1)}`
}

/** Builds every path for one rock, the same on every load. */
function buildRock(width: number, depth: number, seed: number) {
  const rand = seededRandom(seed)
  const hw = width / 2
  const lumps = Array.from({ length: STEPS + 1 }, (_, i) => (i === 0 || i === STEPS ? 1 : 0.95 + rand() * 0.1))

  // Edge at a depth fraction, for a side (-1 left, 1 right) and a share of the half-width.
  const edge = (i: number, side: number, share = 1): Pt => {
    const t = i / STEPS
    return [side * hw * profile(t) * lumps[i] * share, depth * t]
  }

  const down = (side: number, share = 1) => Array.from({ length: STEPS + 1 }, (_, i) => edge(i, side, share))
  const left = down(-1)
  const right = down(1)

  // Two halves, so the tip at (0, depth) sits exactly on the outline.
  const outline = `${smooth(left)} ${smooth([...right].reverse(), 'L')} Z`
  const lit = `${smooth([...left.slice(0, -2), ...down(-1, 0.5).slice(0, -2).reverse()])} Z`
  const shade = `${smooth([...down(1, 0.3).slice(0, -1), ...right.slice(0, -1).reverse()])} Z`

  const streaks = Array.from({ length: 6 }, (_, k) => {
    const share = -0.75 + (1.5 * (k + 0.5 + (rand() - 0.5) * 0.6)) / 6
    const from = 1 + Math.floor(rand() * 2)
    const to = 6 + Math.floor(rand() * 4)
    const pts: Pt[] = []
    for (let i = from; i <= to; i++) {
      const t = i / STEPS
      pts.push([hw * profile(t) * share, depth * t])
    }
    return { d: smooth(pts), light: k % 3 === 0, width: 1.6 + rand() * 1.6 }
  })

  // Two rocky ledges across the upper rock.
  const ledges = [0.16, 0.34].map((t) => {
    const w = hw * profile(t) * 0.85
    const y = depth * t
    return `M${(-w).toFixed(1)},${y.toFixed(1)} Q0,${(y + depth * 0.06).toFixed(1)} ${w.toFixed(1)},${y.toFixed(1)}`
  })

  const pebbles = [
    { x: -hw * 0.3, y: depth * 0.9, r: Math.max(4, width * 0.022) },
    { x: hw * 0.24, y: depth * 0.98, r: Math.max(3, width * 0.015) },
  ]

  return { outline, lit, shade, streaks, ledges, pebbles }
}

/** Small diamond-ish rock shape centred on (x, y). */
const pebblePath = (x: number, y: number, r: number) =>
  `M${x - r},${y} L${x - r * 0.3},${y - r * 0.8} L${x + r},${y - r * 0.3} L${x + r * 0.5},${y + r * 0.9} Z`

/** The floating rock underside plus the coloured top surface. Origin is the top surface centre. */
function IslandBase({ id, width, depth, seed, children }: IslandBaseProps) {
  const rock = buildRock(width, depth, seed)
  const colours = ISLAND_COLOURS[id]
  const rx = width / 2
  const ry = width * 0.11

  return (
    <g>
      <g className="island-rock">
        <path d={rock.outline} fill="url(#rock-gradient)" />
        <path d={rock.lit} fill={c.rockHighlight} opacity="0.35" />
        <path d={rock.shade} fill={c.rockTip} opacity="0.3" />
        {rock.ledges.map((d, i) => (
          <path key={i} d={d} fill="none" stroke={c.rockDark} strokeWidth="2" opacity="0.35" strokeLinecap="round" />
        ))}
        {rock.streaks.map((s, i) => (
          <path
            key={i}
            d={s.d}
            fill="none"
            stroke={s.light ? c.rockHighlight : c.rockStreak}
            strokeWidth={s.width}
            strokeLinecap="round"
            opacity={s.light ? 0.45 : 0.5}
          />
        ))}
        {rock.pebbles.map((p, i) => (
          <path key={i} d={pebblePath(p.x, p.y, p.r)} fill={c.rockMid} stroke={c.rockDark} strokeWidth="1" />
        ))}
      </g>

      {/* Soil lip, then the surface on top of it. */}
      <ellipse cx="0" cy="7" rx={rx} ry={ry} fill={colours.dark} />
      <ellipse cx="0" cy="0" rx={rx} ry={ry} fill={`url(#surface-${id})`} />
      <ellipse cx={-rx * 0.12} cy={-ry * 0.2} rx={rx * 0.7} ry={ry * 0.55} fill={colours.light} opacity="0.35" />

      {children}
    </g>
  )
}

export default IslandBase

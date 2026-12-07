import { palette as c } from '../palette'
import { HORIZON_Y, LIP_Y, VIEW_WIDTH } from '../layout'
import { seededRandom } from '../random'

const ROW_COUNT = 12
const LEFT = -40
const RIGHT = VIEW_WIDTH + 40

/** Uneven edge line across the plateau at height y, wobbling by up to `wobble`. */
function edgePoints(y: number, wobble: number, rand: () => number) {
  const pts: [number, number][] = []
  const step = 60
  let drift = 0
  for (let x = LEFT; x <= RIGHT; x += step) {
    drift = drift * 0.6 + (rand() - 0.5) * wobble
    pts.push([x, y + drift])
  }
  return pts
}

const toLine = (pts: [number, number][]) => pts.map(([x, y]) => `${x},${y.toFixed(1)}`).join(' L')

type Row = { fill: string; opacity: number; band: string; ridge: string }

/** Rows get thinner toward the horizon, so the field reads as stretching far away. */
function buildRows(): Row[] {
  const rand = seededRandom(42)
  const depth = LIP_Y - HORIZON_Y
  const edges = Array.from({ length: ROW_COUNT + 1 }, (_, i) => {
    const y = HORIZON_Y + depth * Math.pow(i / ROW_COUNT, 1.7)
    const wobble = 1 + 5 * (i / ROW_COUNT)
    return edgePoints(y, wobble, rand)
  })

  return edges.slice(0, -1).map((top, i) => {
    const bottom = edges[i + 1]
    const band = `M${toLine(top)} L${toLine([...bottom].reverse())} Z`
    return {
      fill: i % 2 === 0 ? c.ridgeLight : c.ridgeDark,
      opacity: 0.25 + rand() * 0.3,
      band,
      ridge: `M${toLine(top)}`,
    }
  })
}

/** Long, partial darker strips that break up the rows so they look uneven. */
function buildStrips() {
  const rand = seededRandom(7)
  const depth = LIP_Y - HORIZON_Y
  return Array.from({ length: 16 }, () => {
    const t = 0.15 + rand() * 0.8
    const y = HORIZON_Y + depth * Math.pow(t, 1.7)
    const h = 1 + 5 * t
    const x = rand() * VIEW_WIDTH - 200
    const w = 250 + rand() * 600
    return { x, y, w, h, light: rand() > 0.5 }
  })
}

const ROWS = buildRows()
const STRIPS = buildStrips()

const LIP_EDGE = edgePoints(LIP_Y, 6, seededRandom(99))
const LIP_PATH = `M${toLine(LIP_EDGE)} L${toLine(LIP_EDGE.map(([x, y]) => [x, y - 9] as [number, number]).reverse())} Z`
const LIP_SHADOW = `M${toLine(LIP_EDGE.map(([x, y]) => [x, y + 3] as [number, number]))}`

function Plateau() {
  return (
    <g id="layer-plateau">
      <rect x={LEFT} y={HORIZON_Y} width={RIGHT - LEFT} height={LIP_Y - HORIZON_Y + 12} fill="url(#plateau-gradient)" />
      {ROWS.map((row, i) => (
        <g key={i}>
          <path d={row.band} fill={row.fill} opacity={row.opacity} />
          <path d={row.ridge} fill="none" stroke={c.lip} strokeWidth={0.6 + i * 0.12} opacity="0.55" />
        </g>
      ))}
      {STRIPS.map((s, i) => (
        <rect
          key={i}
          x={s.x}
          y={s.y}
          width={s.w}
          height={s.h}
          rx={s.h / 2}
          fill={s.light ? c.ridgeLight : c.ridgeDark}
          opacity="0.35"
        />
      ))}
      <rect x={LEFT} y={HORIZON_Y - 2} width={RIGHT - LEFT} height="34" fill="url(#horizon-haze)" />
      <path d={LIP_PATH} fill={c.lip} />
      <path d={LIP_SHADOW} fill="none" stroke={c.lipShadow} strokeWidth="4" opacity="0.6" />
    </g>
  )
}

export default Plateau

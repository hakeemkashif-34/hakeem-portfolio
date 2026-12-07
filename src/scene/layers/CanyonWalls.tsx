import { palette as c } from '../palette'
import { LIP_Y, VIEW_HEIGHT, VIEW_WIDTH } from '../layout'
import { seededRandom } from '../random'

type Streak = { d: string; fill: string; opacity: number }

/** Thin, tapered vertical streaks running down the back wall. */
function buildStreaks(): Streak[] {
  const rand = seededRandom(2024)
  return Array.from({ length: 90 }, (_, i) => {
    const x = rand() * VIEW_WIDTH
    const top = LIP_Y + 4 + rand() * 40
    const length = 120 + rand() * 480
    const w = 2 + rand() * 9
    const lean = (rand() - 0.5) * 10
    const bottom = top + length
    const d = `M${x - w / 2},${top} L${x + w / 2},${top} L${x + lean + w * 0.15},${bottom} L${x + lean - w * 0.15},${bottom} Z`
    const dark = i % 3 !== 0
    return { d, fill: dark ? c.streakDark : c.streakLight, opacity: dark ? 0.25 + rand() * 0.3 : 0.15 + rand() * 0.2 }
  })
}

const STREAKS = buildStreaks()

// Near side walls frame the gorge. They stay outside x 160 / 1760 inside the island band.
const LEFT_WALL = `M-20,${LIP_Y - 6} L70,${LIP_Y + 2} L120,580 L150,650 L215,800 L260,940 L300,${VIEW_HEIGHT + 20} L-20,${VIEW_HEIGHT + 20} Z`
const RIGHT_WALL = `M${VIEW_WIDTH + 20},${LIP_Y - 6} L${VIEW_WIDTH - 70},${LIP_Y + 2} L${VIEW_WIDTH - 120},580 L${VIEW_WIDTH - 150},650 L${VIEW_WIDTH - 215},800 L${VIEW_WIDTH - 260},940 L${VIEW_WIDTH - 300},${VIEW_HEIGHT + 20} L${VIEW_WIDTH + 20},${VIEW_HEIGHT + 20} Z`
const LEFT_EDGE = `M70,${LIP_Y + 2} L120,580 L150,650 L215,800 L260,940 L300,${VIEW_HEIGHT + 20}`
const RIGHT_EDGE = `M${VIEW_WIDTH - 70},${LIP_Y + 2} L${VIEW_WIDTH - 120},580 L${VIEW_WIDTH - 150},650 L${VIEW_WIDTH - 215},800 L${VIEW_WIDTH - 260},940 L${VIEW_WIDTH - 300},${VIEW_HEIGHT + 20}`

// Soft shadow cast by each side wall onto the back wall.
const LEFT_SHADOW = `M70,${LIP_Y + 2} L120,580 L150,650 L215,800 L260,940 L300,${VIEW_HEIGHT + 20} L345,${VIEW_HEIGHT + 20} L300,940 L255,800 L185,640 L140,560 Z`
const RIGHT_SHADOW = `M${VIEW_WIDTH - 70},${LIP_Y + 2} L${VIEW_WIDTH - 120},580 L${VIEW_WIDTH - 150},650 L${VIEW_WIDTH - 215},800 L${VIEW_WIDTH - 260},940 L${VIEW_WIDTH - 300},${VIEW_HEIGHT + 20} L${VIEW_WIDTH - 345},${VIEW_HEIGHT + 20} L${VIEW_WIDTH - 300},940 L${VIEW_WIDTH - 255},800 L${VIEW_WIDTH - 185},640 L${VIEW_WIDTH - 140},560 Z`

function CanyonWalls() {
  return (
    <g id="layer-canyon-walls">
      <rect x="-40" y={LIP_Y} width={VIEW_WIDTH + 80} height={VIEW_HEIGHT - LIP_Y + 40} fill="url(#wall-gradient)" />
      <g id="canyon-streaks">
        {STREAKS.map((s, i) => (
          <path key={i} d={s.d} fill={s.fill} opacity={s.opacity} />
        ))}
      </g>
      <g id="canyon-side-walls">
        <path d={LEFT_WALL} fill="url(#wall-side-left)" />
        <path d={RIGHT_WALL} fill="url(#wall-side-right)" />
        <path d={LEFT_SHADOW} fill={c.wallDeep} opacity="0.22" />
        <path d={RIGHT_SHADOW} fill={c.wallDeep} opacity="0.22" />
        <path d={LEFT_EDGE} fill="none" stroke={c.streakLight} strokeWidth="5" opacity="0.8" />
        <path d={RIGHT_EDGE} fill="none" stroke={c.streakLight} strokeWidth="5" opacity="0.5" />
      </g>
    </g>
  )
}

export default CanyonWalls

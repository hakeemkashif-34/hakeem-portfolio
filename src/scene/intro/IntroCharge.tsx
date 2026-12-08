import { palette as c } from '../palette'
import { ISLANDS, ISLAND_POINTS, MEMORY_BALL_START } from '../layout'

/** For each island, a bright line that draws itself up to the island and an orb that leads it. Hidden until the sequence runs. */
function IntroCharge() {
  return (
    <g className="intro-charge" strokeLinecap="round">
      {ISLANDS.map(({ id }) => {
        const { tip } = ISLAND_POINTS[id]
        const ends = { x1: MEMORY_BALL_START.x, y1: MEMORY_BALL_START.y, x2: tip.x, y2: tip.y }
        return (
          <g key={id}>
            <line data-charge-line={id} {...ends} stroke={c.lineGlow} strokeWidth="12" strokeOpacity="0.35" opacity="0" />
            <line data-charge-line={id} {...ends} stroke={c.lineCore} strokeWidth="3.5" opacity="0" />
            <circle data-charge-orb={id} cx={MEMORY_BALL_START.x} cy={MEMORY_BALL_START.y} r="12" fill="url(#sparkle-glow)" opacity="0" />
          </g>
        )
      })}
    </g>
  )
}

export default IntroCharge

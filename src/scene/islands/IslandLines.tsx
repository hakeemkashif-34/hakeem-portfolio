import { palette as c } from '../palette'
import { ISLANDS, ISLAND_POINTS, MEMORY_BALL_START } from '../layout'

/** A soft gold glowing line from the memory ball start to each island's bottom tip. */
function IslandLines() {
  return (
    <g id="layer-island-lines" strokeLinecap="round">
      {ISLANDS.map(({ id }) => {
        const { tip } = ISLAND_POINTS[id]
        const ends = { x1: MEMORY_BALL_START.x, y1: MEMORY_BALL_START.y, x2: tip.x, y2: tip.y }
        return (
          <g key={id} className="island-line" data-island-line-group={id}>
            <line className="island-line__glow" data-island-line={id} {...ends} stroke={c.lineGlow} strokeWidth="9" opacity="0.6" filter="url(#line-glow)" />
            <line className="island-line__core" data-island-line={id} {...ends} stroke={c.lineCore} strokeWidth="2.2" opacity="0.9" />
            <line className="island-line__highlight" data-island-line={id} {...ends} stroke={c.lineCore} strokeWidth="5" filter="url(#line-glow)" />
          </g>
        )
      })}
    </g>
  )
}

export default IslandLines

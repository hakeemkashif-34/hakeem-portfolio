import { palette as c } from '../palette'
import { ISLANDS, ISLAND_POINTS, MEMORY_BALL_START } from '../layout'

const SPARKLES_PER_LINE = 4

/** A soft gold glowing line from the memory ball start to each island's bottom tip, with hover sparkles. */
function IslandLines() {
  return (
    <g id="layer-island-lines" strokeLinecap="round">
      {ISLANDS.map(({ id }) => {
        const { tip } = ISLAND_POINTS[id]
        const ends = { x1: MEMORY_BALL_START.x, y1: MEMORY_BALL_START.y, x2: tip.x, y2: tip.y }
        return (
          <g key={id} className="island-line" data-island-line-group={id}>
            {/* Soft glow from wide, faint strokes (no blur filters, which are slow to repaint). */}
            <g className="island-line__glow">
              <line data-island-line={id} {...ends} stroke={c.lineGlow} strokeWidth="14" opacity="0.14" />
              <line data-island-line={id} {...ends} stroke={c.lineGlow} strokeWidth="7" opacity="0.3" />
            </g>
            <line className="island-line__core" data-island-line={id} {...ends} stroke={c.lineCore} strokeWidth="2.2" opacity="0.9" />
            <g className="island-line__highlight">
              <line data-island-line={id} {...ends} stroke={c.lineGlow} strokeWidth="18" opacity="0.22" />
              <line data-island-line={id} {...ends} stroke={c.lineCore} strokeWidth="8" opacity="0.5" />
            </g>
            {Array.from({ length: SPARKLES_PER_LINE }, (_, i) => (
              <circle key={i} className="line-sparkle" data-line-sparkle={id} r="7" fill="url(#sparkle-glow)" opacity="0" />
            ))}
          </g>
        )
      })}
    </g>
  )
}

export default IslandLines

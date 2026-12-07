import { palette as c } from '../palette'
import { CLEAR_ZONE, ISLAND_BAND, MEMORY_BALL_START, VIEW_WIDTH, SAFE_X } from '../layout'

/** Dev-only outlines of the island band, clear zone and memory ball start. */
function DebugOverlay() {
  return (
    <g id="layer-debug" fill="none" strokeWidth="3" strokeDasharray="12 8">
      <rect x="0" y={ISLAND_BAND.top} width={VIEW_WIDTH} height={ISLAND_BAND.bottom - ISLAND_BAND.top} stroke={c.debugBand} />
      <rect
        x={CLEAR_ZONE.left}
        y={CLEAR_ZONE.top}
        width={CLEAR_ZONE.right - CLEAR_ZONE.left}
        height={CLEAR_ZONE.bottom - CLEAR_ZONE.top}
        stroke={c.debugClear}
      />
      <line x1={SAFE_X.left} y1="0" x2={SAFE_X.left} y2="1080" stroke={c.debugBand} opacity="0.5" />
      <line x1={SAFE_X.right} y1="0" x2={SAFE_X.right} y2="1080" stroke={c.debugBand} opacity="0.5" />
      <circle cx={MEMORY_BALL_START.x} cy={MEMORY_BALL_START.y} r="14" stroke={c.debugClear} strokeDasharray="none" />
    </g>
  )
}

export default DebugOverlay

import type { CSSProperties } from 'react'
import { MEMORY_BALL_START } from '../layout'
import { viewBoxToScreen, type SceneTransform } from '../viewport'
import { BALL_SIZE, TRAIL_LENGTH, TUBE_WIDTH } from './memoryBallTiming'

const sizeVars = (transform: SceneTransform) =>
  ({ '--ball-r': `${BALL_SIZE.radius * transform.scale}px`, '--tube-w': `${TUBE_WIDTH * transform.scale}px` }) as CSSProperties

/**
 * The glass tube and the landing flash. Drawn behind the islands and in front of the lines,
 * with the platform drawn over its foot so the tube stands on it. Hidden until an island is chosen.
 */
export function MemoryTube({ transform }: { transform: SceneTransform }) {
  const platform = viewBoxToScreen(MEMORY_BALL_START, transform)
  const width = TUBE_WIDTH * transform.scale
  // The tube runs from the platform top to above the screen (room for parallax).
  const top = -60
  return (
    <div className="memory-ball-layer" data-memory-tube style={sizeVars(transform)}>
      <div className="memory-tube" style={{ left: platform.x - width / 2, top, width, height: platform.y - top + 6 * transform.scale }}>
        <div className="memory-tube__glass" />
        <div className="memory-tube__shine" />
      </div>
      <div className="memory-ball__flash" style={{ left: platform.x, top: platform.y }} />
    </div>
  )
}

/**
 * The memory ball, its sparkle trail, and the glass tube along the island's line, in front of the islands.
 * The tube's glass is drawn behind the ball and its shine in front, so the ball reads as inside it.
 * useMemoryBall moves all of it with transforms only.
 */
function MemoryBall({ transform }: { transform: SceneTransform }) {
  return (
    <div className="memory-ball-layer" data-memory-ball style={sizeVars(transform)}>
      <div className="line-tube" data-line-tube />
      {Array.from({ length: TRAIL_LENGTH }, (_, i) => (
        <div key={i} className="memory-ball__trail" data-ball-trail />
      ))}
      <div className="memory-ball">
        <div className="memory-ball__glow" />
        <div className="memory-ball__body" />
      </div>
      <div className="line-tube line-tube--front" data-line-tube-front>
        <div className="line-tube__shine" />
      </div>
    </div>
  )
}

export default MemoryBall

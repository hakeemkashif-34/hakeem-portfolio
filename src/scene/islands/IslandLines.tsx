import { ISLANDS, ISLAND_POINTS } from '../layout'
import type { SceneTransform } from '../viewport'
import { lineFromStart } from './lineGeometry'
import { TUBE_WIDTH } from '../memoryBall/memoryBallTiming'

const SPARKLES_PER_LINE = 4

/**
 * A soft gold glowing line from the memory ball start to each island's bottom tip, with hover sparkles.
 * Each line is a rotated strip with CSS gradients: following the island is a transform, never a redraw.
 * Each also holds a glass tube, flat until the memory ball widens it to travel inside (useMemoryBall).
 */
function IslandLines({ transform }: { transform: SceneTransform }) {
  const tube = TUBE_WIDTH * transform.scale
  return (
    <>
      {ISLANDS.map(({ id }) => {
        const line = lineFromStart(ISLAND_POINTS[id].tip, transform)
        return (
          <div
            key={id}
            className="island-line"
            data-island-line-group={id}
            data-length={line.length.toFixed(2)}
            style={{ left: line.x, top: line.y, width: line.length, transform: `rotate(${line.angle}rad)` }}
          >
            <div className="island-line__tube" style={{ top: -tube / 2, height: tube }} />
            <div className="island-line__glow" />
            <div className="island-line__core" />
            <div className="island-line__highlight" />
            {Array.from({ length: SPARKLES_PER_LINE }, (_, i) => (
              <div key={i} className="line-sparkle" data-line-sparkle={id} />
            ))}
            <i className="island-line__end" data-island-line-end={id} />
          </div>
        )
      })}
    </>
  )
}

export default IslandLines

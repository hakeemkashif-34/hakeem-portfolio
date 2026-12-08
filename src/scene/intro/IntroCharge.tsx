import { ISLANDS, ISLAND_POINTS } from '../layout'
import type { SceneTransform } from '../viewport'
import { lineFromStart } from '../islands/lineGeometry'

/** For each island, a bright beam that grows up to the island and an orb that leads it. Hidden until the sequence runs. */
function IntroCharge({ transform }: { transform: SceneTransform }) {
  return (
    <>
      {ISLANDS.map(({ id }) => {
        const line = lineFromStart(ISLAND_POINTS[id].tip, transform)
        return (
          <div
            key={id}
            className="charge"
            data-charge={id}
            style={{ left: line.x, top: line.y, width: line.length, transform: `rotate(${line.angle}rad)` }}
          >
            <div className="charge__beam" data-charge-line={id} />
            <div className="charge__orb" data-charge-orb={id} />
          </div>
        )
      })}
    </>
  )
}

export default IntroCharge

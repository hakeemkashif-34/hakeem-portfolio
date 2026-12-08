import type { IslandSpec } from '../layout'
import type { Box } from '../box'

const SHARES = [-0.7, -0.45, -0.2, 0.05, 0.3, 0.52, 0.75]
const SIZE = 10

/** Small sparkles that rise from the surface while the island is hovered. Hidden until then. */
function RisingParticles({ island, box, scale }: { island: IslandSpec; box: Box; scale: number }) {
  const hw = island.width / 2
  return (
    <>
      {SHARES.map((share, i) => (
        <div
          key={i}
          className="island-particle"
          data-island-particle={island.id}
          style={{
            left: (island.cx + share * hw - SIZE / 2 - box.x) * scale,
            top: (island.topY + (i % 3) * 6 - 4 - SIZE / 2 - box.y) * scale,
            width: SIZE * scale,
            height: SIZE * scale,
          }}
        />
      ))}
    </>
  )
}

export default RisingParticles

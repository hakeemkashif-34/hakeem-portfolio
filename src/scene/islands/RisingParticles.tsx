import type { IslandSpec } from '../layout'

const SHARES = [-0.7, -0.45, -0.2, 0.05, 0.3, 0.52, 0.75]

/** Small sparkles that rise from the surface while the island is hovered. Hidden until then. */
function RisingParticles({ island }: { island: IslandSpec }) {
  const hw = island.width / 2
  return (
    <g className="island-particles">
      {SHARES.map((share, i) => (
        <circle key={i} className="island-particle" data-island-particle={island.id} cx={share * hw} cy={(i % 3) * 6 - 4} r="5" fill="url(#sparkle-glow)" opacity="0" />
      ))}
    </g>
  )
}

export default RisingParticles

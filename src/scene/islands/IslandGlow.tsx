import type { IslandSpec } from '../layout'

/** Soft glow in the island's colour, shown on hover. Never catches the pointer. */
function IslandGlow({ island }: { island: IslandSpec }) {
  return (
    <ellipse
      className="island-glow"
      cx="0"
      cy={-20}
      rx={island.width * 0.75}
      ry={(island.depth + 140) * 0.62}
      fill={`url(#island-glow-${island.id})`}
    />
  )
}

export default IslandGlow

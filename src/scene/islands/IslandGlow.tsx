import type { IslandSpec } from '../layout'
import type { Box } from '../box'
import { ISLAND_COLOURS } from './islandColours'

/** Soft glow in the island's colour, shown on hover. A CSS gradient, so fading it costs no redraw. */
function IslandGlow({ island, box, scale }: { island: IslandSpec; box: Box; scale: number }) {
  const rx = island.width * 0.75
  const ry = (island.depth + 140) * 0.62
  const { main, light } = ISLAND_COLOURS[island.id]
  return (
    <div
      className="island-glow"
      style={{
        left: (island.cx - rx - box.x) * scale,
        top: (island.topY - 20 - ry - box.y) * scale,
        width: rx * 2 * scale,
        height: ry * 2 * scale,
        background: `radial-gradient(closest-side, ${main}bf, ${light}59 55%, ${light}00)`,
      }}
    />
  )
}

export default IslandGlow

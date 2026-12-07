import type { CSSProperties } from 'react'
import type { IslandSpec } from '../layout'
import { ISLAND_COLOURS } from './islandColours'

/**
 * The name pill for one island. Shares hover with its island.
 * Milestone 4: swap the span for a button and add the click handler here.
 */
function IslandLabel({ island }: { island: IslandSpec }) {
  return (
    <span
      className="island-label"
      data-island-label={island.id}
      style={{ '--island-colour': ISLAND_COLOURS[island.id].main } as CSSProperties}
    >
      {island.name}
    </span>
  )
}

export default IslandLabel

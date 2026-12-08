import type { CSSProperties } from 'react'
import type { IslandSpec } from '../layout'
import { ISLAND_COLOURS } from './islandColours'

/**
 * The name pill for one island. A real button so it can take keyboard focus.
 * Hover and focus are shared with its island. Milestone 4 adds the click.
 */
function IslandLabel({ island }: { island: IslandSpec }) {
  const colours = ISLAND_COLOURS[island.id]
  return (
    <button
      type="button"
      className="island-label"
      data-island-label={island.id}
      style={{ '--island-colour': colours.main, '--island-colour-dark': colours.dark } as CSSProperties}
    >
      {island.name}
    </button>
  )
}

export default IslandLabel

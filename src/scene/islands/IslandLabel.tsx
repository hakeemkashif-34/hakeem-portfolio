import type { CSSProperties } from 'react'
import type { IslandSpec } from '../layout'
import { ISLAND_COLOURS } from './islandColours'
import { useIslandActions } from './islandActions'

/**
 * The name pill for one island. A real button so it can take keyboard focus.
 * Hover and focus are shared with its island. Clicking opens the island's page.
 */
function IslandLabel({ island }: { island: IslandSpec }) {
  const colours = ISLAND_COLOURS[island.id]
  const actions = useIslandActions()
  return (
    <button
      type="button"
      className="island-label"
      data-island-label={island.id}
      onClick={() => actions.select(island.id)}
      onPointerEnter={() => actions.preview(island.id)}
      onFocus={() => actions.preview(island.id)}
      style={{ '--island-colour': colours.main, '--island-colour-dark': colours.dark } as CSSProperties}
    >
      {island.name}
    </button>
  )
}

export default IslandLabel

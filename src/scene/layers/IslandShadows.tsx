import { ISLANDS } from '../layout'

/** A soft shadow on the canyon wall behind and below each island. */
function IslandShadows() {
  return (
    <g id="layer-island-shadows" fill="url(#island-shadow)">
      {ISLANDS.map((island) => (
        <ellipse key={island.id} cx={island.cx + 10} cy={island.topY + island.depth + 46} rx={island.width * 0.55} ry="38" />
      ))}
    </g>
  )
}

export default IslandShadows

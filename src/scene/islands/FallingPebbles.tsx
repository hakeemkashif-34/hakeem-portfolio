import { palette as c } from '../palette'

/** A small pool of pebbles that drop from under random islands. Positions are set by useIslandMotion. */
function FallingPebbles() {
  return (
    <g id="layer-falling-pebbles">
      {[0, 1, 2].map((i) => (
        <path key={i} className="falling-pebble" d="M-3,0 L-1,-2.6 L3,-1 L1.6,2.8 Z" fill={c.pebble} stroke={c.rockDark} strokeWidth="0.6" opacity="0" />
      ))}
    </g>
  )
}

export default FallingPebbles

import { palette as c } from '../palette'

/** A small pool of pebbles that drop from under random islands. Positions are set by useIslandMotion. */
function FallingPebbles() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <svg key={i} className="falling-pebble" viewBox="-4 -4 8 8" aria-hidden="true" focusable="false">
          <path d="M-3,0 L-1,-2.6 L3,-1 L1.6,2.8 Z" fill={c.pebble} stroke={c.rockDark} strokeWidth="0.6" />
        </svg>
      ))}
    </>
  )
}

export default FallingPebbles

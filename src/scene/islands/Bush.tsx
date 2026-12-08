import { palette as c } from '../palette'

/** A low, rounded bush centred at (x, y) on the ground. */
function Bush({ x, y, size = 12 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={-size * 0.55} cy={-size * 0.4} r={size * 0.5} fill={c.leafDark} />
      <circle cx={size * 0.5} cy={-size * 0.4} r={size * 0.48} fill={c.leafDark} />
      <circle cx="0" cy={-size * 0.62} r={size * 0.62} fill={c.leaf} />
      <circle cx={-size * 0.2} cy={-size * 0.8} r={size * 0.25} fill={c.leafLight} opacity="0.8" />
    </g>
  )
}

export default Bush

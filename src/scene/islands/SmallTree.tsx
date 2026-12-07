import { palette as c } from '../palette'

type SmallTreeProps = {
  x: number
  /** Ground level the trunk stands on. */
  y: number
  size?: number
  kind?: 'round' | 'pine'
}

/** A small tree standing at (x, y). `size` is roughly its height. */
function SmallTree({ x, y, size = 30, kind = 'round' }: SmallTreeProps) {
  const trunkH = size * 0.3
  const trunkW = Math.max(3, size * 0.1)
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-trunkW / 2} y={-trunkH} width={trunkW} height={trunkH} rx="1" fill={c.trunk} />
      {kind === 'round' ? (
        <>
          <circle cx="0" cy={-size * 0.62} r={size * 0.36} fill={c.leaf} />
          <circle cx={-size * 0.1} cy={-size * 0.7} r={size * 0.2} fill={c.leafLight} opacity="0.8" />
        </>
      ) : (
        <>
          <path d={`M0,${-size} L${size * 0.3},${-size * 0.45} L${-size * 0.3},${-size * 0.45} Z`} fill={c.leafDark} />
          <path d={`M0,${-size * 0.75} L${size * 0.36},${-size * 0.22} L${-size * 0.36},${-size * 0.22} Z`} fill={c.leaf} />
          <path d={`M0,${-size} L${-size * 0.12},${-size * 0.62} L${-size * 0.3},${-size * 0.45} Z`} fill={c.leafLight} opacity="0.6" />
        </>
      )}
    </g>
  )
}

export default SmallTree

import { palette as c } from '../palette'

/** A small street lamp with a glowing head, standing at (x, y). */
function StreetLamp({ x, y, height = 30 }: { x: number; y: number; height?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-1.2} y={-height} width={2.4} height={height} fill={c.metal} />
      <rect x={-3.5} y={-1.5} width={7} height={2} rx="1" fill={c.metal} />
      <circle cx="0" cy={-height - 2} r="7" fill="url(#bulb-glow)" />
      <circle cx="0" cy={-height - 2} r="3" fill={c.bulbWarm} />
    </g>
  )
}

export default StreetLamp

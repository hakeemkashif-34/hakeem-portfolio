import { HORIZON_Y, VIEW_WIDTH } from '../layout'

/** Smooth wavy ridge line from left to right, closed down to `bottom`. */
function hillPath(baseY: number, waves: [number, number, number][], bottom: number) {
  const points: string[] = []
  for (let x = -40; x <= VIEW_WIDTH + 40; x += 20) {
    const y = waves.reduce((sum, [amp, freq, phase]) => sum + amp * Math.sin(x * freq + phase), baseY)
    points.push(`${x},${y.toFixed(1)}`)
  }
  return `M-40,${bottom} L${points.join(' L')} L${VIEW_WIDTH + 40},${bottom} Z`
}

const FAR = hillPath(
  HORIZON_Y - 40,
  [
    [16, 0.004, 0.6],
    [9, 0.011, 2.1],
    [4, 0.027, 0.3],
  ],
  HORIZON_Y + 10,
)

const NEAR = hillPath(
  HORIZON_Y - 18,
  [
    [11, 0.006, 3.4],
    [6, 0.015, 1.2],
    [3, 0.034, 4.0],
  ],
  HORIZON_Y + 10,
)

function Hills() {
  return (
    <g id="layer-hills">
      <path d={FAR} fill="url(#hill-far-gradient)" opacity="0.75" />
      <path d={NEAR} fill="url(#hill-near-gradient)" opacity="0.85" />
    </g>
  )
}

export default Hills

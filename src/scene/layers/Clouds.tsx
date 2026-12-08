import { useRef } from 'react'
import Cloud from './Cloud'
import { useCloudDrift } from '../useCloudDrift'

const CLOUDS = [
  { x: 330, y: 150, scale: 1.1 },
  { x: 110, y: 270, scale: 0.5, flip: true },
  { x: 720, y: 240, scale: 0.6 },
  { x: 1000, y: 228, scale: 0.42, flip: true },
  { x: 1400, y: 95, scale: 0.7, flip: true },
  { x: 1440, y: 280, scale: 0.45 },
  { x: 1650, y: 200, scale: 1.2 },
]

function Clouds() {
  const ref = useRef<SVGGElement>(null)
  useCloudDrift(ref)
  return (
    <g id="layer-clouds" ref={ref}>
      {CLOUDS.map((cloud, i) => (
        <Cloud key={i} {...cloud} />
      ))}
    </g>
  )
}

export default Clouds

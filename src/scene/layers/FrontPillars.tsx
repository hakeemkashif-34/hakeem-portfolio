import Pillar, { type PillarSpec } from './Pillar'

// Near pillars: wide and warm, kept to the sides so the bottom centre stays clear.
const FRONT_PILLARS: PillarSpec[] = [
  { x: 220, top: 790, width: 165 },
  { x: 470, top: 850, width: 115 },
  { x: 1480, top: 830, width: 125 },
  { x: 1715, top: 770, width: 180 },
]

function FrontPillars() {
  return (
    <g id="layer-front-pillars">
      {FRONT_PILLARS.map((p, i) => (
        <Pillar key={i} {...p} variant="front" seed={200 + i} />
      ))}
    </g>
  )
}

export default FrontPillars

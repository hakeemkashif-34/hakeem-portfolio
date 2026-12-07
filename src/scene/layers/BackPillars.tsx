import Pillar, { type PillarSpec } from './Pillar'

// Deepest pillars: small and low, mostly lost in the haze, to show how far down it goes.
const DEEP_PILLARS: PillarSpec[] = [
  { x: 650, top: 900, width: 34 },
  { x: 880, top: 935, width: 28 },
  { x: 1050, top: 915, width: 38 },
  { x: 1300, top: 890, width: 32 },
]

// Far pillars: narrower, more purple, tops well below the island band.
const BACK_PILLARS: PillarSpec[] = [
  { x: 330, top: 735, width: 70 },
  { x: 570, top: 700, width: 92 },
  { x: 740, top: 790, width: 54 },
  { x: 1215, top: 760, width: 78 },
  { x: 1395, top: 705, width: 100 },
  { x: 1610, top: 745, width: 64 },
]

function BackPillars() {
  return (
    <g id="layer-back-pillars">
      <g opacity="0.7">
        {DEEP_PILLARS.map((p, i) => (
          <Pillar key={i} {...p} variant="back" seed={300 + i} />
        ))}
      </g>
      {BACK_PILLARS.map((p, i) => (
        <Pillar key={i} {...p} variant="back" seed={100 + i} />
      ))}
    </g>
  )
}

export default BackPillars

import { VIEW_WIDTH } from '../layout'
import { seededRandom } from '../random'
import Pillar, { type PillarSpec } from './Pillar'
import { viewBoxToScreen, type SceneTransform } from '../viewport'

/** Pillars far below, smaller, hazier and darker the deeper they are. */
function buildPillars(seed: number, count: number, [minTop, maxTop]: [number, number], [minW, maxW]: [number, number]): PillarSpec[] {
  const rand = seededRandom(seed)
  return Array.from({ length: count }, (_, i) => ({
    x: 340 + ((i + rand() * 0.8) / count) * 1240,
    top: minTop + rand() * (maxTop - minTop),
    width: minW + rand() * (maxW - minW),
  }))
}

const DEEPEST = buildPillars(31, 14, [985, 1030], [10, 18])
const DEEPER = buildPillars(57, 10, [935, 985], [18, 30])

const MIST = [
  { y: 860, rx: 560, x: 520 },
  { y: 930, rx: 640, x: 1400 },
  { y: 1010, rx: 700, x: 900 },
]

/** Falling dust specks: start positions only, motion is added by useAmbientMotion. */
const DUST = (() => {
  const rand = seededRandom(88)
  return Array.from({ length: 14 }, () => ({ x: 300 + rand() * (VIEW_WIDTH - 600), y: 540 + rand() * 80, r: 0.8 + rand() * 1.2 }))
})()

/** The deepest part of the canyon: far pillars and a still mist. Drawn behind the back pillars. */
export function CanyonDepths() {
  return (
    <g id="layer-canyon-depths">
      <g opacity="0.28">
        {DEEPEST.map((p, i) => (
          <Pillar key={i} {...p} variant="back" seed={500 + i} />
        ))}
      </g>
      <g className="canyon-mist" fill="url(#mist-gradient)">
        {MIST.map((m) => (
          <ellipse key={m.y} cx={m.x} cy={m.y} rx={m.rx} ry="46" />
        ))}
      </g>
      <g opacity="0.45">
        {DEEPER.map((p, i) => (
          <Pillar key={i} {...p} variant="back" seed={600 + i} />
        ))}
      </g>
    </g>
  )
}

/** Tiny dust specks that drift down into the canyon. Each is its own tiny layer, moved by useAmbientMotion. */
export function CanyonDust({ transform }: { transform: SceneTransform }) {
  return (
    <>
      {DUST.map((d, i) => {
        const p = viewBoxToScreen(d, transform)
        const size = Math.max(1.5, d.r * 2 * transform.scale)
        return <div key={i} className="dust-speck" style={{ left: p.x - size / 2, top: p.y - size / 2, width: size, height: size }} />
      })}
    </>
  )
}

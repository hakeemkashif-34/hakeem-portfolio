import { palette as c } from '../palette'
import type { SceneTransform } from '../viewport'

/** [viewBox y, opacity] stops: faint at the top so the shelves still show, near-black in the canyon. */
const STOPS: [number, number][] = [
  [-80, 0.6],
  [391, 0.68],
  [602, 0.85],
  [1160, 0.95],
]

/** Dark wash over everything behind the islands during the opening sequence. Fades out when day comes. */
function NightVeil({ transform: t }: { transform: SceneTransform }) {
  const hex = (a: number) => Math.round(a * 255).toString(16).padStart(2, '0')
  const stops = STOPS.map(([y, a]) => `${c.nightVeil}${hex(a)} ${(t.offsetY + y * t.scale).toFixed(0)}px`).join(', ')
  return <div className="night-layer night-layer--veil" style={{ background: `linear-gradient(${stops})` }} />
}

export default NightVeil

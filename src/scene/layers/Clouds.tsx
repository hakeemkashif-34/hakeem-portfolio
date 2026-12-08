import Cloud from './Cloud'
import Sprite from '../Sprite'
import type { SceneTransform } from '../viewport'

// 3 small clouds in open sky, kept at least 40px (plus their drift) clear of the title, prompt, labels and
// "Get in touch" at 1440 x 900: 2 at the top left, 1 below "Get in touch" on the right.
const CLOUDS = [
  { x: 260, y: 115, scale: 0.82 },
  { x: 1609, y: 227, scale: 0.62, flip: true },
  { x: 402, y: 206, scale: 0.42 },
]

/** Each cloud is its own small layer, so drifting (useAmbientMotion) never redraws the sky. */
function Clouds({ transform }: { transform: SceneTransform }) {
  return (
    <>
      {CLOUDS.map((cloud, i) => (
        <Sprite
          key={i}
          className="cloud-sprite"
          box={{ x: cloud.x - 156 * cloud.scale, y: cloud.y - 118 * cloud.scale, w: 312 * cloud.scale, h: 134 * cloud.scale }}
          scene={transform}
        >
          <Cloud {...cloud} />
        </Sprite>
      ))}
    </>
  )
}

export default Clouds

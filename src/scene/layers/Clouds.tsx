import Cloud from './Cloud'
import Sprite from '../Sprite'
import type { SceneTransform } from '../viewport'

const CLOUDS = [
  { x: 330, y: 150, scale: 1.1 },
  { x: 110, y: 270, scale: 0.5, flip: true },
  // Kept clear of the prompt under the title.
  { x: 560, y: 262, scale: 0.55 },
  { x: 1090, y: 250, scale: 0.42, flip: true },
  { x: 1400, y: 95, scale: 0.7, flip: true },
  { x: 1440, y: 280, scale: 0.45 },
  { x: 1650, y: 200, scale: 1.2 },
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

import { palette as c } from '../palette'
import { HORIZON_Y } from '../layout'
import type { SceneTransform } from '../viewport'

/** Deep night-blue sky for the opening sequence. A CSS gradient that fades out when day comes. */
function NightSky({ transform: t }: { transform: SceneTransform }) {
  const horizon = t.offsetY + HORIZON_Y * t.scale
  return (
    <div
      className="night-layer"
      style={{ background: `linear-gradient(${c.nightSkyTop} ${t.offsetY.toFixed(0)}px, ${c.nightSkyHorizon} ${horizon.toFixed(0)}px)` }}
    />
  )
}

export default NightSky

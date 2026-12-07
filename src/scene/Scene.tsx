import SceneDefs from './SceneDefs'
import { VIEW_HEIGHT, VIEW_WIDTH } from './layout'
import Sky from './layers/Sky'
import Clouds from './layers/Clouds'
import Hills from './layers/Hills'
import Plateau from './layers/Plateau'
import CanyonWalls from './layers/CanyonWalls'
import BackPillars from './layers/BackPillars'
import Haze from './layers/Haze'
import FrontPillars from './layers/FrontPillars'
import DebugOverlay from './layers/DebugOverlay'

// ?debug only works in local development. On the live site it does nothing.
const showDebug = import.meta.env.DEV && new URLSearchParams(window.location.search).has('debug')

/** The full background scene: one SVG, layers stacked back to front. */
function Scene() {
  return (
    <svg
      className="scene"
      viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <SceneDefs />
      <Sky />
      <Clouds />
      <Hills />
      <Plateau />
      <CanyonWalls />
      <BackPillars />
      <Haze />
      <FrontPillars />
      {showDebug && <DebugOverlay />}
    </svg>
  )
}

export default Scene

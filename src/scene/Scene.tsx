import { useRef } from 'react'
import SceneDefs from './SceneDefs'
import { VIEW_HEIGHT, VIEW_WIDTH } from './layout'
import { useSceneTransform } from './useSceneTransform'
import Sky from './layers/Sky'
import Clouds from './layers/Clouds'
import Hills from './layers/Hills'
import Plateau from './layers/Plateau'
import CanyonWalls from './layers/CanyonWalls'
import BackPillars from './layers/BackPillars'
import Haze from './layers/Haze'
import FrontPillars from './layers/FrontPillars'
import DebugOverlay from './layers/DebugOverlay'
import IslandLines from './islands/IslandLines'
import StartPlatform from './islands/StartPlatform'
import Islands from './islands/Islands'
import IslandLabels from './islands/IslandLabels'
import { useIslandMotion } from './islands/useIslandMotion'

// ?debug only works in local development. On the live site it does nothing.
const showDebug = import.meta.env.DEV && new URLSearchParams(window.location.search).has('debug')

/** The full scene: one SVG with layers stacked back to front, plus the HTML island labels on top. */
function Scene() {
  const rootRef = useRef<HTMLDivElement>(null)
  const transform = useSceneTransform(rootRef)
  useIslandMotion(rootRef, transform.scale)

  return (
    <div className="scene-root" ref={rootRef}>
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
        <IslandLines />
        <StartPlatform />
        <Islands />
        {showDebug && <DebugOverlay />}
      </svg>
      <IslandLabels transform={transform} />
    </div>
  )
}

export default Scene

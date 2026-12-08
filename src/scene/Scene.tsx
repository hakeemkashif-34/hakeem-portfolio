import { useRef } from 'react'
import SceneDefs from './SceneDefs'
import SceneLayer from './SceneLayer'
import { useSceneTransform } from './useSceneTransform'
import { useParallax } from './useParallax'
import { useAmbientMotion } from './useAmbientMotion'
import Sky from './layers/Sky'
import Clouds from './layers/Clouds'
import MemoryShelves from './layers/MemoryShelves'
import Plateau from './layers/Plateau'
import CanyonWalls from './layers/CanyonWalls'
import IslandShadows from './layers/IslandShadows'
import { CanyonDepths, CanyonDust } from './layers/CanyonDepths'
import BackPillars from './layers/BackPillars'
import Haze from './layers/Haze'
import FrontPillars from './layers/FrontPillars'
import DebugOverlay from './layers/DebugOverlay'
import IslandLines from './islands/IslandLines'
import StartPlatform from './islands/StartPlatform'
import FallingPebbles from './islands/FallingPebbles'
import Islands from './islands/Islands'
import IslandLabels from './islands/IslandLabels'
import { useIslandMotion } from './islands/useIslandMotion'
import IntroText from '../components/IntroText'

// ?debug only works in local development. On the live site it does nothing.
const showDebug = import.meta.env.DEV && new URLSearchParams(window.location.search).has('debug')

/**
 * The full scene: stacked SVG layers (back to front), plus HTML labels and intro text on top.
 * Each layer is its own SVG so parallax is a cheap CSS shift and animation in one layer
 * doesn't repaint the others. Gradients and patterns are defined once, in the first layer.
 */
function Scene() {
  const rootRef = useRef<HTMLDivElement>(null)
  const transform = useSceneTransform(rootRef)
  useIslandMotion(rootRef, transform.scale)
  useParallax(rootRef, transform.scale)
  useAmbientMotion(rootRef)

  return (
    <div className="scene-root" ref={rootRef}>
      <SceneLayer depth="sky">
        <SceneDefs />
        <Sky />
      </SceneLayer>
      <SceneLayer depth="shelves">
        <MemoryShelves />
      </SceneLayer>
      <SceneLayer depth="sky">
        <Clouds />
      </SceneLayer>
      <SceneLayer depth="canyon">
        <Plateau />
        <CanyonWalls />
        <IslandShadows />
        <CanyonDepths />
        <BackPillars />
        <Haze />
        <CanyonDust />
      </SceneLayer>
      <SceneLayer depth="front">
        <FrontPillars />
      </SceneLayer>
      <SceneLayer depth="islands" interactive>
        <IslandLines />
        <StartPlatform />
        <FallingPebbles />
        <Islands />
        {showDebug && <DebugOverlay />}
      </SceneLayer>
      <IslandLabels transform={transform} />
      <IntroText transform={transform} />
    </div>
  )
}

export default Scene

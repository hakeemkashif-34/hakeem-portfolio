import { useCallback, useLayoutEffect, useRef, useState } from 'react'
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
import NightSky from './intro/NightSky'
import NightVeil from './intro/NightVeil'
import IntroCharge from './intro/IntroCharge'
import { createIntroGate } from './intro/introGate'
import { shouldPlayIntro } from './intro/introSession'
import { useIntroSequence } from './intro/useIntroSequence'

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
  // The opening sequence plays once per browser session, and never with reduced motion.
  const [playIntro] = useState(shouldPlayIntro)
  const [gate] = useState(() => createIntroGate(playIntro))
  const [intro, setIntro] = useState({ done: !playIntro, skipped: false })
  const onIntroDone = useCallback((skipped: boolean) => setIntro({ done: true, skipped }), [])

  // Night is a class set outside React, so re-renders never bring it back.
  useLayoutEffect(() => {
    if (playIntro) rootRef.current?.classList.add('is-night')
  }, [playIntro])

  useIslandMotion(rootRef, transform.scale, gate)
  useParallax(rootRef, transform.scale, gate)
  useAmbientMotion(rootRef)
  useIntroSequence(rootRef, gate, playIntro, onIntroDone)

  return (
    <div className="scene-root" ref={rootRef}>
      <SceneLayer depth="sky">
        <SceneDefs />
        <Sky />
        {playIntro && <NightSky />}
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
        {playIntro && <NightVeil />}
      </SceneLayer>
      <SceneLayer depth="islands" interactive>
        <IslandLines />
        {playIntro && <IntroCharge />}
        <StartPlatform />
        <FallingPebbles />
        <Islands />
        {showDebug && <DebugOverlay />}
      </SceneLayer>
      <IslandLabels transform={transform} />
      <IntroText transform={transform} introDone={intro.done} skipped={intro.skipped} />
    </div>
  )
}

export default Scene

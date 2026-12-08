import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import SceneDefs from './SceneDefs'
import SceneLayer from './SceneLayer'
import ParallaxGroup from './ParallaxGroup'
import ShelfLights from './layers/ShelfLights'
import { usePauseWhenHidden } from './usePauseWhenHidden'
import { palette as c } from './palette'
import { HORIZON_Y } from './layout'
import type { SceneTransform } from './viewport'
import { useSceneTransform } from './useSceneTransform'
import { useParallax } from './useParallax'
import { useAmbientMotion } from './useAmbientMotion'
import { useIslandIdle } from './islands/useIslandIdle'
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
import MemoryBall, { MemoryTube } from './memoryBall/MemoryBall'
import { useMemoryBall } from './memoryBall/useMemoryBall'
import type { IslandId } from './layout'
import { IslandActionsContext, type IslandActions } from './islands/islandActions'

// ?debug only works in local development. On the live site it does nothing.
const showDebug = import.meta.env.DEV && new URLSearchParams(window.location.search).has('debug')

/** The sky is a CSS gradient on the scene itself: no layer of its own. Same stops as the old SVG sky. */
function skyStyle(t: SceneTransform): CSSProperties {
  const at = (y: number) => `${(t.offsetY + y * t.scale).toFixed(0)}px`
  return {
    background: `linear-gradient(${c.skyTop} ${at(0)}, ${c.skyMid} ${at(HORIZON_Y * 0.6)}, ${c.skyHorizon} ${at(HORIZON_Y)})`,
    '--s': t.scale,
  } as CSSProperties
}

/**
 * The full scene, back to front, in parallax groups.
 * Still art is drawn once into a few full-screen SVGs that never change.
 * Everything that moves or fades is its own small layer (a sprite or a CSS shape) and only its
 * transform or opacity changes, so the browser moves layers instead of redrawing the screen.
 * Gradients and patterns are defined once, in the first SVG.
 */
type SceneProps = {
  /** Called when the visitor clicks an island or its label. */
  onSelectIsland: (id: IslandId) => void
  /** Called when the visitor points at or focuses an island, so its page can start loading. */
  onPreviewIsland: (id: IslandId) => void
  /** Called once the opening sequence has finished (or right away if it doesn't play). */
  onIntroDone?: () => void
}

function Scene({ onSelectIsland, onPreviewIsland, onIntroDone: notifyIntroDone }: SceneProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const transform = useSceneTransform(rootRef)
  // The opening sequence plays once per browser session, and never with reduced motion.
  const [playIntro] = useState(shouldPlayIntro)
  const [gate] = useState(() => createIntroGate(playIntro))
  const [intro, setIntro] = useState({ done: !playIntro, skipped: false })
  const onIntroDone = useCallback((skipped: boolean) => setIntro({ done: true, skipped }), [])
  useEffect(() => {
    if (intro.done) notifyIntroDone?.()
  }, [intro.done, notifyIntroDone])

  // Islands only open once the opening sequence is over (a click during it skips to the end).
  const actions = useMemo<IslandActions>(
    () => ({
      select: (id) => {
        if (gate.isReady()) onSelectIsland(id)
      },
      preview: onPreviewIsland,
    }),
    [gate, onSelectIsland, onPreviewIsland],
  )
  const night = playIntro && !intro.done

  // Night is a class set outside React, so re-renders never bring it back.
  useLayoutEffect(() => {
    if (playIntro) rootRef.current?.classList.add('is-night')
  }, [playIntro])

  useIslandMotion(rootRef, transform, gate)
  useParallax(rootRef, transform.scale, gate)
  useAmbientMotion(rootRef, transform)
  useIslandIdle(rootRef, transform, gate)
  useIntroSequence(rootRef, gate, playIntro, onIntroDone)
  usePauseWhenHidden(rootRef)
  useMemoryBall(rootRef, transform)

  return (
    <IslandActionsContext value={actions}>
      <div className="scene-root" ref={rootRef} style={skyStyle(transform)}>
        {night && <NightSky transform={transform} />}
        <ParallaxGroup depth="shelves">
          <SceneLayer>
            <SceneDefs />
            <MemoryShelves />
          </SceneLayer>
          <ShelfLights transform={transform} />
        </ParallaxGroup>
        <ParallaxGroup depth="sky">
          <Clouds transform={transform} />
        </ParallaxGroup>
        <ParallaxGroup depth="canyon">
          <SceneLayer>
            <Plateau />
            <CanyonWalls />
            <IslandShadows />
            <CanyonDepths />
            <BackPillars />
            <Haze />
          </SceneLayer>
          <CanyonDust transform={transform} />
        </ParallaxGroup>
        <ParallaxGroup depth="front">
          <SceneLayer>
            <FrontPillars />
          </SceneLayer>
          {night && <NightVeil transform={transform} />}
        </ParallaxGroup>
        <ParallaxGroup depth="islands">
          <IslandLines transform={transform} />
          {night && <IntroCharge transform={transform} />}
          <MemoryTube transform={transform} />
          <StartPlatform transform={transform} />
          <FallingPebbles />
          <Islands transform={transform} />
          <MemoryBall transform={transform} />
          {showDebug && (
            <SceneLayer>
              <DebugOverlay />
            </SceneLayer>
          )}
        </ParallaxGroup>
        <IslandLabels transform={transform} />
        {/* The title only types out during the opening sequence. Coming back home, it is already there. */}
        <IntroText transform={transform} introDone={intro.done} skipped={intro.skipped || !playIntro} />
      </div>
    </IslandActionsContext>
  )
}

export default Scene

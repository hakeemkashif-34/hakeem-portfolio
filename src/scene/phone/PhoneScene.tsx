import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { ISLANDS, type IslandId } from '../layout'
import type { SceneTransform } from '../viewport'
import { useIslandIdle } from '../islands/useIslandIdle'
import { IslandActionsContext, type IslandActions } from '../islands/islandActions'
import { createIntroGate } from '../intro/introGate'
import { shouldPlayIntro } from '../intro/introSession'
import { useIntroSequence } from '../intro/useIntroSequence'
import IntroText from '../../components/IntroText'
import PhoneBackdrop from './PhoneBackdrop'
import PhoneIsland from './PhoneIsland'
import { usePhoneMemoryBall } from './usePhoneMemoryBall'
import { useWakeInView } from './useWakeInView'
import { PHONE, phoneFullScale, phoneIslandScale } from './phoneLayout'
import PhoneScrollHint from './PhoneScrollHint'
import './phoneScene.css'

type PhoneSceneProps = {
  /** Called when the visitor taps an island or its label. */
  onSelectIsland: (id: IslandId) => void
  /** Called when the visitor focuses a label, so its page can start loading. */
  onPreviewIsland: (id: IslandId) => void
  /** Called once the opening sequence has finished (or right away if it doesn't play). */
  onIntroDone?: () => void
}

/** The screen width, kept up to date as the window resizes. */
function useScreenWidth() {
  const [width, setWidth] = useState(() => window.innerWidth)
  useEffect(() => {
    const update = () => setWidth(document.documentElement.clientWidth)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  return width
}

/**
 * The home scene on phones: the title and prompt at the top, then the 5 islands stacked top to bottom,
 * each with its label above it, over the sky and canyon. The page scrolls.
 * The opening sequence is the desktop one, twice as fast. Each island plays its animation once as it scrolls into view.
 */
function PhoneScene({ onSelectIsland, onPreviewIsland, onIntroDone: notifyIntroDone }: PhoneSceneProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const screenWidth = useScreenWidth()
  const s = phoneIslandScale(screenWidth)
  const transform = useMemo<SceneTransform>(() => ({ scale: s, offsetX: 0, offsetY: 0 }), [s])

  const [playIntro] = useState(shouldPlayIntro)
  const [gate] = useState(() => createIntroGate(playIntro))
  // Separate from the intro: an island's animation waits until it scrolls into view.
  const [inViewGate] = useState(() => createIntroGate(true))
  const [intro, setIntro] = useState({ done: !playIntro, skipped: false })
  const onIntroDone = useCallback((skipped: boolean) => setIntro({ done: true, skipped }), [])
  useEffect(() => {
    if (intro.done) notifyIntroDone?.()
  }, [intro.done, notifyIntroDone])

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

  useLayoutEffect(() => {
    if (playIntro) rootRef.current?.classList.add('is-night')
  }, [playIntro])

  useIntroSequence(rootRef, gate, playIntro, onIntroDone, PHONE.introSpeed)
  useIslandIdle(rootRef, transform, inViewGate)
  useWakeInView(rootRef, inViewGate, intro.done)
  usePhoneMemoryBall(rootRef)

  return (
    <IslandActionsContext value={actions}>
      <div className="phone-scene" ref={rootRef}>
        <PhoneBackdrop night={night} />
        <header className="phone-scene__top">
          <IntroText introDone={intro.done} skipped={intro.skipped || !playIntro} speed={PHONE.introSpeed} />
        </header>
        {/* Labels keep the size they had before the islands were made smaller. */}
        <ol className="phone-islands" style={{ '--scene-scale': phoneFullScale(screenWidth) } as CSSProperties}>
          {ISLANDS.map((island, i) => (
            <PhoneIsland key={island.id} island={island} s={s} index={i} />
          ))}
        </ol>
        <PhoneScrollHint root={rootRef} shown={intro.done} />
      </div>
    </IslandActionsContext>
  )
}

export default PhoneScene

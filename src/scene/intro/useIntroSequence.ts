import { useEffect, useRef, type RefObject } from 'react'
import gsap from 'gsap'
import { ISLANDS, ISLAND_POINTS, MEMORY_BALL_START, type IslandId } from '../layout'
import type { IntroGate } from './introGate'
import { INTRO_TIMING as T } from './introTiming'
import { markIntroPlayed } from './introSession'

const SKIP_EVENTS = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const

/**
 * The opening light-up sequence. The scene starts at night (the `is-night` class on the root),
 * a light travels up each line in turn and wakes its island, then night fades to day.
 * Any click, key, scroll or touch skips to the end. Calls `onDone(skipped)` once.
 */
export function useIntroSequence(
  root: RefObject<HTMLElement | null>,
  gate: IntroGate,
  playing: boolean,
  onDone: (skipped: boolean) => void,
) {
  const onDoneRef = useRef(onDone)
  useEffect(() => {
    onDoneRef.current = onDone
  }, [onDone])

  useEffect(() => {
    const host = root.current
    if (!host || !playing) return
    const el: HTMLElement = host
    markIntroPlayed()

    const q = <E extends Element>(selector: string) => el.querySelector<E>(selector)
    let finished = false

    const wakeIsland = (id: IslandId, flash: boolean) => {
      for (const node of [
        q(`[data-island-group="${id}"]`),
        q(`[data-island-line-group="${id}"]`),
        q(`[data-island-anchor="${id}"]`),
      ]) {
        node?.classList.add('is-awake')
      }
      const glow = q<SVGElement>(`[data-island-group="${id}"] .island-glow`)
      if (flash && glow) {
        gsap.fromTo(glow, { opacity: 0 }, { keyframes: { opacity: [0, 1, 0] }, duration: T.wake * 1.6, clearProps: 'opacity' })
      }
      gate.wake(id)
    }

    const toDay = () => el.classList.remove('is-night')

    const finish = (skipped: boolean) => {
      if (finished) return
      finished = true
      gate.setReady()
      SKIP_EVENTS.forEach((type) => window.removeEventListener(type, skip, true))
      onDoneRef.current(skipped)
    }

    // --- The timeline --------------------------------------------------------
    const tl = gsap.timeline()
    ISLANDS.forEach(({ id }, i) => {
      const start = T.hold + i * T.stagger
      const tip = ISLAND_POINTS[id].tip
      const line = q<SVGLineElement>(`[data-charge-line="${id}"]`)
      const orb = q<SVGCircleElement>(`[data-charge-orb="${id}"]`)
      if (line) {
        const length = Math.hypot(tip.x - MEMORY_BALL_START.x, tip.y - MEMORY_BALL_START.y)
        tl.set(line, { attr: { 'stroke-dasharray': length, 'stroke-dashoffset': length }, opacity: 1 }, start)
        tl.to(line, { attr: { 'stroke-dashoffset': 0 }, duration: T.trip, ease: 'power1.in' }, start)
        tl.to(line, { opacity: 0, duration: 0.6 }, start + T.trip + 0.1)
      }
      if (orb) {
        tl.fromTo(
          orb,
          { attr: { cx: MEMORY_BALL_START.x, cy: MEMORY_BALL_START.y, r: 12 }, opacity: 1 },
          { attr: { cx: tip.x, cy: tip.y }, duration: T.trip, ease: 'power1.in' },
          start,
        )
        tl.to(orb, { attr: { r: 30 }, opacity: 0, duration: 0.4 }, start + T.trip)
      }
      tl.call(() => wakeIsland(id, true), [], start + T.trip)
    })
    const lastWake = T.hold + (ISLANDS.length - 1) * T.stagger + T.trip
    const dayStart = lastWake + T.wake * 0.5 + T.dayDelay
    tl.call(toDay, [], dayStart)
    tl.call(() => finish(false), [], dayStart + T.dayFade)

    // --- Skip ------------------------------------------------------------------
    function skip() {
      if (finished) return
      tl.kill()
      // Jump straight to the end with no transitions, then turn them back on.
      el.classList.add('intro-skip')
      el.querySelectorAll<SVGElement>('[data-charge-line], [data-charge-orb]').forEach((n) => gsap.set(n, { opacity: 0 }))
      ISLANDS.forEach(({ id }) => wakeIsland(id, false))
      toDay()
      finish(true)
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('intro-skip')))
    }
    SKIP_EVENTS.forEach((type) => window.addEventListener(type, skip, { capture: true, passive: true }))

    return () => {
      tl.kill()
      SKIP_EVENTS.forEach((type) => window.removeEventListener(type, skip, true))
    }
  }, [root, gate, playing])
}

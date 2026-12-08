import { useEffect, useRef, type RefObject } from 'react'
import gsap from 'gsap'
import { ISLANDS, OBJECT_SCALE, type IslandId } from '../layout'
import type { SceneTransform } from '../viewport'
import type { IntroGate } from '../intro/introGate'
import { ISLAND_HOVER, type IslandHover } from './useIslandMotion'
import { ARM, PICKUP_BLOCK, PLACED_BLOCK, armTurns, wristFor } from './robotArm'
import { CODE_PERIOD } from './workParts'

const MOTION_OK = '(prefers-reduced-motion: no-preference)'
/** Gap between islands when they all play together on a visit without the intro, in seconds. */
const LOAD_STAGGER = 0.15
/** How long a piece takes to settle back to rest when the hover ends, in seconds. */
const SETTLE = 0.3

type Find = (name: string) => HTMLElement[]

/** One island's animation: what it plays, a short version for when the island wakes, and how it settles back. */
type IslandAnimation = {
  build: () => gsap.core.Timeline
  /** About 1 second. Defaults to `build`. */
  intro?: () => gsap.core.Timeline
  /** Pause between rounds while hovered. */
  gap: number
  settle: () => void
}

/**
 * Each island's small animation (the pieces in idle/). It plays once, about 1 second, when the island wakes
 * (as the intro's light reaches it, or on load without the intro), then only while that island or its label
 * is hovered or focused. When the hover ends it settles back to rest. Nothing loops on its own.
 * Only transform and opacity change, each on its own small layer. Nothing runs with reduced motion.
 */
export function useIslandIdle(root: RefObject<HTMLElement | null>, transform: SceneTransform, gate: IntroGate) {
  // Survives resizes, so the on-load round doesn't replay when the effect runs again.
  const woken = useRef(new Set<IslandId>())

  useEffect(() => {
    const el = root.current
    if (!el) return
    // Screen pixels per unit of the art's objects (drawn OBJECT_SCALE larger, see IslandBase).
    const s = transform.scale * OBJECT_SCALE
    const host: HTMLElement = el

    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      const animations = new Map<IslandId, IslandAnimation>()
      for (const { id } of ISLANDS) {
        const wrap = host.querySelector(`[data-island-idle="${id}"]`)
        const find: Find = (name) => (wrap ? Array.from(wrap.querySelectorAll<HTMLElement>(`[data-idle="${name}"]`)) : [])
        const animation = ANIMATIONS[id](find, s)
        if (animation) animations.set(id, animation)
      }

      const playing = new Map<IslandId, gsap.core.Timeline>()
      const stop = (id: IslandId) => {
        playing.get(id)?.kill()
        playing.delete(id)
      }
      const play = (id: IslandId, mode: 'intro' | 'hover', delay = 0) => {
        const a = animations.get(id)
        if (!a) return
        stop(id)
        const tl = mode === 'intro' ? (a.intro ?? a.build)() : a.build().repeat(-1).repeatDelay(a.gap)
        tl.delay(delay)
        // An island counts as woken once its round has played to the end (a resize can cut one short).
        if (mode === 'intro')
          tl.eventCallback('onComplete', () => {
            woken.current.add(id)
            stop(id)
          })
        playing.set(id, tl)
      }
      const settle = (id: IslandId) => {
        stop(id)
        animations.get(id)?.settle()
      }

      // Once each, as the island wakes.
      const wake = (id: IslandId, delay = 0) => {
        if (woken.current.has(id) || playing.has(id)) return
        play(id, 'intro', delay)
      }
      ISLANDS.filter(({ id }) => gate.isAwake(id)).forEach(({ id }, i) => wake(id, 0.4 + i * LOAD_STAGGER))
      const stopWake = gate.onWake((id) => wake(id))

      // Then only the hovered island.
      const onHover = (e: Event) => {
        const { id, on } = (e as CustomEvent<IslandHover>).detail
        if (on) play(id, 'hover')
        else settle(id)
      }
      host.addEventListener(ISLAND_HOVER, onHover)

      return () => {
        stopWake()
        host.removeEventListener(ISLAND_HOVER, onHover)
        playing.forEach((tl) => tl.kill())
      }
    })

    return () => mm.revert()
  }, [root, transform, gate])
}

/** Seconds between one window change and the next: a calm on and off. */
const WINDOW_STEP = 1
/** How long a window takes to switch, in seconds. */
const WINDOW_FADE = 0.4
/** Seconds for the code to scroll up one full copy. */
const CODE_SCROLL = 6

/**
 * Work Experience: tower windows switch on and off, about 1 change a second, and the code on both monitors
 * scrolls slowly upward. One round is 6 s and ends where it started, so the hover loop has no jump.
 */
function workAnimation(find: Find, s: number): IslandAnimation | null {
  const windows = find('window')
  const code = find('code')
  if (!windows.length) return null
  const period = CODE_PERIOD * s
  const turn = (tl: gsap.core.Timeline, win: HTMLElement, on: boolean, at: number) =>
    tl.to(win, { opacity: on ? 1 : 0, duration: WINDOW_FADE, ease: 'sine.inOut' }, at)
  return {
    gap: 0,
    build: () => {
      // 3 windows, each on then off: on A, on B, off A, on C, off B, off C (6 changes, 1 a second).
      const [a, b, c] = gsap.utils.shuffle([...windows]).slice(0, 3)
      const tl = gsap.timeline()
      ;[[a, true], [b, true], [a, false], [c, true], [b, false], [c, false]].forEach(([win, on], k) => {
        if (win) turn(tl, win as HTMLElement, on as boolean, k * WINDOW_STEP)
      })
      if (code.length) tl.fromTo(code, { y: 0 }, { y: -period, duration: CODE_SCROLL, ease: 'none' }, 0)
      return tl.duration() < CODE_SCROLL ? tl.set({}, {}, CODE_SCROLL) : tl
    },
    // On waking: one window on, then off a second later.
    intro: () => {
      const win = windows[Math.floor(windows.length / 2)]
      const tl = gsap.timeline()
      turn(tl, win, true, 0)
      return turn(tl, win, false, WINDOW_STEP)
    },
    settle: () => {
      gsap.to(windows, { opacity: 0, duration: WINDOW_FADE, overwrite: true })
      // Finish scrolling to the nearest copy (it looks the same as the start), then reset.
      code.forEach((strip) => {
        const y = Number(gsap.getProperty(strip, 'y'))
        gsap.to(strip, { y: y < -period / 2 ? -period : 0, duration: SETTLE, ease: 'power1.out', overwrite: true, onComplete: () => gsap.set(strip, { y: 0 }) })
      })
    },
  }
}

/** Projects: the arm picks up a block and places it on the stack. On waking it only reaches down and back. */
function projectsAnimation(find: Find): IslandAnimation | null {
  const [upper] = find('arm-upper')
  const [fore] = find('arm-fore')
  const [grip] = find('arm-grip')
  const [carried] = find('arm-carried')
  const [pickup] = find('arm-pickup')
  const [placed] = find('arm-placed')
  if (!upper || !fore || !grip || !carried || !pickup || !placed) return null

  // The pose the arm is drawn in.
  const rest = { ...ARM.wrist }
  const wrist = { ...rest }
  const draw = () => {
    const t = armTurns(wrist)
    upper.style.transform = `rotate(${t.upper.toFixed(4)}rad)`
    fore.style.transform = `rotate(${t.fore.toFixed(4)}rad)`
    grip.style.transform = `rotate(${t.grip.toFixed(4)}rad)`
  }
  const move = (to: { x: number; y: number }, duration: number, ease = 'power2.inOut') => ({ ...to, duration, ease, onUpdate: draw })
  const reset = () => {
    gsap.set(carried, { opacity: 0 })
    gsap.set(pickup, { opacity: 1, scale: 1 })
    gsap.set(placed, { opacity: 0, scale: 1 })
  }

  return {
    gap: 0.6,
    // About 5 s: reach down, grip, lift, swing over the stack, place, return; the stack clears and a fresh block pops in.
    build: () =>
      gsap
        .timeline({ onStart: reset })
        .to(wrist, move(wristFor(PICKUP_BLOCK, 18), 0.9))
        .to(wrist, move(wristFor(PICKUP_BLOCK), 0.35, 'power1.out'))
        .set(pickup, { opacity: 0 }, '+=0.12')
        .set(carried, { opacity: 1 }, '<')
        .to(wrist, move(wristFor(PICKUP_BLOCK, 22), 0.35))
        .to(wrist, move(wristFor(PLACED_BLOCK, 10), 0.9))
        .to(wrist, move(wristFor(PLACED_BLOCK), 0.35, 'power1.out'))
        .set(carried, { opacity: 0 }, '+=0.12')
        .set(placed, { opacity: 1 }, '<')
        .to(wrist, move(rest, 0.5))
        .to(placed, { opacity: 0, scale: 0.6, duration: 0.3, ease: 'power1.in' }, '+=0.4')
        .fromTo(pickup, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2)' }, '<0.1'),
    intro: () =>
      gsap
        .timeline({ onStart: reset })
        .to(wrist, move(wristFor(PICKUP_BLOCK, 12), 0.55))
        .to(wrist, move(rest, 0.5)),
    settle: () => {
      reset()
      gsap.to(wrist, move(rest, SETTLE))
    },
  }
}

/** About Me: one shot that drops through the hoop, bounces, and rolls back to its spot. */
function aboutAnimation(find: Find, s: number): IslandAnimation | null {
  const [ball] = find('basketball')
  const [net] = find('net')
  if (!ball || !net) return null
  // Offsets from the ball's resting spot on the grass, in island units.
  const at = (x: number, y: number) => ({ x: x * s, y: y * s })
  const shot = () =>
    gsap
      .timeline()
      .to(ball, {
        keyframes: [
          { ...at(5, -108), rotation: 200, duration: 0.45, ease: 'power2.out' },
          { ...at(8, -86), rotation: 250, duration: 0.15, ease: 'power2.in' },
          { ...at(8, -62), rotation: 290, duration: 0.12, ease: 'none' },
          { ...at(9, -6), rotation: 370, duration: 0.3, ease: 'power2.in' },
          { ...at(10, -14), rotation: 400, duration: 0.12, ease: 'power2.out' },
          { ...at(11, -6), rotation: 430, duration: 0.12, ease: 'power2.in' },
          { ...at(0, 0), rotation: 720, duration: 0.5, ease: 'power1.inOut' },
        ],
      })
      .to(net, { keyframes: { scaleY: [1, 1.25, 0.95, 1], scaleX: [1, 0.9, 1.02, 1] }, duration: 0.4, ease: 'power1.out' }, 0.6)
  return {
    gap: 0.8,
    build: shot,
    // The same shot, quicker: about 1.2 s.
    intro: () => shot().timeScale(1.5),
    settle: () => {
      gsap.to(ball, { x: 0, y: 0, rotation: 0, duration: SETTLE, ease: 'power2.out', overwrite: true })
      gsap.to(net, { scaleX: 1, scaleY: 1, duration: SETTLE, overwrite: true })
    },
  }
}

/** One sound-line round, in seconds (line 1, line 2, both fade), and the time from one round to the next. */
const SOUND_ROUND = 0.15 + 0.35 + 0.15 + 0.45 + 0.25
const SOUND_PERIOD = 1.7

/**
 * Leadership, on hover: the megaphone's sound lines (line 1, then line 2, then both fade out, every 1.7 s),
 * the student waves the raised hand, and a mouse pointer moves to the video screen and clicks play.
 * One loop is 2 sound rounds (3.4 s), so the sound lines keep their rhythm.
 */
function leadershipAnimation(find: Find, s: number): IslandAnimation | null {
  const [inner, outer] = find('sound-line')
  const [arm] = find('student-arm')
  const [cursor] = find('cursor')
  const [pulse] = find('click-pulse')
  if (!inner || !outer) return null
  const sound = (speed = 1) =>
    gsap
      .timeline()
      .to(inner, { opacity: 1, duration: 0.15 })
      .to(outer, { opacity: 1, duration: 0.15 }, '+=0.35')
      .to([inner, outer], { opacity: 0, duration: 0.25 }, '+=0.45')
      .timeScale(speed)
  // The hand swings out and back a few times from the shoulder.
  const wave = () => gsap.to(arm, { keyframes: { rotation: [0, 22, -4, 22, -4, 0] }, duration: 1.2, ease: 'sine.inOut' })
  // The pointer starts below and to the left of the play button (island units).
  const from = { x: -24 * s, y: 22 * s }
  const click = () =>
    gsap
      .timeline()
      .to(cursor, { opacity: 1, duration: 0.2 })
      .to(cursor, { x: 0, y: 0, duration: 0.9, ease: 'power2.inOut' }, '<')
      .to(cursor, { scale: 0.8, duration: 0.08, ease: 'power1.in' }, '+=0.1')
      .to(cursor, { scale: 1, duration: 0.12, ease: 'power1.out' })
      .fromTo(pulse, { opacity: 0.9, scale: 0.5 }, { opacity: 0, scale: 1.5, duration: 0.5, ease: 'power1.out', immediateRender: false }, '<')
      .to(cursor, { opacity: 0, duration: 0.25 }, '+=0.7')
  return {
    gap: SOUND_PERIOD - SOUND_ROUND,
    build: () => {
      const tl = gsap.timeline().add(sound(), 0).add(sound(), SOUND_PERIOD)
      if (arm) tl.add(wave(), 0.1).add(wave(), SOUND_PERIOD + 0.1)
      // Start hidden on every loop, so nothing from the last click shows early.
      if (cursor && pulse) tl.set(cursor, { ...from, opacity: 0, scale: 1 }, 0).set(pulse, { opacity: 0, scale: 0.5 }, 0).add(click(), 0.2)
      return tl
    },
    // On waking: one quicker sound round, about 1 s.
    intro: () => sound(1.35),
    settle: () => {
      gsap.to([inner, outer], { opacity: 0, duration: 0.15, overwrite: true })
      if (arm) gsap.to(arm, { rotation: 0, duration: SETTLE, ease: 'power2.out', overwrite: true })
      if (cursor) gsap.to(cursor, { opacity: 0, duration: 0.15, overwrite: true })
      if (pulse) gsap.to(pulse, { opacity: 0, duration: 0.15, overwrite: true })
    },
  }
}

/** Education: the bell in the tower swings back and forth, a little less each time, inside its opening. */
function educationAnimation(find: Find): IslandAnimation | null {
  const [bell] = find('bell')
  if (!bell) return null
  return {
    gap: 0.1,
    build: () => gsap.timeline().to(bell, { keyframes: { rotation: [0, 10, -9, 7, -5, 2, 0] }, duration: 1.2, ease: 'sine.inOut' }),
    settle: () => gsap.to(bell, { rotation: 0, duration: SETTLE, ease: 'power2.out', overwrite: true }),
  }
}

const ANIMATIONS: Record<IslandId, (find: Find, s: number) => IslandAnimation | null> = {
  work: workAnimation,
  projects: projectsAnimation,
  about: aboutAnimation,
  leadership: leadershipAnimation,
  education: educationAnimation,
}

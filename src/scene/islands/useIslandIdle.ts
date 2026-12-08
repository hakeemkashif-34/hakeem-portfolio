import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'
import type { SceneTransform } from '../viewport'
import { PICKUP_BLOCK, PLACED_BLOCK, armTurns, wristFor } from './robotArm'

const MOTION_OK = '(prefers-reduced-motion: no-preference)'
const random = gsap.utils.random

/**
 * Small looping life on each island (the pieces in idle/): flickering lights, scrolling code, the robot arm,
 * a basketball shot, a raised hand and a swinging bell.
 * Only transform and opacity change, each on its own small layer. Nothing runs with reduced motion,
 * and usePauseWhenHidden pauses it all while the tab is hidden.
 */
export function useIslandIdle(root: RefObject<HTMLElement | null>, transform: SceneTransform) {
  useEffect(() => {
    const el = root.current
    if (!el) return
    const s = transform.scale
    const all = (name: string) => Array.from(el.querySelectorAll<HTMLElement>(`[data-idle="${name}"]`))
    const one = (name: string) => el.querySelector<HTMLElement>(`[data-idle="${name}"]`)

    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      // Work Experience: rack lights and tower windows switch off and on, code scrolls up the monitors.
      all('led').forEach((led) => {
        gsap.to(led, { opacity: 1, duration: 0.06, repeat: -1, yoyo: true, repeatDelay: random(0.4, 2.6), delay: random(0, 3) })
      })
      all('window').forEach((win) => {
        gsap.to(win, { opacity: 1, duration: 0.15, repeat: -1, yoyo: true, repeatDelay: random(2.5, 7), delay: random(0, 6) })
      })
      all('code').forEach((code, i) => {
        gsap.fromTo(code, { yPercent: 0 }, { yPercent: -50, duration: 5 + i, ease: 'none', repeat: -1 })
      })

      // Projects: the arm picks up a block, places it on the stack, then a new block appears to pick up.
      playRobotArm(one)

      // About Me: a shot through the hoop every 7 to 11 s, and the house lights switch off and on.
      const ball = one('basketball')
      const net = one('net')
      if (ball && net) {
        // Offsets from the ball's resting spot on the grass, in island units.
        const at = (x: number, y: number) => ({ x: x * s, y: y * s })
        const shot = gsap.timeline({ repeat: -1, repeatDelay: random(7, 11), delay: random(2, 5) })
        shot
          .to(ball, { keyframes: [
            { ...at(5, -108), rotation: 200, duration: 0.6, ease: 'power2.out' },
            { ...at(8, -86), rotation: 260, duration: 0.22, ease: 'power2.in' },
            { ...at(8, -62), rotation: 300, duration: 0.16, ease: 'none' },
            { ...at(9, -6), rotation: 380, duration: 0.36, ease: 'power2.in' },
            { ...at(10, -16), rotation: 420, duration: 0.16, ease: 'power2.out' },
            { ...at(11, -6), rotation: 450, duration: 0.16, ease: 'power2.in' },
            { ...at(0, 0), rotation: 720, duration: 0.8, ease: 'power1.inOut' },
          ] })
          .to(net, { keyframes: { scaleY: [1, 1.25, 0.95, 1], scaleX: [1, 0.9, 1.02, 1] }, duration: 0.45, ease: 'power1.out' }, 0.82)
      }
      // Mostly on: off for a moment, then back on.
      all('house-light').forEach((light) => {
        gsap
          .timeline({ repeat: -1, repeatDelay: random(4, 7), delay: random(1, 5) })
          .to(light, { opacity: 1, duration: 0.12 })
          .to(light, { opacity: 0, duration: 0.12 }, `+=${random(1.2, 2.4)}`)
      })

      // Leadership: the student raises a hand (the arm stretches as it straightens up), holds it, then lowers it.
      const arm = one('student-arm')
      if (arm) {
        gsap
          .timeline({ repeat: -1, repeatDelay: random(4, 6), delay: random(1, 3) })
          .to(arm, { rotation: -138, scaleY: 1.7, duration: 0.35, ease: 'back.out(1.6)' })
          .to(arm, { keyframes: { rotation: [-138, -128, -142, -138] }, duration: 0.9, ease: 'sine.inOut' })
          .to(arm, { rotation: 0, scaleY: 1, duration: 0.4, ease: 'power2.inOut' })
      }

      // Education: the bell swings back and forth.
      const bell = one('bell')
      if (bell) {
        gsap.fromTo(bell, { rotation: -12 }, { rotation: 12, duration: 1.1, ease: 'sine.inOut', repeat: -1, yoyo: true })
      }
    })

    return () => mm.revert()
  }, [root, transform])
}

/** About 7.5 s per cycle: reach down, grip, lift, swing over the stack, place, return, then a fresh block pops in. */
function playRobotArm(one: (name: string) => HTMLElement | null) {
  const upper = one('arm-upper')
  const fore = one('arm-fore')
  const grip = one('arm-grip')
  const carried = one('arm-carried')
  const pickup = one('arm-pickup')
  const placed = one('arm-placed')
  if (!upper || !fore || !grip || !carried || !pickup || !placed) return

  const rest = wristFor(PLACED_BLOCK, 6)
  const wrist = { ...rest }
  const draw = () => {
    const t = armTurns(wrist)
    upper.style.transform = `rotate(${t.upper.toFixed(4)}rad)`
    fore.style.transform = `rotate(${t.fore.toFixed(4)}rad)`
    grip.style.transform = `rotate(${t.grip.toFixed(4)}rad)`
  }
  const move = (to: { x: number; y: number }, duration: number, ease = 'power2.inOut') => ({ ...to, duration, ease, onUpdate: draw })

  const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2, delay: 1 })
  tl.set(carried, { opacity: 0 })
    .set([pickup], { opacity: 1, scale: 1 })
    .set(placed, { opacity: 0, scale: 1 })
    .to(wrist, move(wristFor(PICKUP_BLOCK, 18), 1))
    .to(wrist, move(wristFor(PICKUP_BLOCK), 0.4, 'power1.out'))
    .set(pickup, { opacity: 0 }, '+=0.15')
    .set(carried, { opacity: 1 }, '<')
    .to(wrist, move(wristFor(PICKUP_BLOCK, 22), 0.4))
    .to(wrist, move(wristFor(PLACED_BLOCK, 10), 1))
    .to(wrist, move(wristFor(PLACED_BLOCK), 0.4, 'power1.out'))
    .set(carried, { opacity: 0 }, '+=0.15')
    .set(placed, { opacity: 1 }, '<')
    .to(wrist, move(rest, 0.6))
    // The finished stack clears and a fresh block pops in for the next round.
    .to(placed, { opacity: 0, scale: 0.6, duration: 0.35, ease: 'power1.in' }, '+=0.8')
    .fromTo(pickup, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' }, '<0.1')
  draw()
}

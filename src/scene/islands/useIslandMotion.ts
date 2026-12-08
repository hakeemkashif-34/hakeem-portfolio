import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { palette as c } from '../palette'
import { ISLANDS, ISLAND_MOTION, ISLAND_POINTS, type IslandId, type IslandSpec } from '../layout'
import { viewBoxToScreen, type SceneTransform } from '../viewport'
import type { IntroGate } from '../intro/introGate'
import { lineFromStart } from './lineGeometry'

const LEAVE_DELAY_MS = 60

/** Fired on the scene root when an island's hover (or keyboard focus) starts or ends. */
export const ISLAND_HOVER = 'islandhover'
export type IslandHover = { id: IslandId; on: boolean }
const MOTION_OK = '(prefers-reduced-motion: no-preference)'

type IslandMotion = {
  island: IslandSpec
  /** Bob and lift in viewBox units; scale around the surface centre. */
  state: { bob: number; lift: number; scale: number }
  wrap: HTMLElement | null
  art: SVGGElement | null
  line: HTMLElement | null
  lineGlow: HTMLElement | null
  label: HTMLElement | null
  shelfGlow: HTMLElement | null
  sparkles: HTMLElement[]
  particles: HTMLElement[]
  twinkles: HTMLElement[]
  hovers: number
  hoverTweens: gsap.core.Tween[]
  leaveTimer?: number
}

const offsetOf = (m: IslandMotion) => m.state.bob + m.state.lift
/** Where the bottom tip is right now, in viewBox units. */
const tipYOf = (m: IslandMotion) => m.island.topY + offsetOf(m) + m.island.depth * m.state.scale

/**
 * Small glow lights over each island's string lights and signal lamps, which pulse while the island is awake.
 * They sit over the art as tiny CSS layers, so pulsing them never redraws the island.
 */
function addTwinkleLights(m: IslandMotion): HTMLElement[] {
  const host = m.wrap?.querySelector<HTMLElement>('.island-twinkles')
  if (!host || !m.art) return []
  host.replaceChildren()
  return Array.from(m.art.querySelectorAll<SVGGraphicsElement>('.island-twinkle, .island-blink')).map((el) => {
    const box = el.getBBox()
    const ctm = el.getCTM()
    const dot = el.tagName === 'circle' ? el : el.querySelector('circle:last-of-type')
    const fill = dot?.getAttribute('fill') ?? ''
    const colour = fill.startsWith('#') ? fill : c.bulbWarm
    const centre = new DOMPoint(box.x + box.width / 2, box.y + box.height / 2).matrixTransform(ctm ?? undefined)
    const size = Math.max(box.width, box.height) * (ctm?.a ?? 1) * 1.8
    const light = document.createElement('div')
    light.className = 'twinkle-light'
    Object.assign(light.style, {
      left: `${(centre.x - size / 2).toFixed(1)}px`,
      top: `${(centre.y - size / 2).toFixed(1)}px`,
      width: `${size.toFixed(1)}px`,
      height: `${size.toFixed(1)}px`,
      background: `radial-gradient(closest-side, #ffffff, ${colour} 35%, ${colour}00)`,
    })
    host.append(light)
    return light
  })
}

/**
 * Idle bob, line pulse, twinkles, hover effects and falling pebbles for every island.
 * Everything here only changes CSS transform and opacity on small layers, so nothing is redrawn while it moves.
 * One state per island moves the island, the end of its line and its label together, so the line always meets the tip.
 * With reduced motion on, hover only changes colour and brightness.
 * During the opening sequence, an island stays still until the gate wakes it, and hover waits for `gate.isReady()`.
 */
export function useIslandMotion(root: RefObject<HTMLElement | null>, transform: SceneTransform, gate: IntroGate) {
  useEffect(() => {
    const el = root.current
    if (!el) return
    const s = transform.scale
    const motionOk = () => window.matchMedia(MOTION_OK).matches

    const islands: IslandMotion[] = ISLANDS.map((island) => {
      const { id } = island
      const line = el.querySelector<HTMLElement>(`[data-island-line-group="${id}"]`)
      return {
        island,
        state: { bob: 0, lift: 0, scale: 1 },
        wrap: el.querySelector<HTMLElement>(`[data-island-wrap="${id}"]`),
        art: el.querySelector<SVGGElement>(`[data-island-group="${id}"]`),
        line,
        lineGlow: line?.querySelector<HTMLElement>('.island-line__glow') ?? null,
        label: el.querySelector<HTMLElement>(`[data-island-label="${id}"]`),
        shelfGlow: el.querySelector<HTMLElement>(`[data-shelf-glow="${id}"]`),
        sparkles: Array.from(el.querySelectorAll<HTMLElement>(`[data-line-sparkle="${id}"]`)),
        particles: Array.from(el.querySelectorAll<HTMLElement>(`[data-island-particle="${id}"]`)),
        twinkles: [],
        hovers: 0,
        hoverTweens: [],
      }
    })
    const restLength = (m: IslandMotion) => lineFromStart(ISLAND_POINTS[m.island.id].tip, transform).length

    const apply = (m: IslandMotion) => {
      const { island, state } = m
      const offset = offsetOf(m)
      if (m.wrap) m.wrap.style.transform = `translate3d(0, ${(offset * s).toFixed(2)}px, 0) scale(${state.scale.toFixed(4)})`
      if (m.line) {
        const now = lineFromStart({ x: island.cx, y: tipYOf(m) }, transform)
        m.line.style.transform = `rotate(${now.angle.toFixed(5)}rad) scaleX(${(now.length / restLength(m)).toFixed(5)})`
      }
      if (m.label) {
        // Keep the label just above the art as it lifts and scales.
        const labelShift = offset + (island.labelY - island.topY) * (state.scale - 1)
        m.label.style.translate = `0 ${(labelShift * s).toFixed(2)}px`
      }
    }
    islands.forEach(apply)

    // --- Hover and focus -------------------------------------------------
    const startHoverMotion = (m: IslandMotion) => {
      const length = restLength(m)
      m.sparkles.forEach((sparkle, i) => {
        const p = { t: 0 }
        m.hoverTweens.push(
          gsap.to(p, {
            t: 1,
            duration: 1.3,
            ease: 'power1.in',
            repeat: -1,
            delay: i * 0.32,
            onUpdate: () => {
              sparkle.style.transform = `translate3d(${(p.t * length).toFixed(1)}px, 0, 0)`
              sparkle.style.opacity = Math.sin(Math.PI * p.t).toFixed(2)
            },
          }),
        )
      })
      m.particles.forEach((particle, i) => {
        m.hoverTweens.push(
          gsap.to(particle, {
            keyframes: { y: [0, -36 * s, -72 * s], opacity: [0, 1, 0], easeEach: 'none' },
            duration: 1.5 + (i % 3) * 0.3,
            ease: 'sine.out',
            repeat: -1,
            delay: i * 0.18,
          }),
        )
      })
    }

    const stopHoverMotion = (m: IslandMotion) => {
      if (!m.hoverTweens.length) return
      m.hoverTweens.forEach((t) => t.kill())
      m.hoverTweens = []
      gsap.to([...m.sparkles, ...m.particles], { opacity: 0, duration: 0.25, overwrite: 'auto' })
    }

    let hoveredCount = 0
    const setHovered = (m: IslandMotion, on: boolean) => {
      hoveredCount += on ? 1 : -1
      el.classList.toggle('has-hover', hoveredCount > 0)
      for (const node of [m.wrap, m.line, m.label, m.shelfGlow]) node?.classList.toggle('is-hovered', on)
      // useIslandIdle plays this island's own animation while it is hovered.
      el.dispatchEvent(new CustomEvent<IslandHover>(ISLAND_HOVER, { detail: { id: m.island.id, on } }))

      const moving = on && motionOk()
      gsap.to(m.state, {
        lift: moving ? -ISLAND_MOTION.hoverLift : 0,
        scale: moving ? ISLAND_MOTION.hoverScale : 1,
        duration: ISLAND_MOTION.hoverDuration,
        ease: 'power2.out',
        overwrite: 'auto',
        onUpdate: () => apply(m),
      })
      if (moving) startHoverMotion(m)
      else stopHoverMotion(m)
    }

    const listeners: [EventTarget, string, () => void][] = []
    islands.forEach((m) => {
      const enter = () => {
        if (!gate.isReady()) return
        window.clearTimeout(m.leaveTimer)
        m.hovers += 1
        if (m.hovers === 1 && !m.wrap?.classList.contains('is-hovered')) setHovered(m, true)
      }
      const leave = () => {
        m.hovers = Math.max(0, m.hovers - 1)
        // Short wait, so moving between the island and its label doesn't drop the hover.
        m.leaveTimer = window.setTimeout(() => {
          if (m.hovers === 0 && m.wrap?.classList.contains('is-hovered')) setHovered(m, false)
        }, LEAVE_DELAY_MS)
      }
      const pairs: [EventTarget | null, string, () => void][] = [
        [m.art, 'pointerenter', enter],
        [m.art, 'pointerleave', leave],
        [m.label, 'pointerenter', enter],
        [m.label, 'pointerleave', leave],
        [m.label, 'focus', enter],
        [m.label, 'blur', leave],
      ]
      for (const [target, type, fn] of pairs) {
        if (!target) continue
        target.addEventListener(type, fn)
        listeners.push([target, type, fn])
      }
    })

    // --- Idle motion (only when reduced motion is off) ----------------------
    // Without motion, waking only records the island as awake.
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      const { bobAmplitude: amp, bobHalfCycleMin: min, bobHalfCycleMax: max } = ISLAND_MOTION
      const idle = new Map<IslandId, gsap.core.Animation[]>()

      islands.forEach((m, i) => {
        const { id } = m.island
        m.twinkles = addTwinkleLights(m)
        const halfCycle = min + ((i * 0.37 + 0.2) % 1) * (max - min)
        const easeIn = gsap.fromTo(
          m.state,
          { bob: 0 },
          { bob: amp, duration: halfCycle / 2, ease: 'sine.out', paused: true, immediateRender: false, onUpdate: () => apply(m) },
        )
        // After the first easing out, bob back and forth forever, starting where the first tween ends.
        const bob = gsap.fromTo(
          m.state,
          { bob: amp },
          { bob: -amp, duration: halfCycle, ease: 'sine.inOut', yoyo: true, repeat: -1, paused: true, immediateRender: false, onUpdate: () => apply(m) },
        )
        easeIn.eventCallback('onComplete', () => void bob.play())
        const tweens: gsap.core.Animation[] = [easeIn]
        if (m.lineGlow) {
          tweens.push(
            gsap.fromTo(m.lineGlow, { opacity: 0.45 }, { opacity: 1, duration: 2 + (i % 3) * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1, paused: true }),
          )
        }
        if (m.twinkles.length) {
          tweens.push(
            gsap.to(m.twinkles, {
              keyframes: { opacity: [0, 0.9, 0] },
              duration: 2.2,
              ease: 'sine.inOut',
              stagger: { each: 0.35, from: 'random', repeat: -1 },
              paused: true,
            }),
          )
        }
        idle.set(id, tweens)
        if (gate.isAwake(id)) {
          // Already awake (no intro): start mid-cycle so islands are out of step.
          tweens.forEach((t) => t.play())
          easeIn.progress(1)
          bob.progress(((i * 0.29) % 1) * 0.5).play()
        }
      })

      const stopWake = gate.onWake((id) => idle.get(id)?.forEach((t) => t.play()))

      // A pebble drops from under a random awake island every few seconds.
      const pebbles = Array.from(el.querySelectorAll<HTMLElement>('.falling-pebble'))
      let next = 0
      let timer: gsap.core.Tween | null = null
      const [minGap, maxGap] = ISLAND_MOTION.pebbleEvery
      const dropPebble = () => {
        const awake = islands.filter((m) => gate.isAwake(m.island.id))
        const m = awake[Math.floor(Math.random() * awake.length)]
        const pebble = pebbles[next++ % pebbles.length]
        if (m && pebble) {
          const { cx, width, depth, topY } = m.island
          const from = viewBoxToScreen(
            { x: cx + (Math.random() - 0.5) * width * 0.35, y: topY + offsetOf(m) + depth * (0.6 + Math.random() * 0.25) },
            transform,
          )
          gsap.set(pebble, { x: from.x, y: from.y, rotation: 0, opacity: 1, scale: 0.8 + Math.random() * 0.6 })
          gsap.to(pebble, { y: from.y + (240 + Math.random() * 60) * s, rotation: 200, duration: 2.6, ease: 'power2.in' })
          gsap.to(pebble, { opacity: 0, duration: 1, delay: 1.6 })
        }
        timer = gsap.delayedCall(gsap.utils.random(minGap, maxGap), dropPebble)
      }
      timer = gsap.delayedCall(1.5, dropPebble)

      return () => {
        timer?.kill()
        stopWake()
        islands.forEach((m) => {
          gsap.killTweensOf(m.state)
          stopHoverMotion(m)
          m.twinkles.forEach((t) => t.remove())
          m.twinkles = []
          m.state.bob = 0
          m.state.lift = 0
          m.state.scale = 1
          apply(m)
        })
      }
    })

    return () => {
      mm.revert()
      listeners.forEach(([target, type, fn]) => target.removeEventListener(type, fn))
      islands.forEach((m) => {
        window.clearTimeout(m.leaveTimer)
        m.hoverTweens.forEach((t) => t.kill())
        gsap.killTweensOf(m.state)
        for (const node of [m.wrap, m.line, m.label, m.shelfGlow]) node?.classList.remove('is-hovered')
      })
      el.classList.remove('has-hover')
    }
  }, [root, transform, gate])
}

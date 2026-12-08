import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ISLANDS, ISLAND_MOTION, ISLAND_POINTS, type IslandId, type IslandSpec } from '../layout'
import type { SceneTransform } from '../viewport'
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
  label: HTMLElement | null
  shelfGlow: HTMLElement | null
  hovers: number
  leaveTimer?: number
}

const offsetOf = (m: IslandMotion) => m.state.bob + m.state.lift
/** Where the bottom tip is right now, in viewBox units. */
const tipYOf = (m: IslandMotion) => m.island.topY + offsetOf(m) + m.island.depth * m.state.scale

/**
 * Idle bob and hover effects for every island. Nothing else loops: after the intro, the only motion is
 * the gentle bob and the hovered island's own animation (useIslandIdle).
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
        label: el.querySelector<HTMLElement>(`[data-island-label="${id}"]`),
        shelfGlow: el.querySelector<HTMLElement>(`[data-shelf-glow="${id}"]`),
        hovers: 0,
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
        idle.set(id, tweens)
        if (gate.isAwake(id)) {
          // Already awake (no intro): start mid-cycle so islands are out of step.
          tweens.forEach((t) => t.play())
          easeIn.progress(1)
          bob.progress(((i * 0.29) % 1) * 0.5).play()
        }
      })

      const stopWake = gate.onWake((id) => idle.get(id)?.forEach((t) => t.play()))

      return () => {
        stopWake()
        islands.forEach((m) => {
          gsap.killTweensOf(m.state)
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
        gsap.killTweensOf(m.state)
        for (const node of [m.wrap, m.line, m.label, m.shelfGlow]) node?.classList.remove('is-hovered')
      })
      el.classList.remove('has-hover')
    }
  }, [root, transform, gate])
}

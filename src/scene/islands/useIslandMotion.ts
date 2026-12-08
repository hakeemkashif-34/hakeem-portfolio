import { useEffect, useRef, type RefObject } from 'react'
import gsap from 'gsap'
import { ISLANDS, ISLAND_MOTION, MEMORY_BALL_START, type IslandId, type IslandSpec } from '../layout'
import type { IntroGate } from '../intro/introGate'

const LEAVE_DELAY_MS = 60
const MOTION_OK = '(prefers-reduced-motion: no-preference)'

type IslandMotion = {
  island: IslandSpec
  /** Bob and lift in viewBox units; scale around the surface centre. */
  state: { bob: number; lift: number; scale: number }
  group: SVGGElement | null
  lineGroup: SVGGElement | null
  lines: SVGLineElement[]
  glow: SVGLineElement[]
  label: HTMLElement | null
  shelfGlow: SVGElement | null
  sparkles: SVGCircleElement[]
  particles: SVGCircleElement[]
  hovers: number
  hoverTweens: gsap.core.Tween[]
  leaveTimer?: number
}

const offsetOf = (m: IslandMotion) => m.state.bob + m.state.lift
/** Where the bottom tip is right now, in viewBox units. */
const tipYOf = (m: IslandMotion) => m.island.topY + offsetOf(m) + m.island.depth * m.state.scale

/**
 * Idle bob, line pulse, hover effects and falling pebbles for every island.
 * One state per island moves the island, the end of its line and its label together,
 * so the line always meets the bottom tip. With reduced motion on, hover only changes colour and brightness.
 * During the opening sequence, an island stays still until the gate wakes it, and hover waits for `gate.isReady()`.
 */
export function useIslandMotion(root: RefObject<HTMLElement | null>, scale: number, gate: IntroGate) {
  const scaleRef = useRef(scale)
  const applyAll = useRef<() => void>(() => {})

  useEffect(() => {
    scaleRef.current = scale
    applyAll.current()
  }, [scale])

  useEffect(() => {
    const el = root.current
    if (!el) return
    const motionOk = () => window.matchMedia(MOTION_OK).matches

    const islands: IslandMotion[] = ISLANDS.map((island) => {
      const { id } = island
      return {
        island,
        state: { bob: 0, lift: 0, scale: 1 },
        group: el.querySelector<SVGGElement>(`[data-island-group="${id}"]`),
        lineGroup: el.querySelector<SVGGElement>(`[data-island-line-group="${id}"]`),
        lines: Array.from(el.querySelectorAll<SVGLineElement>(`[data-island-line="${id}"]`)),
        glow: Array.from(el.querySelectorAll<SVGLineElement>(`[data-island-line-group="${id}"] .island-line__glow line`)),
        label: el.querySelector<HTMLElement>(`[data-island-label="${id}"]`),
        shelfGlow: el.querySelector<SVGElement>(`[data-shelf-glow="${id}"]`),
        sparkles: Array.from(el.querySelectorAll<SVGCircleElement>(`[data-line-sparkle="${id}"]`)),
        particles: Array.from(el.querySelectorAll<SVGCircleElement>(`[data-island-particle="${id}"]`)),
        hovers: 0,
        hoverTweens: [],
      }
    })

    const apply = (m: IslandMotion) => {
      const { island, state } = m
      const offset = offsetOf(m)
      m.group?.setAttribute('transform', `translate(0 ${offset.toFixed(2)}) scale(${state.scale.toFixed(4)})`)
      const y2 = tipYOf(m).toFixed(2)
      m.lines.forEach((line) => line.setAttribute('y2', y2))
      if (m.label) {
        // Keep the label just above the art as it lifts and scales.
        const labelShift = offset + (island.labelY - island.topY) * (state.scale - 1)
        m.label.style.translate = `0 ${(labelShift * scaleRef.current).toFixed(2)}px`
      }
    }
    applyAll.current = () => islands.forEach(apply)
    applyAll.current()

    // --- Hover and focus -------------------------------------------------
    const startHoverMotion = (m: IslandMotion) => {
      const { cx } = m.island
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
              const x = MEMORY_BALL_START.x + (cx - MEMORY_BALL_START.x) * p.t
              const y = MEMORY_BALL_START.y + (tipYOf(m) - MEMORY_BALL_START.y) * p.t
              sparkle.setAttribute('cx', x.toFixed(1))
              sparkle.setAttribute('cy', y.toFixed(1))
              sparkle.style.opacity = Math.sin(Math.PI * p.t).toFixed(2)
            },
          }),
        )
      })
      m.particles.forEach((particle, i) => {
        m.hoverTweens.push(
          gsap.to(particle, {
            keyframes: { y: [0, -36, -72], opacity: [0, 1, 0], easeEach: 'none' },
            duration: 1.5 + (i % 3) * 0.3,
            ease: 'sine.out',
            repeat: -1,
            delay: i * 0.18,
          }),
        )
      })
    }

    const stopHoverMotion = (m: IslandMotion) => {
      m.hoverTweens.forEach((t) => t.kill())
      m.hoverTweens = []
      gsap.to([...m.sparkles, ...m.particles], { opacity: 0, duration: 0.25, overwrite: 'auto' })
    }

    let hoveredCount = 0
    const setHovered = (m: IslandMotion, on: boolean) => {
      hoveredCount += on ? 1 : -1
      el.classList.toggle('has-hover', hoveredCount > 0)
      for (const node of [m.group, m.lineGroup, m.label, m.shelfGlow]) node?.classList.toggle('is-hovered', on)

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
        if (m.hovers === 1 && !m.group?.classList.contains('is-hovered')) setHovered(m, true)
      }
      const leave = () => {
        m.hovers = Math.max(0, m.hovers - 1)
        // Short wait, so moving between the island and its label doesn't drop the hover.
        m.leaveTimer = window.setTimeout(() => {
          if (m.hovers === 0 && m.group?.classList.contains('is-hovered')) setHovered(m, false)
        }, LEAVE_DELAY_MS)
      }
      const pairs: [EventTarget | null, string, () => void][] = [
        [m.group, 'pointerenter', enter],
        [m.group, 'pointerleave', leave],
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
      const idle = new Map<IslandId, gsap.core.Tween[]>()

      islands.forEach((m, i) => {
        const { id } = m.island
        const halfCycle = min + ((i * 0.37 + 0.2) % 1) * (max - min)
        const scope = m.group
        const tweens = [
          gsap.fromTo(
            m.state,
            { bob: 0 },
            { bob: amp, duration: halfCycle / 2, ease: 'sine.out', paused: true, immediateRender: false, onUpdate: () => apply(m) },
          ),
          // Pulse each glow stroke on its own (no group opacity, which is slow to repaint).
          gsap.fromTo(
            m.glow,
            { attr: { 'stroke-opacity': 0.45 } },
            { attr: { 'stroke-opacity': 1 }, duration: 2 + (i % 3) * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1, paused: true },
          ),
        ]
        // After the first easing out, bob back and forth forever, starting where the first tween ends.
        const bob = gsap.fromTo(
          m.state,
          { bob: amp },
          { bob: -amp, duration: halfCycle, ease: 'sine.inOut', yoyo: true, repeat: -1, paused: true, immediateRender: false, onUpdate: () => apply(m) },
        )
        tweens[0].eventCallback('onComplete', () => void bob.play())
        if (scope) {
          tweens.push(
            gsap.to(scope.querySelectorAll('.island-spin'), { rotation: 360, transformOrigin: '50% 50%', duration: 10, ease: 'none', repeat: -1, paused: true }),
            gsap.to(scope.querySelectorAll('.island-blink'), { opacity: 0.2, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: -1, paused: true }),
            gsap.to(scope.querySelectorAll('.island-twinkle'), {
              opacity: 0.3,
              duration: 1.6,
              ease: 'sine.inOut',
              yoyo: true,
              repeat: -1,
              stagger: { each: 0.23, from: 'random' },
              paused: true,
            }),
          )
        }
        idle.set(id, tweens)
        if (gate.isAwake(id)) {
          // Already awake (no intro): start mid-cycle so islands are out of step.
          tweens.forEach((t) => t.play())
          tweens[0].progress(1)
          bob.progress(((i * 0.29) % 1) * 0.5).play()
        }
      })

      gate.onWake((id) => idle.get(id)?.forEach((t) => t.play()))

      // A pebble drops from under a random awake island every few seconds.
      const pebbles = Array.from(el.querySelectorAll<SVGPathElement>('.falling-pebble'))
      let next = 0
      let timer: gsap.core.Tween | null = null
      const [minGap, maxGap] = ISLAND_MOTION.pebbleEvery
      const dropPebble = () => {
        const awake = islands.filter((m) => gate.isAwake(m.island.id))
        const m = awake[Math.floor(Math.random() * awake.length)]
        const pebble = pebbles[next++ % pebbles.length]
        if (m && pebble) {
          const { cx, width, depth, topY } = m.island
          const x = cx + (Math.random() - 0.5) * width * 0.35
          const y = topY + offsetOf(m) + depth * (0.6 + Math.random() * 0.25)
          gsap.set(pebble, { x, y, rotation: 0, opacity: 1, scale: 0.8 + Math.random() * 0.6, transformOrigin: '50% 50%' })
          gsap.to(pebble, { y: y + 240 + Math.random() * 60, rotation: 200, duration: 2.6, ease: 'power2.in' })
          gsap.to(pebble, { opacity: 0, duration: 1, delay: 1.6 })
        }
        timer = gsap.delayedCall(gsap.utils.random(minGap, maxGap), dropPebble)
      }
      timer = gsap.delayedCall(1.5, dropPebble)

      return () => {
        timer?.kill()
        gate.onWake(null)
        islands.forEach((m) => {
          gsap.killTweensOf(m.state)
          stopHoverMotion(m)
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
      })
      el.classList.remove('has-hover')
      applyAll.current = () => {}
    }
  }, [root, gate])
}

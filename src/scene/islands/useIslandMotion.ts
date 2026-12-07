import { useEffect, useRef, type RefObject } from 'react'
import gsap from 'gsap'
import { ISLANDS, ISLAND_MOTION, ISLAND_POINTS } from '../layout'

const LEAVE_DELAY_MS = 60
const MOTION_OK = '(prefers-reduced-motion: no-preference)'

type IslandMotion = {
  tipY: number
  /** Bob and hover lift, in viewBox units. Their sum is the island's vertical offset. */
  state: { bob: number; lift: number }
  group: SVGGElement | null
  lineGroup: SVGGElement | null
  lines: SVGLineElement[]
  glow: SVGLineElement | null
  label: HTMLElement | null
  hovers: number
  leaveTimer?: number
}

/**
 * Idle bob, line pulse and hover lift for every island.
 * One offset per island moves the island, the end of its line and its label together,
 * so the line always meets the bottom tip. With reduced motion on, only the hover brightening runs.
 */
export function useIslandMotion(root: RefObject<HTMLElement | null>, scale: number) {
  const scaleRef = useRef(scale)
  const applyAll = useRef<() => void>(() => {})

  useEffect(() => {
    scaleRef.current = scale
    applyAll.current()
  }, [scale])

  useEffect(() => {
    const el = root.current
    if (!el) return

    const islands: IslandMotion[] = ISLANDS.map(({ id }) => ({
      tipY: ISLAND_POINTS[id].tip.y,
      state: { bob: 0, lift: 0 },
      group: el.querySelector<SVGGElement>(`[data-island-group="${id}"]`),
      lineGroup: el.querySelector<SVGGElement>(`[data-island-line-group="${id}"]`),
      lines: Array.from(el.querySelectorAll<SVGLineElement>(`[data-island-line="${id}"]`)),
      glow: el.querySelector<SVGLineElement>(`[data-island-line="${id}"].island-line__glow`),
      label: el.querySelector<HTMLElement>(`[data-island-label="${id}"]`),
      hovers: 0,
    }))

    const apply = (m: IslandMotion) => {
      const offset = m.state.bob + m.state.lift
      m.group?.setAttribute('transform', `translate(0 ${offset.toFixed(2)})`)
      const y2 = (m.tipY + offset).toFixed(2)
      m.lines.forEach((line) => line.setAttribute('y2', y2))
      if (m.label) m.label.style.transform = `translateY(${(offset * scaleRef.current).toFixed(2)}px)`
    }
    applyAll.current = () => islands.forEach(apply)
    applyAll.current()

    // Hover: island and label are one target.
    const setHovered = (m: IslandMotion, on: boolean) => {
      for (const node of [m.group, m.lineGroup, m.label]) node?.classList.toggle('is-hovered', on)
      const lift = on && window.matchMedia(MOTION_OK).matches ? -ISLAND_MOTION.hoverLift : 0
      gsap.to(m.state, {
        lift,
        duration: ISLAND_MOTION.hoverDuration,
        ease: 'power2.out',
        overwrite: 'auto',
        onUpdate: () => apply(m),
      })
    }

    const listeners: [Element, string, () => void][] = []
    islands.forEach((m) => {
      const enter = () => {
        window.clearTimeout(m.leaveTimer)
        m.hovers += 1
        if (m.hovers === 1) setHovered(m, true)
      }
      const leave = () => {
        m.hovers = Math.max(0, m.hovers - 1)
        // Short wait, so moving between the island and its label doesn't drop the hover.
        m.leaveTimer = window.setTimeout(() => {
          if (m.hovers === 0) setHovered(m, false)
        }, LEAVE_DELAY_MS)
      }
      for (const target of [m.group, m.label]) {
        if (!target) continue
        target.addEventListener('pointerenter', enter)
        target.addEventListener('pointerleave', leave)
        listeners.push([target, 'pointerenter', enter], [target, 'pointerleave', leave])
      }
    })

    // Idle motion: only when reduced motion is off.
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      const { bobAmplitude: amp, bobHalfCycleMin: min, bobHalfCycleMax: max } = ISLAND_MOTION
      islands.forEach((m, i) => {
        const halfCycle = min + ((i * 0.37 + 0.2) % 1) * (max - min)
        gsap.fromTo(
          m.state,
          { bob: -amp },
          {
            bob: amp,
            duration: halfCycle,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            delay: -((i * 1.7) % halfCycle), // start out of step with each other
            onUpdate: () => apply(m),
          },
        )
        if (m.glow) {
          gsap.fromTo(
            m.glow,
            { opacity: 0.35 },
            { opacity: 0.9, duration: 2 + (i % 3) * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: -i * 0.7 },
          )
        }
      })

      gsap.to(el.querySelectorAll('.island-spin'), { rotation: 360, transformOrigin: '50% 50%', duration: 10, ease: 'none', repeat: -1 })
      gsap.to(el.querySelectorAll('.island-blink'), { opacity: 0.2, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      gsap.to(el.querySelectorAll('.island-twinkle'), { opacity: 0.25, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: -1 })

      return () => {
        islands.forEach((m) => {
          gsap.killTweensOf(m.state)
          m.state.bob = 0
          m.state.lift = 0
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
      })
      applyAll.current = () => {}
    }
  }, [root])
}

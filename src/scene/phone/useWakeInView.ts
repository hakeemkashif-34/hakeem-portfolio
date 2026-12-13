import { useEffect, type RefObject } from 'react'
import type { IslandId } from '../layout'
import type { IntroGate } from '../intro/introGate'
import { PHONE } from './phoneLayout'

/**
 * Phones have no hover, so each island plays its animation once, when it first scrolls into view.
 * Wakes the island on `gate` (useIslandIdle plays it). Starts once `enabled` (after the opening sequence).
 */
export function useWakeInView(root: RefObject<HTMLElement | null>, gate: IntroGate, enabled: boolean) {
  useEffect(() => {
    const el = root.current
    if (!el || !enabled) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          gate.wake((entry.target as HTMLElement).dataset.phoneIsland as IslandId)
          observer.unobserve(entry.target)
        }
      },
      { threshold: PHONE.inViewShare },
    )
    el.querySelectorAll('[data-phone-island]').forEach((island) => observer.observe(island))
    return () => observer.disconnect()
  }, [root, gate, enabled])
}

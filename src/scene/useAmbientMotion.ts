import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'
import type { SceneTransform } from './viewport'

/**
 * Background life: drifting clouds, twinkling shelf balls and falling dust.
 * Each moving thing is its own tiny layer and only its transform and opacity change, so nothing is redrawn.
 * Nothing runs when prefers-reduced-motion is on.
 */
export function useAmbientMotion(root: RefObject<HTMLElement | null>, transform: SceneTransform) {
  useEffect(() => {
    const el = root.current
    if (!el) return
    const s = transform.scale

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      el.querySelectorAll<HTMLElement>('.cloud-sprite').forEach((cloud, i) => {
        const distance = (40 + ((i * 37) % 81)) * s // 40 to 120 units
        const halfCycle = 20 + ((i * 13) % 26) // 20 to 45 s each way
        gsap.fromTo(
          cloud,
          { x: -distance / 2 },
          { x: distance / 2, duration: halfCycle, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: -((i * 7) % halfCycle) },
        )
      })

      el.querySelectorAll<HTMLElement>('.shelf-twinkle').forEach((ball) => {
        gsap.to(ball, {
          keyframes: { opacity: [0, 0.85, 0] },
          duration: gsap.utils.random(1.2, 2.4),
          repeat: -1,
          repeatDelay: gsap.utils.random(2, 9),
          delay: gsap.utils.random(0, 8),
        })
      })

      el.querySelectorAll<HTMLElement>('.dust-speck').forEach((speck) => {
        const duration = gsap.utils.random(14, 22)
        gsap.to(speck, {
          keyframes: {
            y: [0, 200 * s, 420 * s],
            x: [0, gsap.utils.random(-20, 20) * s, gsap.utils.random(-30, 30) * s],
            opacity: [0, 0.7, 0],
            easeEach: 'none',
          },
          duration,
          ease: 'none',
          repeat: -1,
          delay: -gsap.utils.random(0, duration),
        })
      })
    })

    return () => mm.revert()
  }, [root, transform])
}

import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'

/**
 * Background life: twinkling shelf balls, drifting mist and falling dust.
 * Nothing runs when prefers-reduced-motion is on.
 */
export function useAmbientMotion(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current
    if (!el) return

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      el.querySelectorAll<SVGElement>('.shelf-twinkle').forEach((ball) => {
        gsap.to(ball, {
          keyframes: { opacity: [0, 0.85, 0] },
          duration: gsap.utils.random(1.2, 2.4),
          repeat: -1,
          repeatDelay: gsap.utils.random(2, 9),
          delay: gsap.utils.random(0, 8),
        })
      })

      el.querySelectorAll<SVGElement>('.mist-band').forEach((band, i) => {
        gsap.fromTo(band, { x: -70 }, { x: 70, duration: 26 + i * 7, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: -i * 9 })
      })

      el.querySelectorAll<SVGElement>('.dust-speck').forEach((speck) => {
        const duration = gsap.utils.random(14, 22)
        gsap.to(speck, {
          keyframes: { y: [0, 200, 420], x: [0, gsap.utils.random(-20, 20), gsap.utils.random(-30, 30)], opacity: [0, 0.7, 0], easeEach: 'none' },
          duration,
          ease: 'none',
          repeat: -1,
          delay: -gsap.utils.random(0, duration),
        })
      })
    })

    return () => mm.revert()
  }, [root])
}

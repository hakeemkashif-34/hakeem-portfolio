import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'

/**
 * Drifts every `.cloud` inside the container slowly from side to side.
 * Nothing moves when prefers-reduced-motion is on.
 */
export function useCloudDrift(container: RefObject<SVGGElement | null>) {
  useEffect(() => {
    const root = container.current
    if (!root) return

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const clouds = root.querySelectorAll<SVGGElement>('.cloud')
      clouds.forEach((cloud, i) => {
        const distance = 40 + ((i * 37) % 81) // 40 to 120 units
        const halfCycle = 20 + ((i * 13) % 26) // 20 to 45 s each way
        gsap.fromTo(
          cloud,
          { x: -distance / 2 },
          {
            x: distance / 2,
            duration: halfCycle,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            delay: -((i * 7) % halfCycle), // start mid-cycle so clouds are out of step
          },
        )
      })
    })

    return () => mm.revert()
  }, [container])
}

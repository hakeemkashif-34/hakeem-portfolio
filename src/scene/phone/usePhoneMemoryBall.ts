import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'
import type { IslandId } from '../layout'
import { setTravel } from '../../navigation/travel'
import { prefersReducedMotion } from '../../navigation/motion'

/** Phone memory ball timings, in seconds: about 1 second in total. */
const T = {
  /** The ball falls onto the island. */
  drop: 0.45,
  /** Lands: squash and a small bounce (up, then down). */
  bounceUp: 0.13,
  bounceDown: 0.12,
  /** The island glows and the ball melts into it, then the page opens. */
  arrive: 0.25,
} as const

/** How high above the island the ball starts, in ball radii. */
const DROP_FROM = 7

/**
 * The phone version of the memory ball: a ball in the island's colour drops onto the tapped island,
 * squashes, bounces once, and melts into it as the island glows. About 1 second, then the page opens.
 * A tap skips to the page. With reduced motion there is no ball at all.
 * Registers itself as the home scene's trip (navigation/travel.ts) while the phone scene is open.
 */
export function usePhoneMemoryBall(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const host = root.current
    if (!host) return
    let cancel: (() => void) | null = null

    const play = (id: IslandId) =>
      new Promise<boolean>((resolve) => {
        if (prefersReducedMotion()) return resolve(true)
        const wrap = host.querySelector<HTMLElement>(`[data-phone-island="${id}"]`)
        const ball = wrap?.querySelector<HTMLElement>('.phone-ball')
        const flash = wrap?.querySelector<HTMLElement>('.memory-ball__flash')
        if (!wrap || !ball || !flash) return resolve(true)
        const r = ball.offsetWidth / 2

        let finished = false
        const finish = (open: boolean) => {
          if (finished) return
          finished = true
          tl.kill()
          window.removeEventListener('pointerdown', skip, true)
          cancel = null
          // Stay lit until the page replaces the scene; only reset if the trip was cancelled.
          if (!open) {
            ball.classList.remove('is-active')
            wrap.classList.remove('is-arriving')
            gsap.set([ball, flash], { clearProps: 'all' })
          }
          resolve(open)
        }
        const skip = (e: Event) => {
          e.preventDefault()
          e.stopPropagation()
          // The click that follows this tap must not land on the page that is about to open.
          const swallow = (c: Event) => {
            c.preventDefault()
            c.stopPropagation()
          }
          window.addEventListener('click', swallow, { capture: true, once: true })
          window.setTimeout(() => window.removeEventListener('click', swallow, true), 600)
          finish(true)
        }
        cancel = () => finish(false)

        ball.classList.add('is-active')
        gsap.set(ball, { y: -r * DROP_FROM, scaleX: 1, scaleY: 1, opacity: 0 })
        gsap.set(flash, { opacity: 0, scale: 0.6 })

        const tl = gsap.timeline({ onComplete: () => finish(true) })
        tl.to(ball, { opacity: 1, duration: 0.12 }, 0)
        tl.to(ball, { y: 0, duration: T.drop, ease: 'power2.in' }, 0)
        const land = T.drop
        tl.to(ball, { keyframes: { scaleX: [1, 1.2, 1], scaleY: [1, 0.78, 1] }, duration: 0.14, ease: 'power1.out' }, land)
        tl.to(ball, { y: -r * 0.8, duration: T.bounceUp, ease: 'power2.out' }, land)
        tl.to(ball, { y: 0, duration: T.bounceDown, ease: 'power2.in' }, land + T.bounceUp)
        tl.to(flash, { keyframes: { opacity: [0, 1, 0], scale: [0.6, 1.2, 1.5] }, duration: 0.4, ease: 'power1.out' }, land)
        tl.call(() => wrap.classList.add('is-arriving'), [], land)
        const arrive = land + T.bounceUp + T.bounceDown
        tl.to(ball, { scaleX: 0.4, scaleY: 0.4, opacity: 0, duration: T.arrive, ease: 'power1.in' }, arrive)

        // Skip on any tap. Added after this tap has finished, so it doesn't skip itself.
        window.setTimeout(() => {
          if (!finished) window.addEventListener('pointerdown', skip, true)
        }, 0)
      })

    setTravel(play)
    return () => {
      setTravel(null)
      cancel?.()
    }
  }, [root])
}

import { useEffect, useRef, type RefObject } from 'react'
import gsap from 'gsap'
import { MEMORY_BALL_START, type IslandId } from '../layout'
import { viewBoxToScreen, type SceneTransform } from '../viewport'
import { ISLAND_COLOURS } from '../islands/islandColours'
import { setTravel } from '../../navigation/travel'
import { prefersReducedMotion } from '../../navigation/motion'
import { BALL_SIZE, BALL_TIMING as T } from './memoryBallTiming'

type Ball = { x: number; y: number; sx: number; sy: number; opacity: number }

/**
 * Plays the memory ball when an island is chosen:
 * tube appears, ball drops and bounces on the platform, the island's line widens into a glass tube,
 * the ball travels through it, island glows. About 2.4 s (memoryBallTiming.ts).
 * Any click or key press skips to the page. With reduced motion there is no ball at all.
 * Registers itself as the home scene's trip (navigation/travel.ts) while the scene is open.
 */
export function useMemoryBall(root: RefObject<HTMLElement | null>, transform: SceneTransform) {
  // Positions depend on the window size; read the latest without re-registering.
  const transformRef = useRef(transform)
  useEffect(() => {
    transformRef.current = transform
  }, [transform])

  useEffect(() => {
    const el = root.current
    if (!el) return
    const host: HTMLElement = el
    let cancel: (() => void) | null = null

    const play = (id: IslandId) =>
      new Promise<boolean>((resolve) => {
        if (prefersReducedMotion()) return resolve(true)
        const layer = host.querySelector<HTMLElement>('[data-memory-ball]')
        const tubeLayer = host.querySelector<HTMLElement>('[data-memory-tube]')
        const ballEl = layer?.querySelector<HTMLElement>('.memory-ball')
        const tube = tubeLayer?.querySelector<HTMLElement>('.memory-tube')
        const flash = tubeLayer?.querySelector<HTMLElement>('.memory-ball__flash')
        const end = host.querySelector<HTMLElement>(`[data-island-line-end="${id}"]`)
        const wrap = host.querySelector<HTMLElement>(`[data-island-wrap="${id}"]`)
        const line = host.querySelector<HTMLElement>(`[data-island-line-group="${id}"]`)
        // The island's own line, which widens into a glass tube for the ball to travel in.
        const lineTube = line?.querySelector<HTMLElement>('.island-line__tube')
        if (!layer || !tubeLayer || !ballEl || !tube || !flash || !end || !lineTube) return resolve(true)
        const trail = [...layer.querySelectorAll<HTMLElement>('[data-ball-trail]')]

        const t = transformRef.current
        const s = t.scale
        const r = BALL_SIZE.radius * s
        const platform = viewBoxToScreen(MEMORY_BALL_START, t)
        const rest = { x: platform.x, y: platform.y - r }

        // Colour the ball for this island.
        const colours = ISLAND_COLOURS[id]
        host.style.setProperty('--ball-light', colours.light)
        host.style.setProperty('--ball-main', colours.main)
        host.style.setProperty('--ball-dark', colours.dark)

        const ball: Ball = { x: rest.x, y: -r * 3, sx: 1, sy: 1, opacity: 1 }
        const history: { x: number; y: number }[] = []
        const draw = () => {
          ballEl.style.transform = `translate3d(${(ball.x - r).toFixed(1)}px, ${(ball.y - r).toFixed(1)}px, 0) scale(${ball.sx.toFixed(3)}, ${ball.sy.toFixed(3)})`
          ballEl.style.opacity = ball.opacity.toFixed(2)
        }
        // Where the island's line ends right now (it bobs), relative to this layer.
        const target = () => {
          const a = end.getBoundingClientRect()
          const b = layer.getBoundingClientRect()
          return { x: a.left - b.left, y: a.top - b.top }
        }

        let finished = false
        const finish = (open: boolean) => {
          if (finished) return
          finished = true
          tl.kill()
          window.removeEventListener('pointerdown', skip, true)
          window.removeEventListener('keydown', skip, true)
          cancel = null
          // Stay lit until the page replaces the scene; only reset if the trip was cancelled.
          if (!open) {
            layer.classList.remove('is-active')
            tubeLayer.classList.remove('is-active')
            wrap?.classList.remove('is-arriving')
            line?.classList.remove('is-travelling')
            gsap.set(lineTube, { scaleY: 0, opacity: 0 })
          }
          resolve(open)
        }
        const skip = (e: Event) => {
          e.preventDefault()
          e.stopPropagation()
          // The click that follows this press must not land on the page that is about to open.
          const swallow = (c: Event) => {
            c.preventDefault()
            c.stopPropagation()
          }
          window.addEventListener('click', swallow, { capture: true, once: true })
          window.setTimeout(() => window.removeEventListener('click', swallow, true), 600)
          finish(true)
        }
        cancel = () => finish(false)

        layer.classList.add('is-active')
        tubeLayer.classList.add('is-active')
        draw()
        gsap.set(tube, { scaleY: 0, opacity: 1 })
        gsap.set(flash, { opacity: 0, scale: 0.6 })
        gsap.set(trail, { opacity: 0 })
        gsap.set(lineTube, { scaleY: 0, opacity: 0 })

        const tl = gsap.timeline({ onComplete: () => finish(true) })
        // 1. Tube grows up from the platform.
        tl.to(tube, { scaleY: 1, duration: T.tube, ease: 'power2.out' }, 0)
        // 2. Ball drops down the tube.
        tl.to(ball, { y: rest.y, duration: T.drop, ease: 'power2.in', onUpdate: draw }, T.tube)
        // 3. Lands: squash, small bounce, platform glow, the upright tube fades.
        const land = T.tube + T.drop
        tl.to(ball, { keyframes: { sx: [1, 1.18, 1], sy: [1, 0.8, 1] }, duration: 0.14, ease: 'power1.out', onUpdate: draw }, land)
        tl.to(ball, { y: rest.y - BALL_SIZE.bounce * s, duration: T.bounceUp, ease: 'power2.out', onUpdate: draw }, land)
        tl.to(ball, { y: rest.y, duration: T.bounceDown, ease: 'power2.in', onUpdate: draw }, land + T.bounceUp)
        tl.to(flash, { keyframes: { opacity: [0, 1, 0], scale: [0.6, 1.2, 1.5] }, duration: 0.45, ease: 'power1.out' }, land)
        tl.to(tube, { opacity: 0, duration: 0.3 }, land + 0.05)
        // 4. The island's line brightens and widens into a glass tube (it starts as thin as the line).
        const widen = land + T.bounceUp + T.bounceDown
        tl.call(() => line?.classList.add('is-travelling'), [], widen)
        tl.fromTo(lineTube, { scaleY: 0.04, opacity: 0.4 }, { scaleY: 1, opacity: 1, duration: T.lineTube, ease: 'back.out(1.4)' }, widen)
        // 5. Through the tube to the island: speeds up out of the platform, slows into the island.
        const leave = widen + T.lineTube
        const progress = { p: 0 }
        tl.to(
          progress,
          {
            p: 1,
            duration: T.travel,
            ease: 'power2.inOut',
            onStart: () => gsap.set(trail, { opacity: 1 }),
            onUpdate: () => {
              // Along the tube's middle (from the platform to the line end), easing in from where the ball sits.
              const to = target()
              const p = progress.p
              const settle = (1 - p) ** 3
              ball.x = platform.x + (to.x - platform.x) * p + (rest.x - platform.x) * settle
              ball.y = platform.y + (to.y - platform.y) * p + (rest.y - platform.y) * settle
              draw()
              history.unshift({ x: ball.x, y: ball.y })
              history.length = Math.min(history.length, trail.length * 2 + 1)
              trail.forEach((dot, i) => {
                const at = history[Math.min(history.length - 1, (i + 1) * 2)]
                dot.style.transform = `translate3d(${at.x.toFixed(1)}px, ${at.y.toFixed(1)}px, 0) scale(${(1 - i * 0.2).toFixed(2)})`
              })
            },
          },
          leave,
        )
        // 6. Arrives: the island glows, the ball melts into it and the tube shrinks back into the line.
        const arrive = leave + T.travel
        tl.call(() => wrap?.classList.add('is-arriving'), [], arrive)
        tl.to(trail, { opacity: 0, duration: 0.2 }, arrive)
        tl.to(ball, { sx: 0.4, sy: 0.4, opacity: 0, duration: T.arrive, ease: 'power1.in', onUpdate: draw }, arrive)
        tl.to(lineTube, { scaleY: 0.04, duration: T.arrive, ease: 'power2.in' }, arrive)
        tl.to(lineTube, { opacity: 0, duration: 0.12 }, arrive + T.arrive - 0.12)
        tl.call(() => line?.classList.remove('is-travelling'), [], arrive + T.arrive)

        // Skip on any click or key press. Added after this click has finished, so it doesn't skip itself.
        window.setTimeout(() => {
          if (finished) return
          window.addEventListener('pointerdown', skip, true)
          window.addEventListener('keydown', skip, true)
        }, 0)
      })

    setTravel(play)
    return () => {
      setTravel(null)
      cancel?.()
    }
  }, [root])
}

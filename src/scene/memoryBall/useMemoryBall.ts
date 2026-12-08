import { useEffect, useRef, type RefObject } from 'react'
import gsap from 'gsap'
import { MEMORY_BALL_START, type IslandId } from '../layout'
import { viewBoxToScreen, type SceneTransform } from '../viewport'
import { ISLAND_COLOURS } from '../islands/islandColours'
import { setTravel } from '../../navigation/travel'
import { prefersReducedMotion } from '../../navigation/motion'
import { BALL_SIZE, BALL_TIMING as T, TUBE_WIDTH } from './memoryBallTiming'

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
        const lineTube = layer?.querySelector<HTMLElement>('[data-line-tube]')
        const lineTubeFront = layer?.querySelector<HTMLElement>('[data-line-tube-front]')
        if (!layer || !tubeLayer || !ballEl || !tube || !flash || !end || !lineTube || !lineTubeFront) return resolve(true)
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

        // The line tube runs from the ball's resting point to the island's line end. It is sized once,
        // then follows the bobbing island with a transform (a slight stretch, never a resize).
        const tw = TUBE_WIDTH * s
        const start = target()
        const baseLength = Math.hypot(start.x - rest.x, start.y - rest.y) + tw
        const tubes = [lineTube, lineTubeFront]
        tubes.forEach((el) => {
          el.style.width = `${baseLength.toFixed(1)}px`
          el.style.transformOrigin = `${(tw / 2).toFixed(1)}px 50%`
        })
        const tubeState = { grow: 0, opacity: 0 }
        const drawTube = () => {
          const to = target()
          const length = Math.hypot(to.x - rest.x, to.y - rest.y) + tw
          const angle = Math.atan2(to.y - rest.y, to.x - rest.x)
          const transform = `translate3d(${(rest.x - tw / 2).toFixed(1)}px, ${(rest.y - tw / 2).toFixed(1)}px, 0) rotate(${angle.toFixed(4)}rad) scale(${(length / baseLength).toFixed(4)}, ${Math.max(tubeState.grow, 0.02).toFixed(3)})`
          tubes.forEach((el) => {
            el.style.transform = transform
            el.style.opacity = tubeState.opacity.toFixed(2)
          })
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
        drawTube()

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
        // 4. The island's line brightens and widens into a glass tube.
        const widen = land + T.bounceUp + T.bounceDown
        tl.call(() => line?.classList.add('is-travelling'), [], widen)
        tl.to(tubeState, { grow: 1, opacity: 1, duration: T.lineTube, ease: 'back.out(1.4)', onUpdate: drawTube }, widen)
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
              const to = target()
              ball.x = rest.x + (to.x - rest.x) * progress.p
              ball.y = rest.y + (to.y - rest.y) * progress.p
              draw()
              drawTube()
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
        // 6. Arrives: the island glows, the ball melts into it and the tube fades.
        const arrive = leave + T.travel
        tl.call(() => wrap?.classList.add('is-arriving'), [], arrive)
        tl.to(trail, { opacity: 0, duration: 0.2 }, arrive)
        tl.to(ball, { sx: 0.4, sy: 0.4, opacity: 0, duration: T.arrive, ease: 'power1.in', onUpdate: draw }, arrive)
        tl.to(tubeState, { opacity: 0, duration: T.arrive, ease: 'power1.in', onUpdate: drawTube }, arrive)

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

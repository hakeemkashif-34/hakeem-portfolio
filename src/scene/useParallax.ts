import { useEffect, useRef, type RefObject } from 'react'
import gsap from 'gsap'
import { PARALLAX } from './layout'
import type { IntroGate } from './intro/introGate'

/** Vertical parallax is this share of the horizontal. */
const VERTICAL_SHARE = 0.6

/**
 * Shifts each `[data-parallax]` layer a little with the mouse, by its own amount (in viewBox units).
 * The HTML labels carry the island amount, so they move with their islands.
 * Off with reduced motion, and until the opening sequence is done.
 */
export function useParallax(root: RefObject<HTMLElement | null>, scale: number, gate: IntroGate) {
  const scaleRef = useRef(scale)
  const renderRef = useRef<() => void>(() => {})

  useEffect(() => {
    scaleRef.current = scale
    renderRef.current()
  }, [scale])

  useEffect(() => {
    const el = root.current
    if (!el) return
    // Each layer is an HTML-level element, so this is a compositor-only CSS shift.
    const layers = Array.from(el.querySelectorAll<HTMLElement | SVGSVGElement>('[data-parallax]')).map((layer) => ({
      layer,
      amount: PARALLAX[layer.dataset.parallax as keyof typeof PARALLAX] ?? 0,
    }))
    const pos = { x: 0, y: 0 }

    // Snap to whole device pixels: fractional offsets force every layer to re-rasterize each frame.
    const snap = (px: number) => Math.round(px * window.devicePixelRatio) / window.devicePixelRatio
    const render = () => {
      const s = scaleRef.current
      layers.forEach(({ layer, amount }) => {
        layer.style.transform = `translate3d(${snap(pos.x * amount * s)}px, ${snap(pos.y * amount * VERTICAL_SHARE * s)}px, 0)`
      })
    }
    renderRef.current = render

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const onMove = (e: PointerEvent) => {
        if (!gate.isReady()) return
        gsap.to(pos, {
          x: -((e.clientX / window.innerWidth) * 2 - 1),
          y: -((e.clientY / window.innerHeight) * 2 - 1),
          duration: 1.2,
          ease: 'power3.out',
          overwrite: true,
          onUpdate: render,
        })
      }
      window.addEventListener('pointermove', onMove)
      return () => {
        window.removeEventListener('pointermove', onMove)
        gsap.killTweensOf(pos)
        pos.x = 0
        pos.y = 0
        render()
      }
    })

    return () => {
      mm.revert()
      renderRef.current = () => {}
    }
  }, [root, gate])
}

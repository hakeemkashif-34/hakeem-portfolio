import type { CSSProperties } from 'react'
import { palette as c } from './palette'
import { HORIZON_Y } from './layout'
import type { SceneTransform } from './viewport'

/** The sky is a CSS gradient on the scene itself: no layer of its own. Same stops as the old SVG sky. */
export function skyStyle(t: SceneTransform): CSSProperties {
  const at = (y: number) => `${(t.offsetY + y * t.scale).toFixed(0)}px`
  return {
    background: `linear-gradient(${c.skyTop} ${at(0)}, ${c.skyMid} ${at(HORIZON_Y * 0.6)}, ${c.skyHorizon} ${at(HORIZON_Y)})`,
    '--s': t.scale,
  } as CSSProperties
}

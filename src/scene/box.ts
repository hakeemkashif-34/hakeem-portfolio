import type { CSSProperties } from 'react'
import type { SceneTransform } from './viewport'

/** A rectangle in viewBox units. */
export type Box = { readonly x: number; readonly y: number; readonly w: number; readonly h: number }

/** Absolute screen position and size (px) of a viewBox box. */
export function boxStyle(box: Box, t: SceneTransform): CSSProperties {
  return {
    left: t.offsetX + box.x * t.scale,
    top: t.offsetY + box.y * t.scale,
    width: box.w * t.scale,
    height: box.h * t.scale,
  }
}

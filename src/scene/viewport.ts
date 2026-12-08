import { VIEW_HEIGHT, VIEW_WIDTH, type Point } from './layout'

/** How the viewBox maps onto the screen with preserveAspectRatio "xMidYMid slice". */
export type SceneTransform = {
  /** Screen pixels per viewBox unit. */
  readonly scale: number
  /** Screen position of viewBox (0, 0). Negative when that side is cropped. */
  readonly offsetX: number
  readonly offsetY: number
}

/** Slice fills the box and crops the overflow evenly on both sides. */
export function getSceneTransform(width: number, height: number): SceneTransform {
  const scale = Math.max(width / VIEW_WIDTH, height / VIEW_HEIGHT)
  return {
    scale,
    offsetX: (width - VIEW_WIDTH * scale) / 2,
    offsetY: (height - VIEW_HEIGHT * scale) / 2,
  }
}

/** Converts a viewBox point to screen pixels, relative to the scene's top-left corner. */
export function viewBoxToScreen(point: Point, t: SceneTransform): Point {
  return { x: t.offsetX + point.x * t.scale, y: t.offsetY + point.y * t.scale }
}

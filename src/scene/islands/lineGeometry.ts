import { MEMORY_BALL_START, type Point } from '../layout'
import { viewBoxToScreen, type SceneTransform } from '../viewport'

/** Screen geometry of a line from the memory ball start to a point: start (px), length (px) and angle (radians). */
export function lineFromStart(end: Point, t: SceneTransform) {
  const a = viewBoxToScreen(MEMORY_BALL_START, t)
  const dx = (end.x - MEMORY_BALL_START.x) * t.scale
  const dy = (end.y - MEMORY_BALL_START.y) * t.scale
  return { x: a.x, y: a.y, length: Math.hypot(dx, dy), angle: Math.atan2(dy, dx) }
}

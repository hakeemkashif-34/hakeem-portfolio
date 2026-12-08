import type { Point } from '../layout'

/**
 * The Projects island robot arm, in the island's own units. The arm is drawn in its rest pose
 * (idle/ProjectsIdle.tsx) and moved by turning 3 joints, worked out here from where the wrist should be.
 */
export const ARM = {
  shoulder: { x: -14, y: -24 },
  elbow: { x: -2, y: -102 },
  wrist: { x: 42, y: -66 },
} as const

/** The wrist sits this far above the centre of a held block. */
export const GRIP_OFFSET = { x: -1, y: -24.5 }

/** Block spots, top-left corners: where it is picked up, and on top of the stack where it is placed. */
export const PICKUP_BLOCK = { x: 8, y: -16 }
export const PLACED_BLOCK = { x: 37, y: -42 }
export const BLOCK_SIZE = 13

const dist = (a: Point, b: Point) => Math.hypot(b.x - a.x, b.y - a.y)
const angle = (a: Point, b: Point) => Math.atan2(b.y - a.y, b.x - a.x)

const UPPER = dist(ARM.shoulder, ARM.elbow)
const FORE = dist(ARM.elbow, ARM.wrist)
const UPPER_REST = angle(ARM.shoulder, ARM.elbow)
const FORE_REST = angle(ARM.elbow, ARM.wrist)

/** Wrist position that holds a block whose top-left corner is at `block`. */
export const wristFor = (block: Point, lift = 0): Point => ({
  x: block.x + BLOCK_SIZE / 2 + GRIP_OFFSET.x,
  y: block.y + BLOCK_SIZE / 2 + GRIP_OFFSET.y - lift,
})

/**
 * Joint turns (radians, from the rest pose) that put the wrist at `w`, elbow up.
 * Each is relative to the part it hangs from; the gripper always stays upright.
 */
export function armTurns(w: Point) {
  const reach = Math.min(Math.max(dist(ARM.shoulder, w), Math.abs(UPPER - FORE) + 0.01), UPPER + FORE - 0.01)
  const bend = Math.acos((UPPER * UPPER + reach * reach - FORE * FORE) / (2 * UPPER * reach))
  const upper = angle(ARM.shoulder, w) - bend
  const elbow = { x: ARM.shoulder.x + UPPER * Math.cos(upper), y: ARM.shoulder.y + UPPER * Math.sin(upper) }
  const fore = angle(elbow, w)
  return {
    upper: upper - UPPER_REST,
    fore: fore - upper - (FORE_REST - UPPER_REST),
    grip: -(fore - FORE_REST),
  }
}

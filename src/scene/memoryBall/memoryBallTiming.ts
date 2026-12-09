/** Memory ball timings, in seconds. Each step follows the last: about 2.4 s in total. */
export const BALL_TIMING = {
  /** The glass tube grows up from the platform. */
  tube: 0.25,
  /** The ball falls down the tube. */
  drop: 0.5,
  /** Lands: squash, a small bounce and the platform glow (bounceUp + bounceDown). */
  bounceUp: 0.13,
  bounceDown: 0.17,
  /** The island's line widens into a glass tube. */
  lineTube: 0.25,
  /** Through that tube to the island. */
  travel: 0.8,
  /** The island glows, the tube fades, then the page opens. */
  arrive: 0.3,
} as const

/** Ball radius and bounce height, in viewBox units. */
export const BALL_SIZE = { radius: 24, bounce: 18 } as const

/** Glass tube width, in viewBox units (the ball plus a little room). */
export const TUBE_WIDTH = BALL_SIZE.radius * 2 + 14

/** Sparkles that trail the ball along the line. */
export const TRAIL_LENGTH = 4

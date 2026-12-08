/** Memory ball timings, in seconds. About 1.7 s in total. */
export const BALL_TIMING = {
  /** The glass tube grows up from the platform. */
  tube: 0.15,
  /** The ball falls down the tube (starts while the tube is still growing). */
  dropDelay: 0.08,
  drop: 0.45,
  /** Small bounce on the platform. */
  bounceUp: 0.12,
  bounceDown: 0.13,
  /** Along the line to the island. */
  travel: 0.55,
  /** The island glows, then the page opens. */
  arrive: 0.3,
} as const

/** Ball radius and bounce height, in viewBox units. */
export const BALL_SIZE = { radius: 24, bounce: 18 } as const

/** Sparkles that trail the ball along the line. */
export const TRAIL_LENGTH = 4

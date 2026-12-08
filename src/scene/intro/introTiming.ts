// Opening sequence and title typing timings, in seconds. Tune the whole intro here.

export const INTRO_TIMING = {
  /** Dark scene holds before the first light leaves the platform. */
  hold: 1.0,
  /** One light's trip from the platform to an island's tip. */
  trip: 1.5,
  /** Gap between one light starting and the next. Trips overlap. */
  stagger: 0.6,
  /** How long an island takes to go from grey to full colour. */
  wake: 0.6,
  /** Pause after the last island wakes before night turns to day. */
  dayDelay: 0.2,
  /** Night to day colour change. */
  dayFade: 1.0,
  /** Prompt fade-in once it's daytime. */
  promptFade: 0.8,
} as const

export const TYPING = {
  /** Delay before the first letter. */
  start: 0.3,
  /** Time per letter. */
  letter: 0.14,
} as const

/** Spots shared by an island's art and its moving pieces (idle/), in the island's own units. */

/** About Me: where the basketball rests on the grass. */
export const BALL_REST = { x: 40, y: 10 }

/** Leadership: the megaphone, and its 2 sound lines (inner, outer) in the megaphone's own units. */
export const MEGAPHONE = { x: -96, y: 16 }
export const SOUND_LINES = ['M30,-18 q5,9 0,18', 'M36,-22 q7,13 0,26']

/** Leadership: the student with a raised hand (the waving arm is in idle/LeadershipIdle.tsx). */
export const STUDENT = { x: 40, y: -8, size: 0.95 }
/** The student's raised arm, in the figure's own units: shoulder to hand. */
export const STUDENT_ARM = { shoulder: { x: 4.5, y: -14 }, hand: { x: 7.5, y: -31 } }
/** Leadership: the video screen's stand, and its play button relative to it. */
export const VIDEO_SCREEN = { x: 98, y: -8 }
export const PLAY_BUTTON = { x: 0, y: -43, r: 10 }

/** Education: where the bell hangs in the bell tower, under the beam. */
export const BELL_PIVOT = { x: 0, y: -95 }

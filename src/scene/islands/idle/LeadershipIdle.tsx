import { palette as c } from '../../palette'
import IdlePart from './IdlePart'
import { MEGAPHONE, PLAY_BUTTON, SOUND_LINES, STUDENT, STUDENT_ARM, VIDEO_SCREEN } from '../idleSpots'

// Boxes around each sound line, in the megaphone's own units.
const BOXES = [
  { x: 28, y: -20, w: 9, h: 22 },
  { x: 34, y: -24, w: 11, h: 30 },
]

/** Where a point of the student figure lands on the island. */
const onStudent = (p: { x: number; y: number }) => ({ x: STUDENT.x + p.x * STUDENT.size, y: STUDENT.y + p.y * STUDENT.size })
const SHOULDER = onStudent(STUDENT_ARM.shoulder)
const HAND = onStudent(STUDENT_ARM.hand)

/** The centre of the play button, on the island. */
const PLAY = { x: VIDEO_SCREEN.x + PLAY_BUTTON.x, y: VIDEO_SCREEN.y + PLAY_BUTTON.y }
/** A mouse pointer, tip at (0, 0). */
const CURSOR = 'M0,0 L0,11 L3,8.2 L5.2,12.6 L7,11.8 L4.9,7.4 L8.6,7.2 Z'

/**
 * Leadership (useIslandIdle): the megaphone's 2 sound lines, the student's raised arm (it waves from the shoulder),
 * and a mouse pointer with a click pulse that shows on the video screen's play button.
 */
function LeadershipIdle({ s }: { s: number }) {
  const arm = { x: Math.min(SHOULDER.x, HAND.x) - 3, y: HAND.y - 3, w: Math.abs(HAND.x - SHOULDER.x) + 6, h: SHOULDER.y - HAND.y + 6 }
  return (
    <>
      {SOUND_LINES.map((d, i) => {
        const b = BOXES[i]
        return (
          <IdlePart key={d} s={s} box={{ x: MEGAPHONE.x + b.x, y: MEGAPHONE.y + b.y, w: b.w, h: b.h }} name="sound-line" hidden>
            <g transform={`translate(${MEGAPHONE.x} ${MEGAPHONE.y})`}>
              <path d={d} fill="none" stroke={c.gold} strokeWidth="4.5" strokeLinecap="round" opacity="0.45" />
              <path d={d} fill="none" stroke={c.stageLight} strokeWidth="2.4" strokeLinecap="round" />
            </g>
          </IdlePart>
        )
      })}

      <IdlePart s={s} box={arm} origin={SHOULDER} name="student-arm">
        <path d={`M${SHOULDER.x},${SHOULDER.y} L${HAND.x},${HAND.y}`} stroke={c.workMain} strokeWidth={3 * STUDENT.size} strokeLinecap="round" />
      </IdlePart>

      <IdlePart s={s} box={{ x: PLAY.x - 13, y: PLAY.y - 13, w: 26, h: 26 }} name="click-pulse" hidden>
        <circle cx={PLAY.x} cy={PLAY.y} r={11} fill="none" stroke={c.stageLight} strokeWidth="2" />
      </IdlePart>

      <IdlePart s={s} box={{ x: PLAY.x, y: PLAY.y, w: 10, h: 14 }} origin={PLAY} name="cursor" hidden>
        <path d={CURSOR} transform={`translate(${PLAY.x} ${PLAY.y})`} fill={c.cream} stroke={c.screen} strokeWidth="1" strokeLinejoin="round" />
      </IdlePart>
    </>
  )
}

export default LeadershipIdle

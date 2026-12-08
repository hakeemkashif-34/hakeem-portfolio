import { palette as c } from '../../palette'
import IdlePart from './IdlePart'
import { MEGAPHONE, SOUND_LINES } from '../idleSpots'

// Boxes around each sound line, in the megaphone's own units.
const BOXES = [
  { x: 28, y: -20, w: 9, h: 22 },
  { x: 34, y: -24, w: 11, h: 30 },
]

/** Leadership: the megaphone's 2 sound lines light up one at a time (useIslandIdle). */
function LeadershipIdle({ s }: { s: number }) {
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
    </>
  )
}

export default LeadershipIdle

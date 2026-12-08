import { palette as c } from '../../palette'
import IdlePart from './IdlePart'
import { STUDENT } from '../idleSpots'

/** Leadership: the student raises a hand now and then (useIslandIdle). Their right arm is drawn here, not in the art. */
function LeadershipIdle({ s }: { s: number }) {
  const { x, y, size } = STUDENT
  const shoulder = { x: x + 5 * size, y: y - 13 * size }
  const hand = { x: x + 8 * size, y: y - 4 * size }
  return (
    <IdlePart s={s} box={{ x: shoulder.x - 2, y: shoulder.y - 2, w: 6, h: 11 }} origin={shoulder} name="student-arm">
      <path d={`M${shoulder.x},${shoulder.y} L${hand.x},${hand.y}`} stroke={c.workMain} strokeWidth={3 * size} strokeLinecap="round" />
    </IdlePart>
  )
}

export default LeadershipIdle

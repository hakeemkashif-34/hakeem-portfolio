import { palette as c } from '../../palette'
import IdlePart from './IdlePart'
import { BELL_PIVOT as P } from '../idleSpots'

/** Bell size, so it fills the tower's opening with a little room to swing. */
const BELL_SCALE = 1.1

/** Education: the bell in the bell tower swings back and forth on hover (useIslandIdle). */
function EducationIdle({ s }: { s: number }) {
  return (
    <IdlePart s={s} box={{ x: P.x - 6.5, y: P.y, w: 13, h: 16 }} origin={P} name="bell">
      <g transform={`translate(${P.x} ${P.y}) scale(${BELL_SCALE}) translate(${-P.x} ${-P.y})`}>
        <path d={`M${P.x},${P.y} V${P.y + 2.4}`} stroke={c.goldDeep} strokeWidth="1.2" strokeLinecap="round" />
        <path
          d={`M${P.x - 4},${P.y + 10} Q${P.x - 4},${P.y + 2} ${P.x},${P.y + 2} Q${P.x + 4},${P.y + 2} ${P.x + 4},${P.y + 10} L${P.x + 5.5},${P.y + 11.5} H${P.x - 5.5} Z`}
          fill={c.gold}
          stroke={c.goldDeep}
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
        <circle cx={P.x} cy={P.y + 12.3} r="1.3" fill={c.goldDeep} />
      </g>
    </IdlePart>
  )
}

export default EducationIdle

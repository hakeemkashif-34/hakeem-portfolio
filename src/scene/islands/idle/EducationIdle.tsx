import { palette as c } from '../../palette'
import IdlePart from './IdlePart'
import { BELL_PIVOT as P } from '../idleSpots'

const BELL_SCALE = 1.4

/** Education: a small bell on its post swings back and forth (useIslandIdle). */
function EducationIdle({ s }: { s: number }) {
  return (
    <IdlePart s={s} box={{ x: P.x - 8.5, y: P.y - 1, w: 17, h: 20 }} origin={P} name="bell">
      <g transform={`translate(${P.x} ${P.y}) scale(${BELL_SCALE}) translate(${-P.x} ${-P.y})`}>
      <circle cx={P.x} cy={P.y + 1} r="1.3" fill="none" stroke={c.goldDeep} strokeWidth="1" />
      <path d={`M${P.x - 4},${P.y + 10} Q${P.x - 4},${P.y + 2} ${P.x},${P.y + 2} Q${P.x + 4},${P.y + 2} ${P.x + 4},${P.y + 10} L${P.x + 5.5},${P.y + 11.5} H${P.x - 5.5} Z`} fill={c.gold} stroke={c.goldDeep} strokeWidth="0.8" strokeLinejoin="round" />
      <path d={`M${P.x - 1.8},${P.y + 4} Q${P.x - 2.6},${P.y + 7} ${P.x - 2.4},${P.y + 9.5}`} stroke={c.cream} strokeWidth="0.9" strokeLinecap="round" fill="none" opacity="0.7" />
      <circle cx={P.x} cy={P.y + 12.3} r="1.3" fill={c.goldDeep} />
      </g>
    </IdlePart>
  )
}

export default EducationIdle

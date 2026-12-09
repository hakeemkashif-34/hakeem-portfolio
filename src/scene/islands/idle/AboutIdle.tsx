import { palette as c } from '../../palette'
import IdlePart from './IdlePart'
import { BALL_REST } from '../idleSpots'

/** About Me: one basketball shot through the hoop (useIslandIdle). */
function AboutIdle({ s }: { s: number }) {
  const r = 6.5
  return (
    <>
      <IdlePart s={s} box={{ x: BALL_REST.x - r, y: BALL_REST.y - r, w: r * 2, h: r * 2 }} name="basketball">
        <circle cx={BALL_REST.x} cy={BALL_REST.y} r={r} fill={c.backpack} />
        <g transform={`translate(${BALL_REST.x} ${BALL_REST.y})`}>
          <path d="M-6.5,0 H6.5 M0,-6.5 V6.5 M-4.6,-4.6 Q0,0 -4.6,4.6 M4.6,-4.6 Q0,0 4.6,4.6" fill="none" stroke={c.woodDark} strokeWidth="0.9" />
          <circle cx={-2} cy={-2.5} r="1.6" fill={c.cream} opacity="0.5" />
        </g>
      </IdlePart>

      {/* The front of the rim and the net, over the ball, so the ball drops through the hoop. */}
      <IdlePart s={s} box={{ x: 38, y: -80, w: 20, h: 14 }} origin={{ x: 48, y: -78 }} name="net">
        <path d="M40,-78 L41.5,-68 L54.5,-68 L56,-78" fill="none" stroke={c.cream} strokeWidth="1" />
        <path d="M44,-78 L45.5,-68 M48,-78 L48,-68 M52,-78 L50.5,-68 M41,-73 H55" fill="none" stroke={c.cream} strokeWidth="0.8" />
        <path d="M39,-78 A9,2.6 0 0 0 57,-78" fill="none" stroke={c.backpack} strokeWidth="2.2" />
      </IdlePart>
    </>
  )
}

export default AboutIdle

import { palette as c } from '../palette'

/**
 * stand: arms down. cheer: both arms up. point: the arm on the left side raised, pointing up and left.
 * ask: only the arm on the left side, down. The raised right arm is a separate layer that waves
 * (idle/LeadershipIdle.tsx), like a hand up to ask a question.
 */
export type FigurePose = 'stand' | 'cheer' | 'point' | 'ask'

type FigureProps = { x: number; y: number; fill: string; pose?: FigurePose; size?: number }

const ARMS: Record<FigurePose, string> = {
  stand: 'M-5,-13 L-8,-4 M5,-13 L8,-4',
  cheer: 'M-4,-13 L-10,-24 M4,-13 L10,-24',
  point: 'M-4,-13 L-15,-21 M5,-13 L8,-4',
  ask: 'M-5,-13 L-8,-4',
}

/** A small round-headed figure standing at (x, y). */
function Figure({ x, y, fill, pose = 'stand', size = 1 }: FigureProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d={ARMS[pose]} stroke={fill} strokeWidth="3" strokeLinecap="round" />
      <rect x={-5.5} y={-17} width={11} height={17} rx="5" fill={fill} />
      <circle cx="0" cy="-23" r="6" fill={c.cream} />
    </g>
  )
}

export default Figure

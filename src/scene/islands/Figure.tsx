import { palette as c } from '../palette'

type FigureProps = { x: number; y: number; fill: string; cheer?: boolean; size?: number }

/** A small round-headed figure standing at (x, y). */
function Figure({ x, y, fill, cheer = false, size = 1 }: FigureProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {cheer ? (
        <path d="M-4,-13 L-10,-24 M4,-13 L10,-24" stroke={fill} strokeWidth="3" strokeLinecap="round" />
      ) : (
        <path d="M-5,-13 L-8,-4 M5,-13 L8,-4" stroke={fill} strokeWidth="3" strokeLinecap="round" />
      )}
      <rect x={-5.5} y={-17} width={11} height={17} rx="5" fill={fill} />
      <circle cx="0" cy="-23" r="6" fill={c.cream} />
    </g>
  )
}

export default Figure

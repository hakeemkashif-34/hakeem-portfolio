import { palette as c } from '../palette'
import type { IslandSpec } from '../layout'
import IslandBase from './IslandBase'
import SmallTree from './SmallTree'

type FigureProps = { x: number; y: number; fill: string; cheer?: boolean }

/** A small round-headed figure standing at (x, y). */
function Figure({ x, y, fill, cheer = false }: FigureProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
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

// Podium steps: x, width, height, place (shown as 1 to 3 dots).
const STEPS = [
  { x: -60, w: 38, h: 26, place: 2, figure: c.metalLight },
  { x: -22, w: 44, h: 38, place: 1, figure: c.gold },
  { x: 22, w: 38, h: 18, place: 3, figure: c.wood },
]

const PODIUM_BASE = -6

const CONFETTI = [
  { x: -14, y: -80, fill: c.gold },
  { x: 12, y: -76, fill: c.codeBlue },
  { x: -32, y: -66, fill: c.leadershipDark },
  { x: 28, y: -62, fill: c.gold },
]

/** Pink and coral island: 3-step podium with figures, a flag, a video screen and a megaphone. */
function LeadershipIsland({ island }: { island: IslandSpec }) {
  return (
    <IslandBase id={island.id} width={island.width} depth={island.depth} seed={53}>
      {/* Flag on a pole */}
      <g>
        <rect x={-104} y={-94} width={3.5} height={86} rx="1.5" fill={c.metal} />
        <circle cx={-102.25} cy={-95} r="3" fill={c.gold} />
        <path d="M-100.5,-90 C-88,-96 -78,-84 -64,-90 L-64,-66 C-78,-60 -88,-72 -100.5,-66 Z" fill={c.leadershipDark} />
        <path d="M-100.5,-90 C-88,-96 -78,-84 -64,-90 L-64,-82 C-78,-76 -88,-88 -100.5,-82 Z" fill={c.cream} opacity="0.5" />
      </g>

      {/* Podium with 3 figures */}
      <g>
        {STEPS.map((s) => (
          <g key={s.place}>
            <rect x={s.x} y={PODIUM_BASE - s.h} width={s.w} height={s.h} rx="2" fill={s.place === 1 ? c.cream : c.leadershipLight} />
            <rect x={s.x} y={PODIUM_BASE - s.h} width={s.w} height={4} rx="2" fill={c.leadershipDark} />
            {Array.from({ length: s.place }, (_, i) => (
              <circle
                key={i}
                cx={s.x + s.w / 2 + (i - (s.place - 1) / 2) * 7}
                cy={PODIUM_BASE - s.h / 2 + 2}
                r="2.4"
                fill={c.leadershipDark}
              />
            ))}
            <Figure x={s.x + s.w / 2} y={PODIUM_BASE - s.h} fill={s.figure} cheer={s.place === 1} />
          </g>
        ))}
        {/* Confetti */}
        {CONFETTI.map((p) => (
          <rect key={p.x} x={p.x} y={p.y} width="4" height="2.4" rx="1" fill={p.fill} transform={`rotate(30 ${p.x} ${p.y})`} />
        ))}
      </g>

      {/* Screen on a stand with a play button */}
      <g transform="translate(96 -8)">
        <path d="M-8,0 L0,-24 L8,0" fill="none" stroke={c.metal} strokeWidth="2.6" strokeLinecap="round" />
        <rect x={-24} y={-60} width={48} height={34} rx="4" fill={c.screen} />
        <rect x={-21} y={-57} width={42} height={28} rx="2" fill={c.screenSoft} />
        <circle cx="0" cy="-43" r="10" fill="none" stroke={c.cream} strokeWidth="2" />
        <path d="M-3,-48.5 L5,-43 L-3,-37.5 Z" fill={c.cream} />
      </g>

      {/* Megaphone with sound waves */}
      <g transform="translate(-86 14)">
        <rect x={-4} y={-6} width={7} height={10} rx="2" fill={c.metal} />
        <path d="M0,-12 L22,-22 L22,4 L0,-4 Z" fill={c.leadershipDark} />
        <rect x={-6} y={-13} width={8} height={10} rx="2" fill={c.cream} />
        <ellipse cx={22} cy={-9} rx="3" ry="13" fill={c.cream} />
        <path d="M30,-18 q5,9 0,18 M36,-22 q7,13 0,26" fill="none" stroke={c.cream} strokeWidth="2" strokeLinecap="round" />
      </g>

      <SmallTree x={124} y={4} size={26} />
      <SmallTree x={52} y={20} size={20} />
    </IslandBase>
  )
}

export default LeadershipIsland

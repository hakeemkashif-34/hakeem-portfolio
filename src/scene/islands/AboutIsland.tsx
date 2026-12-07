import { palette as c } from '../palette'
import type { IslandSpec } from '../layout'
import IslandBase from './IslandBase'
import SmallTree from './SmallTree'

/** 5-point star path centred on (0, 0). */
function starPath(outer: number, inner: number) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 === 0 ? outer : inner
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    return `${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`
  })
  return `M${pts.join(' L')} Z`
}

const STAR = starPath(13, 5.6)

const BALLOONS = [
  { x: 58, y: -66, fill: c.signalRed },
  { x: 72, y: -78, fill: c.codeBlue },
  { x: 86, y: -62, fill: c.gold },
]

const FLOWERS = [
  { x: -62, y: 14, fill: c.codePink },
  { x: -52, y: 20, fill: c.cream },
  { x: 44, y: 18, fill: c.codePink },
  { x: 56, y: 12, fill: c.cream },
  { x: 92, y: 8, fill: c.signalRed },
]

/** Warm orange and gold island: house, star on a pole, trees, camera, balloons and a path. The most detailed island. */
function AboutIsland({ island }: { island: IslandSpec }) {
  return (
    <IslandBase id={island.id} width={island.width} depth={island.depth} seed={37}>
      {/* Back row trees */}
      <SmallTree x={-136} y={-6} size={34} />
      <SmallTree x={-122} y={-16} size={42} kind="pine" />
      <SmallTree x={114} y={-16} size={50} kind="pine" />
      <SmallTree x={142} y={-4} size={34} />

      {/* Star on a tall pole */}
      <g>
        <rect x={-102} y={-104} width={4} height={92} rx="1.5" fill={c.metal} />
        <circle className="island-twinkle" cx={-100} cy={-114} r={16} fill={c.gold} opacity="0.7" filter="url(#soft-glow)" />
        <path d={STAR} transform="translate(-100 -114)" fill={c.gold} stroke={c.goldDeep} strokeWidth="1.5" strokeLinejoin="round" />
      </g>

      {/* House */}
      <g>
        <rect x={12} y={-78} width={9} height={18} fill={c.woodDark} />
        <rect x={-40} y={-48} width={70} height={44} fill={c.cream} />
        <rect x={10} y={-48} width={20} height={44} fill={c.aboutLight} opacity="0.6" />
        <path d="M-48,-46 L-5,-86 L38,-46 Z" fill={c.signalRed} />
        <path d="M-5,-86 L38,-46 L28,-46 Z" fill={c.woodDark} opacity="0.35" />
        <rect x={-13} y={-28} width={15} height={24} rx="2" fill={c.wood} />
        <circle cx={-1} cy={-15} r="1.4" fill={c.gold} />
        {[-33, 11].map((x) => (
          <g key={x}>
            <rect x={x} y={-40} width={14} height={13} rx="1" fill={c.windowLit} stroke={c.woodDark} strokeWidth="1.5" />
            <path d={`M${x + 7},-40 V-27 M${x},-33.5 H${x + 14}`} stroke={c.woodDark} strokeWidth="1.2" />
          </g>
        ))}
      </g>

      {/* Balloons tied beside the house */}
      <g>
        {BALLOONS.map((b) => (
          <path key={b.x} d={`M38,-6 Q${(38 + b.x) / 2 + 4},${(b.y - 6) / 2} ${b.x},${b.y + 11}`} fill="none" stroke={c.metal} strokeWidth="0.9" />
        ))}
        {BALLOONS.map((b) => (
          <g key={b.x}>
            <ellipse cx={b.x} cy={b.y} rx={8.5} ry={10.5} fill={b.fill} />
            <ellipse cx={b.x - 3} cy={b.y - 4} rx={2.2} ry={3.2} fill={c.cream} opacity="0.6" />
          </g>
        ))}
      </g>

      {/* Path from the front edge to the door */}
      <g>
        <path d="M-13,-4 L1,-4 C4,10 20,18 26,35 L0,37 C-4,22 -16,10 -13,-4 Z" fill={c.aboutLight} />
        {[
          [-6, 2],
          [-2, 11],
          [6, 19],
          [12, 28],
        ].map(([x, y]) => (
          <ellipse key={y} cx={x} cy={y} rx={4} ry={2} fill={c.cream} opacity="0.9" />
        ))}
      </g>

      {/* Camera */}
      <g transform="translate(-104 8)">
        <rect x={-15} y={-18} width={30} height={20} rx="3.5" fill={c.screen} />
        <rect x={-9} y={-23} width={11} height={6} rx="1.5" fill={c.screen} />
        <circle cx={1} cy={-8} r={7.2} fill={c.metalLight} />
        <circle cx={1} cy={-8} r={4.2} fill={c.codeBlue} />
        <circle cx={-0.4} cy={-9.4} r={1.3} fill={c.cream} />
        <rect x={8} y={-16} width={4} height={3} rx="1" fill={c.gold} />
      </g>

      {/* Flowers and grass */}
      {FLOWERS.map((f) => (
        <g key={`${f.x},${f.y}`}>
          <line x1={f.x} y1={f.y} x2={f.x} y2={f.y - 6} stroke={c.leafDark} strokeWidth="1.2" />
          <circle cx={f.x} cy={f.y - 7} r="3" fill={f.fill} />
          <circle cx={f.x} cy={f.y - 7} r="1.1" fill={c.goldDeep} />
        </g>
      ))}
      {[
        [-80, 24],
        [-30, 28],
        [70, 24],
        [118, 14],
      ].map(([x, y]) => (
        <path key={x} d={`M${x - 4},${y} l2,-6 l2,6 l2,-7 l2,7`} fill="none" stroke={c.leafDark} strokeWidth="1.2" />
      ))}
    </IslandBase>
  )
}

export default AboutIsland

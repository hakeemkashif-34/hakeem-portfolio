import { palette as c } from '../palette'
import type { IslandSpec } from '../layout'
import IslandBase from './IslandBase'
import SmallTree from './SmallTree'
import Bush from './Bush'

/** 5-point star path centred on (0, 0). */
function starPath(outer: number, inner: number) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 === 0 ? outer : inner
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    return `${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`
  })
  return `M${pts.join(' L')} Z`
}

const STAR = starPath(12, 5.2)

const FLOWERS = [
  { x: 52, y: 22, fill: c.codePink },
  { x: 60, y: 18, fill: c.cream },
  { x: 68, y: 22, fill: c.signalRed },
  { x: 76, y: 17, fill: c.codePink },
  { x: 84, y: 20, fill: c.cream },
  { x: -36, y: 26, fill: c.codePink },
]

const FENCE_XS = [-128, -120, -112, -104, -96, -88]

/** Warm orange and gold island: house with a star pole, swing tree, kite, basketball hoop, mailbox, fence, picnic camera, garden and path. */
function AboutIsland({ island }: { island: IslandSpec }) {
  return (
    <IslandBase id={island.id} width={island.width} depth={island.depth} seed={37}>
      {/* Back trees */}
      <SmallTree x={-132} y={-8} size={40} kind="pine" />
      <SmallTree x={134} y={-6} size={42} kind="pine" />

      {/* Kite */}
      <g>
        <path d="M118,-104 Q104,-60 94,-34" fill="none" stroke={c.metal} strokeWidth="0.9" />
        <path d="M118,-124 L130,-108 L118,-96 L106,-108 Z" fill={c.codeBlue} />
        <path d="M118,-124 L118,-96 M106,-108 L130,-108" stroke={c.cream} strokeWidth="1" />
        <path d="M118,-96 q-4,6 0,10 q4,4 0,10" fill="none" stroke={c.signalRed} strokeWidth="1.4" />
      </g>

      {/* Star on a tall pole */}
      <g>
        <rect x={-82} y={-108} width={4} height={96} rx="1.5" fill={c.metal} />
        <circle className="island-twinkle" cx={-80} cy={-118} r={22} fill="url(#bulb-glow)" />
        <path d={STAR} transform="translate(-80 -118)" fill={c.gold} stroke={c.goldDeep} strokeWidth="1.5" strokeLinejoin="round" />
      </g>

      {/* House (centrepiece) */}
      <g>
        <rect x={10} y={-90} width={9} height={22} fill={c.woodDark} />
        <circle cx={18} cy={-98} r={4} fill={c.cream} opacity="0.6" />
        <circle cx={24} cy={-106} r={5} fill={c.cream} opacity="0.45" />
        <rect x={-46} y={-54} width={80} height={50} fill={c.cream} />
        <rect x={12} y={-54} width={22} height={50} fill={c.aboutLight} opacity="0.6" />
        <path d="M-54,-52 L-6,-98 L42,-52 Z" fill={c.roofRed} />
        <path d="M-6,-98 L42,-52 L30,-52 Z" fill={c.woodDark} opacity="0.3" />
        <circle cx={-6} cy={-68} r={6} fill={c.windowLit} stroke={c.woodDark} strokeWidth="1.5" />
        <rect x={-14} y={-30} width={16} height={26} rx="2" fill={c.wood} />
        <circle cx={-1} cy={-16} r="1.4" fill={c.gold} />
        {[-38, 14].map((x) => (
          <g key={x}>
            <rect x={x} y={-44} width={16} height={14} rx="1" fill={c.windowLit} stroke={c.woodDark} strokeWidth="1.5" />
            <path d={`M${x + 8},-44 V-30 M${x},-37 H${x + 16}`} stroke={c.woodDark} strokeWidth="1.2" />
          </g>
        ))}
      </g>

      {/* Tree with a swing */}
      <g>
        <SmallTree x={88} y={-4} size={64} />
        <path d="M88,-48 Q100,-50 108,-46" fill="none" stroke={c.trunk} strokeWidth="3" strokeLinecap="round" />
        <path d="M100,-48 V-18 M108,-46 V-18" stroke={c.metal} strokeWidth="1" />
        <rect x={97} y={-19} width={14} height={3} rx="1" fill={c.wood} />
      </g>

      {/* Basketball hoop beside the house, with a ball on the grass */}
      <g>
        <ellipse cx={56} cy={0} rx={8} ry={2.4} fill={c.woodDark} opacity="0.35" />
        <rect x={54} y={-80} width={4} height={80} rx="1.5" fill={c.metal} />
        <path d="M56,-80 L48,-80" stroke={c.metal} strokeWidth="3" strokeLinecap="round" />
        <rect x={34} y={-98} width={28} height={20} rx="2" fill={c.cream} stroke={c.metalLight} strokeWidth="1.5" />
        <rect x={42} y={-92} width={12} height={9} fill="none" stroke={c.signalRed} strokeWidth="1.6" />
        <path d="M40,-78 L41.5,-68 L54.5,-68 L56,-78" fill="none" stroke={c.cream} strokeWidth="1" />
        <path d="M44,-78 L45.5,-68 M48,-78 L48,-68 M52,-78 L50.5,-68 M41,-73 H55" fill="none" stroke={c.cream} strokeWidth="0.8" />
        <ellipse cx={48} cy={-78} rx={9} ry={2.6} fill="none" stroke={c.backpack} strokeWidth="2.2" />
        <g transform="translate(40 10)">
          <circle r="6.5" fill={c.backpack} />
          <path d="M-6.5,0 H6.5 M0,-6.5 V6.5 M-4.6,-4.6 Q0,0 -4.6,4.6 M4.6,-4.6 Q0,0 4.6,4.6" fill="none" stroke={c.woodDark} strokeWidth="0.9" />
          <circle cx={-2} cy={-2.5} r="1.6" fill={c.cream} opacity="0.5" />
        </g>
      </g>

      {/* Mailbox */}
      <g transform="translate(-62 8)">
        <rect x={-1.5} y={-18} width={3} height={18} fill={c.wood} />
        <path d="M-8,-18 V-26 A6,6 0 0 1 4,-26 V-18 Z" fill={c.workMain} />
        <rect x={4} y={-30} width={2} height={8} fill={c.signalRed} />
        <rect x={4} y={-30} width={6} height={4} fill={c.signalRed} />
      </g>

      {/* Picket fence */}
      <g>
        <rect x={-130} y={-4} width={46} height={3} fill={c.cream} />
        <rect x={-130} y={4} width={46} height={3} fill={c.cream} />
        {FENCE_XS.map((x) => (
          <path key={x} d={`M${x},12 V-6 L${x + 2.5},-10 L${x + 5},-6 V12 Z`} fill={c.cream} stroke={c.aboutDark} strokeWidth="0.6" />
        ))}
      </g>

      {/* Path from the front edge to the door */}
      <g>
        <path d="M-14,-4 L2,-4 C5,10 20,18 26,36 L0,38 C-4,22 -17,10 -14,-4 Z" fill={c.aboutLight} />
        {[
          [-6, 2],
          [-2, 11],
          [6, 20],
          [12, 30],
        ].map(([x, y]) => (
          <ellipse key={y} cx={x} cy={y} rx={4} ry={2} fill={c.cream} opacity="0.9" />
        ))}
      </g>

      {/* Picnic blanket with a camera */}
      <g>
        <path d="M-104,16 L-66,16 L-58,30 L-98,30 Z" fill={c.blanketRed} />
        <path d="M-94,16 L-88,30 M-80,16 L-74,30 M-102,22 L-64,22" stroke={c.cream} strokeWidth="1.4" opacity="0.8" />
        <g transform="translate(-82 22)">
          <rect x={-13} y={-16} width={26} height={17} rx="3" fill={c.screen} />
          <rect x={-8} y={-20} width={10} height={5} rx="1.5" fill={c.screen} />
          <circle cx={1} cy={-7.5} r={6} fill={c.metalLight} />
          <circle cx={1} cy={-7.5} r={3.4} fill={c.codeBlue} />
          <rect x={7} y={-14} width={4} height={3} rx="1" fill={c.gold} />
        </g>
      </g>

      {/* Bench */}
      <g transform="translate(118 12)">
        <rect x={-16} y={-12} width={32} height={3} rx="1" fill={c.wood} />
        <rect x={-16} y={-5} width={32} height={3} rx="1" fill={c.wood} />
        <rect x={-14} y={-2} width={2.5} height={8} fill={c.woodDark} />
        <rect x={11.5} y={-2} width={2.5} height={8} fill={c.woodDark} />
      </g>

      {/* Garden and grass */}
      {FLOWERS.map((fl) => (
        <g key={`${fl.x},${fl.y}`}>
          <line x1={fl.x} y1={fl.y} x2={fl.x} y2={fl.y - 6} stroke={c.leafDark} strokeWidth="1.2" />
          <circle cx={fl.x} cy={fl.y - 7} r="3" fill={fl.fill} />
          <circle cx={fl.x} cy={fl.y - 7} r="1.1" fill={c.goldDeep} />
        </g>
      ))}
      <Bush x={-36} y={8} size={10} />
      <Bush x={44} y={6} size={9} />
      {[
        [-120, 22],
        [-20, 30],
        [100, 24],
      ].map(([x, y]) => (
        <path key={x} d={`M${x - 4},${y} l2,-6 l2,6 l2,-7 l2,7`} fill="none" stroke={c.leafDark} strokeWidth="1.2" />
      ))}
    </IslandBase>
  )
}

export default AboutIsland

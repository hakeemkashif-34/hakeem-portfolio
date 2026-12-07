import { palette as c } from '../palette'
import type { IslandSpec } from '../layout'
import IslandBase from './IslandBase'
import SmallTree from './SmallTree'

const COLUMN_XS = [-27, -9, 9, 27]

const BOOKS = [
  { x: -96, y: 4, w: 38, fill: c.signalRed },
  { x: -92, y: -4, w: 32, fill: c.educationLight },
  { x: -95, y: -12, w: 35, fill: c.gold },
]

/** Indigo and periwinkle island: university building, graduation cap, books, globe and pencil. */
function EducationIsland({ island }: { island: IslandSpec }) {
  return (
    <IslandBase id={island.id} width={island.width} depth={island.depth} seed={71}>
      <SmallTree x={-104} y={-6} size={32} kind="pine" />
      <SmallTree x={112} y={-6} size={28} />

      {/* University building */}
      <g>
        <rect x={-48} y={-10} width={96} height={5} fill={c.educationLight} />
        <rect x={-44} y={-14} width={88} height={4} fill={c.cream} />
        <rect x={-40} y={-48} width={80} height={34} fill={c.educationLight} opacity="0.55" />
        <rect x={-6} y={-36} width={12} height={22} rx="1.5" fill={c.educationDark} />
        {COLUMN_XS.map((x) => (
          <g key={x}>
            <rect x={x - 4} y={-46} width={8} height={32} fill={c.cream} />
            <rect x={x - 5} y={-48} width={10} height={3} fill={c.cream} />
            <rect x={x + 1.5} y={-46} width={2.5} height={32} fill={c.educationLight} opacity="0.7" />
          </g>
        ))}
        <rect x={-44} y={-54} width={88} height={6} fill={c.cream} />
        <path d="M-48,-54 L0,-78 L48,-54 Z" fill={c.educationDark} />
        <path d="M-36,-57 L0,-73 L36,-57 Z" fill={c.educationMain} />
        <circle cx="0" cy="-63" r="4" fill={c.windowLit} />
      </g>

      {/* Graduation cap floating above */}
      <g>
        <path d="M-12,-93 L-12,-84 Q0,-79 12,-84 L12,-93 Z" fill={c.screen} />
        <path d="M-24,-96 L0,-105 L24,-96 L0,-87 Z" fill={c.screen} />
        <path d="M-24,-96 L0,-105 L4,-103.5 L-19,-95 Z" fill={c.educationMain} opacity="0.5" />
        <path d="M0,-96 L17,-93 L17,-81" fill="none" stroke={c.gold} strokeWidth="1.6" />
        <circle cx="0" cy="-96" r="1.8" fill={c.gold} />
        <path d="M15,-82 L17,-75 L19,-82 Z" fill={c.gold} />
      </g>

      {/* Stack of books */}
      <g>
        {BOOKS.map((b) => (
          <g key={b.y}>
            <rect x={b.x} y={b.y} width={b.w} height={8} rx="1.5" fill={b.fill} />
            <rect x={b.x + b.w - 5} y={b.y + 1} width={4} height={6} fill={c.cream} />
            <rect x={b.x + 5} y={b.y + 3} width={b.w * 0.4} height={2} rx="1" fill={c.cream} opacity="0.7" />
          </g>
        ))}
      </g>

      {/* Globe on a stand */}
      <g transform="translate(80 10)">
        <ellipse cx="0" cy="0" rx="12" ry="3.5" fill={c.woodDark} />
        <rect x={-1.5} y={-10} width={3} height={10} fill={c.wood} />
        <circle cx="0" cy="-28" r="16" fill={c.codeBlue} />
        <path d="M-10,-38 q6,-4 10,2 q-2,6 -8,5 q-4,4 -6,0 Z" fill={c.leaf} />
        <path d="M2,-24 q8,-4 11,3 q-3,8 -9,7 q-4,-4 -2,-10 Z" fill={c.leaf} />
        <path d="M-13,-21 q4,1 4,5 q-3,1 -5,-2 Z" fill={c.leaf} />
        <ellipse cx="-5" cy="-34" rx="4" ry="2.5" fill={c.cream} opacity="0.5" />
        <path d="M-12.9,-12.7 A20,20 0 0 1 -6.8,-46.8" fill="none" stroke={c.metal} strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Pencil lying on the surface */}
      <g transform="translate(10 17) rotate(-8)">
        <rect x={-8} y={-3.5} width={7} height={7} rx="1.5" fill={c.codePink} />
        <rect x={-2} y={-3.5} width={4} height={7} fill={c.metalLight} />
        <rect x={2} y={-3.5} width={44} height={7} fill={c.gold} />
        <rect x={2} y={-3.5} width={44} height={2.3} fill={c.cream} opacity="0.45" />
        <path d="M46,-3.5 L57,0 L46,3.5 Z" fill={c.aboutLight} />
        <path d="M53,-1 L57,0 L53,1 Z" fill={c.screen} />
      </g>
    </IslandBase>
  )
}

export default EducationIsland

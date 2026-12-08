import { palette as c } from '../palette'
import type { IslandSpec } from '../layout'
import IslandBase from './IslandBase'
import SmallTree from './SmallTree'
import { BELL_PIVOT } from './idleSpots'

const COLUMN_XS = [-27, -9, 9, 27]

const BOOKS = [
  { x: -66, y: 11, w: 34, fill: c.signalRed },
  { x: -62, y: 4, w: 28, fill: c.educationLight },
  { x: -65, y: -3, w: 31, fill: c.gold },
]

const SHELF_BOOKS = [c.signalRed, c.gold, c.codeBlue, c.projectsMain, c.codePink, c.educationLight]

/** Indigo and periwinkle island: university with a clock tower, graduation cap on a stand by the steps, bookshelf, chalkboard, telescope, globe, books, pencil and backpack. */
function EducationIsland({ island }: { island: IslandSpec }) {
  return (
    <IslandBase id={island.id} width={island.width} depth={island.depth} seed={71}>
      <SmallTree x={120} y={-6} size={24} kind="pine" />

      {/* Bookshelf */}
      <g transform="translate(-112 -10)">
        <rect x={0} y={-42} width={30} height={42} rx="2" fill={c.woodDark} />
        {[0, 1, 2].map((r) =>
          SHELF_BOOKS.map((fill, i) => (
            <rect key={`${r}-${i}`} x={3 + i * 4} y={-39 + r * 13} width={3.4} height={10 - ((i + r) % 3)} fill={fill} />
          )),
        )}
      </g>

      {/* University with a clock tower (centrepiece) */}
      <g>
        <rect x={-12} y={-104} width={24} height={50} fill={c.cream} />
        <rect x={4} y={-104} width={8} height={50} fill={c.educationLight} opacity="0.6" />
        <path d="M-15,-104 L0,-130 L15,-104 Z" fill={c.educationDark} />
        <circle cx="0" cy="-88" r="8.5" fill={c.cream} stroke={c.educationDark} strokeWidth="2" />
        <path d="M0,-88 V-94 M0,-88 L4,-86" stroke={c.screen} strokeWidth="1.4" strokeLinecap="round" />
        <rect x={-4} y={-74} width={8} height={10} rx="4" fill={c.windowLit} />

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
        <path d="M-48,-54 L0,-76 L48,-54 Z" fill={c.educationDark} />
        <path d="M-36,-57 L0,-72 L36,-57 Z" fill={c.educationMain} />
      </g>

      {/* Bell post beside the building (the bell itself is in idle/EducationIdle.tsx) */}
      <g>
        <rect x={BELL_PIVOT.x - 1.5} y={BELL_PIVOT.y - 4} width={3} height={42} rx="1" fill={c.wood} />
        <rect x={BELL_PIVOT.x - 9} y={BELL_PIVOT.y - 3} width={18} height={2.6} rx="1" fill={c.woodDark} />
        <path d={`M${BELL_PIVOT.x - 11},${BELL_PIVOT.y - 3} L${BELL_PIVOT.x},${BELL_PIVOT.y - 11} L${BELL_PIVOT.x + 11},${BELL_PIVOT.y - 3} Z`} fill={c.educationDark} />
      </g>

      {/* Telescope on a tripod */}
      <g transform="translate(96 -8)">
        <path d="M0,-18 L-7,0 M0,-18 L7,0 M0,-18 L0,0" stroke={c.metal} strokeWidth="1.8" strokeLinecap="round" />
        <g transform="rotate(-32 0 -20)">
          <rect x={-14} y={-25} width={30} height={8} rx="3" fill={c.educationDark} />
          <rect x={14} y={-26} width={6} height={10} rx="2" fill={c.metalLight} />
          <rect x={-18} y={-23.5} width={5} height={5} rx="1" fill={c.metal} />
        </g>
      </g>

      {/* Chalkboard on an easel */}
      <g transform="translate(-86 8)">
        <path d="M-10,0 L-4,-34 M10,0 L4,-34" stroke={c.wood} strokeWidth="2.4" strokeLinecap="round" />
        <rect x={-16} y={-34} width={32} height={22} rx="1.5" fill={c.chalk} stroke={c.wood} strokeWidth="2" />
        <path d="M-11,-27 H1 M-11,-21 H6 M5,-28 l4,4 M9,-28 l-4,4" stroke={c.cream} strokeWidth="1.3" strokeLinecap="round" opacity="0.85" />
      </g>

      {/* Graduation cap on a small display stand by the front steps */}
      <g transform="translate(60 8)">
        <ellipse cx={0} cy={0} rx={10} ry={2.6} fill={c.educationDark} opacity="0.35" />
        <rect x={-9} y={-4} width={18} height={4} rx="1" fill={c.educationDark} />
        <rect x={-5} y={-24} width={10} height={20} fill={c.cream} />
        <rect x={1.5} y={-24} width={3.5} height={20} fill={c.educationLight} opacity="0.7" />
        <rect x={-8} y={-27} width={16} height={4} rx="1" fill={c.educationDark} />
        <g transform="translate(0 -33) scale(0.82)">
          <path d="M-11,3 L-11,11 Q0,16 11,11 L11,3 Z" fill={c.screen} />
          <path d="M-22,0 L0,-8 L22,0 L0,8 Z" fill={c.screen} />
          <path d="M-22,0 L0,-8 L4,-6.5 L-17,1 Z" fill={c.educationMain} opacity="0.5" />
          <path d="M0,0 L16,3 L16,14" fill="none" stroke={c.gold} strokeWidth="1.6" />
          <circle cx="0" cy="0" r="1.8" fill={c.gold} />
          <path d="M14,13 L16,20 L18,13 Z" fill={c.gold} />
        </g>
      </g>

      {/* Globe on a stand */}
      <g transform="translate(88 16)">
        <ellipse cx="0" cy="0" rx="10" ry="3" fill={c.woodDark} />
        <rect x={-1.5} y={-8} width={3} height={8} fill={c.wood} />
        <circle cx="0" cy="-22" r="13" fill={c.codeBlue} />
        <path d="M-8,-30 q5,-3 8,2 q-2,5 -7,4 q-3,3 -5,0 Z" fill={c.leaf} />
        <path d="M2,-19 q6,-3 9,2 q-2,7 -7,6 q-3,-3 -2,-8 Z" fill={c.leaf} />
        <ellipse cx="-4" cy="-27" rx="3.4" ry="2" fill={c.cream} opacity="0.5" />
        <path d="M-10.4,-9.7 A16,16 0 0 1 -5.5,-37" fill="none" stroke={c.metal} strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Front: books, pencil, backpack */}
      <g>
        {BOOKS.map((b) => (
          <g key={b.y}>
            <rect x={b.x} y={b.y} width={b.w} height={7} rx="1.5" fill={b.fill} />
            <rect x={b.x + b.w - 5} y={b.y + 1} width={4} height={5} fill={c.cream} />
            <rect x={b.x + 5} y={b.y + 2.5} width={b.w * 0.4} height={2} rx="1" fill={c.cream} opacity="0.7" />
          </g>
        ))}
      </g>
      <g transform="translate(-20 22) rotate(-6)">
        <rect x={-8} y={-3.5} width={7} height={7} rx="1.5" fill={c.codePink} />
        <rect x={-2} y={-3.5} width={4} height={7} fill={c.metalLight} />
        <rect x={2} y={-3.5} width={40} height={7} fill={c.gold} />
        <rect x={2} y={-3.5} width={40} height={2.3} fill={c.cream} opacity="0.45" />
        <path d="M42,-3.5 L52,0 L42,3.5 Z" fill={c.aboutLight} />
        <path d="M49,-1 L52,0 L49,1 Z" fill={c.screen} />
      </g>
      <g transform="translate(44 22)">
        <rect x={-10} y={-22} width={20} height={22} rx="6" fill={c.backpack} />
        <rect x={-7} y={-12} width={14} height={9} rx="2.5" fill={c.blanketRed} />
        <path d="M-5,-22 Q0,-30 5,-22" fill="none" stroke={c.blanketRed} strokeWidth="2.4" />
      </g>
    </IslandBase>
  )
}

export default EducationIsland

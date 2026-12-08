import { palette as c } from '../palette'
import type { IslandSpec } from '../layout'
import IslandBase from './IslandBase'
import Bush from './Bush'

// Rows of "code" on the laptop: indent, length, colour.
const CODE_ROWS: [number, number, string][] = [
  [0, 14, c.codePink],
  [4, 18, c.codeBlue],
  [4, 10, c.codeGold],
  [8, 14, c.codeMint],
  [0, 8, c.codeBlue],
]

// Building blocks the robot arm is stacking: x, y (top-left), colour.
const STACK = [
  { x: 30, y: -16, fill: c.codeBlue },
  { x: 44, y: -16, fill: c.codePink },
  { x: 37, y: -29, fill: c.codeGold },
]

/** A small building block with a lighter top edge. */
function Block({ x, y, fill, size = 13 }: { x: number; y: number; fill: string; size?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={size} height={size} rx="2" fill={fill} />
      <rect x={x} y={y} width={size} height={size * 0.28} rx="2" fill={c.cream} opacity="0.45" />
      <circle cx={x + size * 0.3} cy={y - 1} r={size * 0.12} fill={fill} />
      <circle cx={x + size * 0.7} cy={y - 1} r={size * 0.12} fill={fill} />
    </g>
  )
}

/**
 * Green and teal island, all about building. Centrepiece: a robot arm stacking building blocks.
 * Around it: a workbench with a laptop and a tool board, a 3D printer, the PrayerFit phone,
 * and the spotr dumbbell and camera.
 */
function ProjectsIsland({ island }: { island: IslandSpec }) {
  return (
    <IslandBase id={island.id} width={island.width} depth={island.depth} seed={23}>
      {/* Tool board with a hammer, wrench and saw */}
      <g>
        <rect x={-124} y={-86} width={62} height={44} rx="3" fill={c.wood} />
        <rect x={-121} y={-83} width={56} height={38} rx="2" fill={c.woodDark} opacity="0.35" />
        {Array.from({ length: 12 }, (_, i) => (
          <circle key={i} cx={-116 + (i % 6) * 9.5} cy={-78 + Math.floor(i / 6) * 28} r="1" fill={c.woodDark} />
        ))}
        {/* Hammer */}
        <rect x={-114} y={-76} width={3.4} height={26} rx="1.5" fill={c.woodDark} />
        <rect x={-120} y={-80} width={15} height={7} rx="1.5" fill={c.metal} />
        {/* Wrench */}
        <g transform="rotate(12 -92 -64)">
          <rect x={-94} y={-74} width={4} height={24} rx="2" fill={c.metalLight} />
          <path d="M-98,-78 a6,6 0 1 0 12,0 l-3,0 l0,3 l-6,0 l0,-3 Z" fill={c.metalLight} />
        </g>
        {/* Saw */}
        <path d="M-82,-74 L-68,-74 L-68,-58 L-82,-62 Z" fill={c.metalLight} />
        <path d="M-82,-62 l2,2 l2,-1.5 l2,2 l2,-1.5 l2,2 l2,-1.5 l2,2 l2,-1.5" fill="none" stroke={c.metal} strokeWidth="1" />
        <rect x={-72} y={-80} width={7} height={10} rx="2" fill={c.signalRed} />
      </g>

      {/* Workbench with an open laptop */}
      <g>
        <rect x={-128} y={-30} width={72} height={6} rx="2" fill={c.wood} />
        <rect x={-128} y={-24} width={72} height={3} fill={c.woodDark} />
        <rect x={-124} y={-21} width={4} height={20} fill={c.woodDark} />
        <rect x={-64} y={-21} width={4} height={20} fill={c.woodDark} />
        <rect x={-124} y={-10} width={64} height={3} fill={c.woodDark} opacity="0.7" />
        <g transform="translate(-112 -30)">
          <rect x={0} y={-30} width={40} height={28} rx="3" fill={c.screen} />
          <rect x={3} y={-27} width={34} height={22} rx="1.5" fill={c.screenInner} />
          {CODE_ROWS.map(([indent, len, colour], i) => (
            <rect key={i} x={6 + indent} y={-25 + i * 4} width={len} height={2.2} rx="1" fill={colour} />
          ))}
          <path d="M-4,-2 L44,-2 L46,1 L-6,1 Z" fill={c.metalLight} />
        </g>
      </g>

      {/* Robot arm stacking blocks (centrepiece) */}
      <g>
        {STACK.map((b) => (
          <Block key={`${b.x},${b.y}`} {...b} />
        ))}
        <ellipse cx={-14} cy={-6} rx={22} ry={6} fill={c.projectsDark} />
        <rect x={-26} y={-22} width={24} height={16} rx="4" fill={c.metal} />
        <rect x={-26} y={-22} width={24} height={5} rx="2.5" fill={c.metalLight} opacity="0.6" />
        {/* Upper arm and forearm */}
        <path d="M-14,-24 L-2,-102" stroke={c.projectsMain} strokeWidth="13" strokeLinecap="round" />
        <path d="M-14,-24 L-2,-102" stroke={c.projectsLight} strokeWidth="4" strokeLinecap="round" opacity="0.7" transform="translate(-3 0)" />
        <path d="M-2,-102 L42,-66" stroke={c.projectsMain} strokeWidth="11" strokeLinecap="round" />
        <path d="M-2,-102 L42,-66" stroke={c.projectsLight} strokeWidth="3.5" strokeLinecap="round" opacity="0.7" transform="translate(0 -3)" />
        {/* Joints */}
        <circle cx={-14} cy={-24} r="9" fill={c.screen} />
        <circle cx={-14} cy={-24} r="4" fill={c.codeGold} />
        <circle cx={-2} cy={-102} r="9" fill={c.screen} />
        <circle cx={-2} cy={-102} r="4" fill={c.codeGold} />
        <circle className="island-blink" cx={-2} cy={-102} r="1.6" fill={c.signalRed} />
        {/* Wrist, gripper and the block it is placing */}
        <circle cx={42} cy={-66} r="7" fill={c.screen} />
        <rect x={39} y={-62} width={6} height={9} fill={c.metal} />
        <path d="M34,-53 H52 M34,-53 V-44 M52,-53 V-44" stroke={c.metal} strokeWidth="3.2" strokeLinecap="round" fill="none" />
        <Block x={36.5} y={-48} fill={c.projectsLight} size={13} />
      </g>

      {/* 3D printer printing a block */}
      <g transform="translate(70 -8)">
        <rect x={0} y={-62} width={46} height={62} rx="3" fill={c.screen} />
        <rect x={4} y={-56} width={38} height={46} rx="2" fill={c.screenNight} />
        <rect x={4} y={-46} width={38} height={3} fill={c.metal} />
        <rect x={18} y={-49} width={10} height={9} rx="1.5" fill={c.metalLight} />
        <path d="M21,-40 L23,-35 L25,-40 Z" fill={c.goldDeep} />
        <rect x={15} y={-26} width={16} height={12} rx="1.5" fill={c.codeMint} />
        <rect x={15} y={-26} width={16} height={3} fill={c.projectsLight} />
        <rect x={6} y={-12} width={34} height={3} rx="1" fill={c.metal} />
        <circle className="island-blink" cx={38} cy={-4} r="1.6" fill={c.codeMint} />
        <rect x={6} y={-6} width={22} height={3} rx="1.5" fill={c.screenGlow} opacity="0.7" />
        {/* Filament spool on top */}
        <circle cx={23} cy={-68} r="8" fill={c.codePink} />
        <circle cx={23} cy={-68} r="3" fill={c.screen} />
      </g>

      {/* Phone with a small calendar and a crescent moon (PrayerFit), on a stand */}
      <g transform="translate(96 -24) scale(0.78)">
        <path d="M4,58 L15,48 L26,58" fill="none" stroke={c.metal} strokeWidth="3" strokeLinecap="round" />
        <rect x={0} y={0} width={30} height={52} rx="6" fill={c.screen} />
        <rect x={3} y={6} width={24} height={38} rx="2" fill={c.screenNight} />
        <circle cx={17} cy={15} r={6} fill={c.gold} />
        <circle cx={20} cy={13} r={5.4} fill={c.screenNight} />
        {Array.from({ length: 9 }, (_, i) => (
          <rect
            key={i}
            x={5.5 + (i % 3) * 6.8}
            y={25 + Math.floor(i / 3) * 6}
            width={5}
            height={4.4}
            rx="0.8"
            fill={i === 4 ? c.gold : c.projectsLight}
            opacity={i === 4 ? 1 : 0.8}
          />
        ))}
      </g>

      {/* Dumbbell beside a camera on a stand (spotr) */}
      <g transform="translate(-106 20)">
        <rect x={-2} y={-2} width={34} height={4} rx="2" fill={c.metalLight} />
        <rect x={-4} y={-10} width={7} height={20} rx="2" fill={c.metal} />
        <rect x={3} y={-7} width={4} height={14} rx="1.5" fill={c.metal} />
        <rect x={23} y={-7} width={4} height={14} rx="1.5" fill={c.metal} />
        <rect x={27} y={-10} width={7} height={20} rx="2" fill={c.metal} />
      </g>
      <g transform="translate(-56 20)">
        <path d="M0,-18 L-9,0 M0,-18 L9,0 M0,-18 L0,0" stroke={c.metal} strokeWidth="2.2" strokeLinecap="round" />
        <rect x={-13} y={-34} width={26} height={17} rx="3" fill={c.screen} />
        <rect x={-6} y={-38} width={10} height={5} rx="1.5" fill={c.screen} />
        <circle cx={1} cy={-25.5} r={6} fill={c.metalLight} />
        <circle cx={1} cy={-25.5} r={3.4} fill={c.codeBlue} />
        <circle className="island-blink" cx={-9} cy={-30} r={1.6} fill={c.signalRed} />
      </g>

      {/* Loose blocks at the front */}
      <Block x={-16} y={12} fill={c.codeGold} size={11} />
      <Block x={-2} y={14} fill={c.codeMint} size={11} />
      <Bush x={30} y={20} size={10} />
      <Bush x={64} y={18} size={9} />
    </IslandBase>
  )
}

export default ProjectsIsland

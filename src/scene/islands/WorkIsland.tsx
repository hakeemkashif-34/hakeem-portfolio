import { palette as c } from '../palette'
import type { IslandSpec } from '../layout'
import IslandBase from './IslandBase'
import SmallTree from './SmallTree'
import Bush from './Bush'

// Rows of "code" on a monitor: indent, length, colour.
type CodeRow = [number, number, string]

const LEFT_CODE: CodeRow[] = [
  [0, 16, c.codePink],
  [4, 20, c.codeBlue],
  [4, 12, c.codeGold],
  [8, 16, c.codeMint],
  [4, 10, c.codeBlue],
  [0, 8, c.codePink],
]

const RIGHT_CODE: CodeRow[] = [
  [0, 12, c.codeGold],
  [4, 22, c.codeMint],
  [8, 14, c.codePink],
  [8, 18, c.codeBlue],
  [4, 8, c.codeGold],
  [0, 14, c.codeMint],
]

/** A monitor on a stand, with code on the screen. (x, y) is the bottom of the stand, on the desk. */
function Monitor({ x, y, code }: { x: number; y: number; code: CodeRow[] }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-3} y={-8} width={6} height={8} fill={c.metal} />
      <rect x={-9} y={-2} width={18} height={2.5} rx="1" fill={c.metal} />
      <rect x={-19} y={-36} width={38} height={29} rx="3" fill={c.screen} />
      <rect x={-16.5} y={-33.5} width={33} height={24} rx="1.5" fill={c.screenInner} />
      {code.map(([indent, len, colour], i) => (
        <rect key={i} x={-14 + indent} y={-31 + i * 3.6} width={len} height={2} rx="1" fill={colour} />
      ))}
    </g>
  )
}

/** A server cabinet with blinking status lights. (x, base) is its bottom-left corner. */
function ServerRack({ x, base, height }: { x: number; base: number; height: number }) {
  const units = Math.floor((height - 6) / 9)
  return (
    <g>
      <rect x={x + 24} y={base - height + 4} width={6} height={height - 4} fill={c.workDark} />
      <rect x={x} y={base - height} width={24} height={height} rx="2.5" fill={c.screen} />
      {Array.from({ length: units }, (_, u) => (
        <g key={u}>
          <rect x={x + 3} y={base - height + 4 + u * 9} width={18} height={7} rx="1" fill={c.screenNight} />
          <circle className={u % 2 ? 'island-blink' : undefined} cx={x + 6.5} cy={base - height + 7.5 + u * 9} r="1.4" fill={u % 3 === 1 ? c.codeGold : c.codeMint} />
          <rect x={x + 10} y={base - height + 6.5 + u * 9} width={9} height={2} rx="1" fill={c.workLight} opacity="0.55" />
        </g>
      ))}
    </g>
  )
}

/** A glass office tower with a shaded side, rows of windows and a blinking antenna. */
function GlassTower({ x, base, width, height }: { x: number; base: number; width: number; height: number }) {
  const top = base - height
  const rows = 10
  const cellH = (height - 14) / rows
  return (
    <g>
      <path d={`M${x + width},${top} L${x + width + 11},${top + 5} L${x + width + 11},${base} L${x + width},${base} Z`} fill={c.workDark} />
      <rect x={x} y={top} width={width} height={height} fill="url(#glass-gradient)" />
      <rect x={x} y={top} width={width * 0.18} height={height} fill={c.workLight} opacity="0.45" />
      {Array.from({ length: rows * 3 }, (_, i) => {
        const r = Math.floor(i / 3)
        const col = i % 3
        return (
          <rect
            key={i}
            x={x + 6 + col * ((width - 12) / 3) + 1}
            y={top + 8 + r * cellH + 1}
            width={(width - 12) / 3 - 2}
            height={cellH - 2.4}
            rx="0.6"
            fill={(i * 7) % 5 === 0 ? c.windowDark : c.windowLit}
          />
        )
      })}
      <line x1={x + width / 2} y1={top} x2={x + width / 2} y2={top - 16} stroke={c.metal} strokeWidth="2.4" />
      <circle className="island-blink" cx={x + width / 2} cy={top - 18} r="3.4" fill={c.signalRed} />
    </g>
  )
}

/**
 * Blue island, all about tech. Centrepiece: a desk with 2 monitors of code, a keyboard, a mouse and a chair.
 * Behind it: a server rack on the left and a glass office tower on the right. Front: a mug and a plant.
 */
function WorkIsland({ island }: { island: IslandSpec }) {
  return (
    <IslandBase id={island.id} width={island.width} depth={island.depth} seed={11}>
      {/* Back: server racks, glass office tower, trees */}
      <SmallTree x={-126} y={-4} size={24} kind="pine" />
      <ServerRack x={-112} base={-6} height={62} />
      <ServerRack x={-82} base={-8} height={50} />
      <GlassTower x={48} base={-12} width={42} height={124} />
      <SmallTree x={118} y={-4} size={28} />

      {/* Desk with 2 monitors, keyboard and mouse (centrepiece) */}
      <g>
        <rect x={-46} y={-2} width={92} height={5} rx="2" fill={c.wood} />
        <rect x={-46} y={3} width={92} height={3} fill={c.woodDark} />
        <rect x={-42} y={6} width={4} height={16} fill={c.woodDark} />
        <rect x={38} y={6} width={4} height={16} fill={c.woodDark} />
        <Monitor x={-20} y={-2} code={LEFT_CODE} />
        <Monitor x={20} y={-2} code={RIGHT_CODE} />
        {/* Keyboard and mouse */}
        <rect x={-16} y={-6} width={30} height={5} rx="1.5" fill={c.metalLight} />
        {Array.from({ length: 6 }, (_, i) => (
          <rect key={i} x={-14 + i * 4.6} y={-5} width={3.4} height={1.4} rx="0.5" fill={c.metal} opacity="0.6" />
        ))}
        <ellipse cx={22} cy={-4} rx={3.6} ry={2.6} fill={c.metalLight} />
        {/* Mug with steam */}
        <rect x={34} y={-11} width={8} height={9} rx="2" fill={c.cream} />
        <path d="M42,-9 a3,3 0 1 1 0,5" fill="none" stroke={c.cream} strokeWidth="1.6" />
        <path d="M37,-14 q-2,-4 0,-7 M40,-14 q-2,-4 0,-7" fill="none" stroke={c.cream} strokeWidth="1.3" strokeLinecap="round" opacity="0.8" />
      </g>

      {/* Desk chair, facing the desk */}
      <g transform="translate(-2 22)">
        <rect x={-11} y={-20} width={22} height={17} rx="5" fill={c.workDark} />
        <rect x={-9} y={-18} width={18} height={6} rx="3" fill={c.workMain} opacity="0.7" />
        <rect x={-12} y={-4} width={24} height={5} rx="2.5" fill={c.screen} />
        <rect x={-1.5} y={1} width={3} height={5} fill={c.metal} />
        <path d="M-9,7 H9" stroke={c.metal} strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Plant in a pot */}
      <g transform="translate(84 18)">
        <path d="M-7,-8 L7,-8 L5,4 L-5,4 Z" fill={c.backpack} />
        <path d="M0,-8 C-10,-14 -12,-24 -4,-26 C-2,-20 -1,-14 0,-8 Z" fill={c.leaf} />
        <path d="M0,-8 C9,-15 12,-24 5,-27 C2,-20 1,-14 0,-8 Z" fill={c.leafLight} />
        <path d="M0,-8 C-2,-18 0,-26 2,-30 C4,-22 3,-14 0,-8 Z" fill={c.leafDark} />
      </g>

      <Bush x={-70} y={20} size={10} />
      <Bush x={56} y={22} size={9} />
      <Bush x={110} y={16} size={10} />
    </IslandBase>
  )
}

export default WorkIsland

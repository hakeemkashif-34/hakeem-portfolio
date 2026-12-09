import { palette as c } from '../palette'
import type { IslandSpec } from '../layout'
import IslandBase from './IslandBase'
import SmallTree from './SmallTree'
import Bush from './Bush'
import { RACKS, TOWER, TOWER_ROWS, MONITOR_XS, rackLeds, towerWindow, DESK_Y, type Rack, type Tower } from './workParts'

/** A monitor on a stand. The code on its screen is a scrolling layer (idle/WorkIdle.tsx). (x, y) is the bottom of the stand, on the desk. */
function Monitor({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-3} y={-8} width={6} height={8} fill={c.metal} />
      <rect x={-9} y={-2} width={18} height={2.5} rx="1" fill={c.metal} />
      <rect x={-19} y={-36} width={38} height={29} rx="3" fill={c.screen} />
      <rect x={-16.5} y={-33.5} width={33} height={24} rx="1.5" fill={c.screenInner} />
    </g>
  )
}

/** A server cabinet with status lights. */
function ServerRack({ x, base, height }: Rack) {
  return (
    <g>
      <rect x={x + 24} y={base - height + 4} width={6} height={height - 4} fill={c.workDark} />
      <rect x={x} y={base - height} width={24} height={height} rx="2.5" fill={c.screen} />
      {rackLeds({ x, base, height }).map(({ x: lx, y: ly, u }) => (
        <g key={u}>
          <rect x={x + 3} y={ly - 3.5} width={18} height={7} rx="1" fill={c.screenNight} />
          <circle cx={lx} cy={ly} r="1.4" fill={u % 3 === 1 ? c.codeGold : c.codeMint} />
          <rect x={x + 10} y={ly - 1} width={9} height={2} rx="1" fill={c.workLight} opacity="0.55" />
        </g>
      ))}
    </g>
  )
}

/** A glass office tower with a shaded side, and rows of windows (some switch on and off, idle/WorkIdle.tsx). */
function GlassTower({ x, base, width, height }: Tower) {
  const top = base - height
  return (
    <g>
      <path d={`M${x + width},${top} L${x + width + 11},${top + 5} L${x + width + 11},${base} L${x + width},${base} Z`} fill={c.workDark} />
      <rect x={x} y={top} width={width} height={height} fill="url(#glass-gradient)" />
      <rect x={x} y={top} width={width * 0.18} height={height} fill={c.workLight} opacity="0.45" />
      {Array.from({ length: TOWER_ROWS * 3 }, (_, i) => {
        const w = towerWindow({ x, base, width, height }, i)
        return <rect key={i} x={w.x} y={w.y} width={w.width} height={w.height} rx="0.6" fill={w.lit ? c.windowLit : c.windowDark} />
      })}
    </g>
  )
}

/**
 * Blue island, all about tech. Centrepiece: a desk with 2 monitors of code, a keyboard, a mouse and a chair.
 * Behind it: server racks on the left and a glass office tower on the right. Front: a plant, bushes and a small pine.
 */
function WorkIsland({ island }: { island: IslandSpec }) {
  return (
    <IslandBase id={island.id} width={island.width} depth={island.depth} seed={11}>
      {/* Back: server racks and the glass office tower */}
      {RACKS.map((r) => (
        <ServerRack key={r.x} {...r} />
      ))}
      <GlassTower {...TOWER} />

      {/* Desk with 2 monitors, keyboard and mouse (centrepiece) */}
      <g transform={`translate(0 ${DESK_Y})`}>
        <rect x={-40} y={0} width={80} height={5} rx="2" fill={c.wood} />
        <rect x={-40} y={5} width={80} height={3} fill={c.woodDark} />
        <rect x={-37} y={8} width={4} height={16} fill={c.woodDark} />
        <rect x={33} y={8} width={4} height={16} fill={c.woodDark} />
        {/* Keyboard and mouse */}
        <rect x={-15} y={-4} width={28} height={5} rx="1.5" fill={c.metalLight} />
        {Array.from({ length: 6 }, (_, i) => (
          <rect key={i} x={-13 + i * 4.3} y={-3} width={3.2} height={1.4} rx="0.5" fill={c.metal} opacity="0.6" />
        ))}
        <ellipse cx={20} cy={-2} rx={3.6} ry={2.6} fill={c.metalLight} />
        {/* Mug with steam */}
        <rect x={27} y={-9} width={8} height={9} rx="2" fill={c.cream} />
        <path d="M35,-7 a3,3 0 1 1 0,5" fill="none" stroke={c.cream} strokeWidth="1.6" />
        <path d="M30,-12 q-2,-4 0,-7 M33,-12 q-2,-4 0,-7" fill="none" stroke={c.cream} strokeWidth="1.3" strokeLinecap="round" opacity="0.8" />
      </g>
      {MONITOR_XS.map((mx) => (
        <Monitor key={mx} x={mx} y={DESK_Y} />
      ))}

      {/* Desk chair, facing the desk */}
      <g transform="translate(-2 4)">
        <rect x={-11} y={-20} width={22} height={17} rx="5" fill={c.workDark} />
        <rect x={-9} y={-18} width={18} height={6} rx="3" fill={c.workMain} opacity="0.7" />
        <rect x={-12} y={-4} width={24} height={5} rx="2.5" fill={c.screen} />
        <rect x={-1.5} y={1} width={3} height={5} fill={c.metal} />
        <path d="M-9,7 H9" stroke={c.metal} strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Plant in a pot */}
      <g transform="translate(66 3)">
        <path d="M-7,-8 L7,-8 L5,4 L-5,4 Z" fill={c.backpack} />
        <path d="M0,-8 C-10,-14 -12,-24 -4,-26 C-2,-20 -1,-14 0,-8 Z" fill={c.leaf} />
        <path d="M0,-8 C9,-15 12,-24 5,-27 C2,-20 1,-14 0,-8 Z" fill={c.leafLight} />
        <path d="M0,-8 C-2,-18 0,-26 2,-30 C4,-22 3,-14 0,-8 Z" fill={c.leafDark} />
      </g>

      <Bush x={-56} y={7} size={9} />
      <Bush x={46} y={9} size={8} />
      <SmallTree x={86} y={2} size={22} kind="pine" />
    </IslandBase>
  )
}

export default WorkIsland

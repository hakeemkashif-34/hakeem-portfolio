import { palette as c } from '../palette'
import type { IslandSpec } from '../layout'
import IslandBase from './IslandBase'
import SmallTree from './SmallTree'
import StreetLamp from './StreetLamp'
import Bush from './Bush'

type TowerProps = { x: number; base: number; width: number; height: number; rows: number; cols: number; dark: boolean[]; glass?: boolean }

/** An office tower with a shaded side and a grid of windows, some lit. */
function Tower({ x, base, width, height, rows, cols, dark, glass = false }: TowerProps) {
  const top = base - height
  const side = width * 0.26
  const padX = width * 0.14
  const cellW = (width - padX * 2) / cols
  const cellH = (height - 12) / rows
  return (
    <g>
      <path d={`M${x + width},${top} L${x + width + side},${top + 5} L${x + width + side},${base} L${x + width},${base} Z`} fill={c.workDark} />
      <rect x={x} y={top} width={width} height={height} fill={glass ? 'url(#glass-gradient)' : c.workMain} />
      <rect x={x} y={top} width={width * 0.16} height={height} fill={c.workLight} opacity="0.4" />
      {Array.from({ length: rows * cols }, (_, i) => {
        const r = Math.floor(i / cols)
        const col = i % cols
        return (
          <rect
            key={i}
            x={x + padX + col * cellW + 1.1}
            y={top + 6 + r * cellH + 1.1}
            width={cellW - 2.2}
            height={cellH - 2.2}
            rx="0.6"
            fill={dark[i % dark.length] ? c.windowDark : c.windowLit}
          />
        )
      })}
    </g>
  )
}

/** Blue island: a tall glass office tower with smaller towers, a crane, desk, briefcase, mug, car, bus stop and lamps. */
function WorkIsland({ island }: { island: IslandSpec }) {
  return (
    <IslandBase id={island.id} width={island.width} depth={island.depth} seed={11}>
      {/* Back row: skyline and crane */}
      <SmallTree x={-108} y={-6} size={30} kind="pine" />
      <Tower x={-92} base={-8} width={20} height={46} rows={4} cols={2} dark={[true, false, false]} />
      <Tower x={-66} base={-10} width={28} height={80} rows={7} cols={2} dark={[false, true, false, false, true]} />
      <Tower x={-30} base={-12} width={38} height={124} rows={12} cols={3} dark={[false, false, true, false, false, false, false, true]} glass />
      <line x1={-11} y1={-136} x2={-11} y2={-150} stroke={c.metal} strokeWidth="2.4" />
      <circle className="island-blink" cx={-11} cy={-152} r="3.4" fill={c.signalRed} />
      <Tower x={18} base={-10} width={28} height={66} rows={6} cols={2} dark={[false, false, true]} />

      {/* Crane */}
      <g stroke={c.goldDeep} strokeWidth="2.4" strokeLinecap="round" fill="none">
        <path d="M66,-10 V-96 M62,-10 V-92 L70,-96 M62,-30 L70,-40 M62,-50 L70,-60 M62,-70 L70,-80" />
        <path d="M46,-96 H112 M66,-104 L112,-96 M66,-104 L46,-96" strokeWidth="2" />
        <path d="M100,-96 V-74" stroke={c.metal} strokeWidth="1.2" />
      </g>
      <rect x={96} y={-74} width={8} height={6} fill={c.carYellow} />
      <rect x={42} y={-100} width={10} height={8} fill={c.metal} />
      <SmallTree x={104} y={-6} size={28} />

      {/* Middle row */}
      <g>
        <rect x={-104} y={-6} width={42} height={4} rx="1.5" fill={c.wood} />
        <rect x={-101} y={-2} width={3.5} height={10} fill={c.woodDark} />
        <rect x={-68} y={-2} width={3.5} height={10} fill={c.woodDark} />
        <rect x={-88} y={-11} width={6} height={5} fill={c.metal} />
        <rect x={-98} y={-34} width={30} height={23} rx="2.5" fill={c.screen} />
        <rect x={-95} y={-31} width={24} height={17} rx="1" fill={c.screenGlow} />
        <rect x={-92} y={-27} width={12} height={2.4} rx="1.2" fill={c.cream} />
        <rect x={-92} y={-22} width={16} height={2.4} rx="1.2" fill={c.cream} opacity="0.7" />
      </g>
      <StreetLamp x={-52} y={6} height={32} />
      {/* Bus stop */}
      <g>
        <rect x={50} y={-26} width={34} height={4} rx="1.5" fill={c.workDark} />
        <rect x={51} y={-22} width={3} height={28} fill={c.metal} />
        <rect x={80} y={-22} width={3} height={28} fill={c.metal} />
        <rect x={55} y={-20} width={24} height={14} fill={c.glass} opacity="0.7" />
        <rect x={56} y={-2} width={22} height={3} rx="1" fill={c.wood} />
        <circle cx={92} cy={-24} r={5} fill={c.workMain} stroke={c.cream} strokeWidth="1.5" />
        <rect x={91} y={-19} width={2} height={25} fill={c.metal} />
      </g>
      <StreetLamp x={104} y={8} height={30} />

      {/* Front row */}
      <g>
        <path d="M-70,2 Q-70,-5 -64,-5 L-58,-5 Q-52,-5 -52,2" fill="none" stroke={c.woodDark} strokeWidth="3" />
        <rect x={-82} y={2} width={40} height={22} rx="3.5" fill={c.wood} />
        <rect x={-82} y={10} width={40} height={3} fill={c.woodDark} />
        <rect x={-65} y={8} width={6} height={7} rx="1" fill={c.gold} />
      </g>
      <g>
        <path d="M-28,4 q-4,-6 0,-11 q4,-5 0,-10" fill="none" stroke={c.cream} strokeWidth="2" strokeLinecap="round" opacity="0.85" />
        <path d="M-20,12 a5.5,5.5 0 1 1 0,11" fill="none" stroke={c.cream} strokeWidth="3" />
        <rect x={-37} y={8} width={18} height={18} rx="3" fill={c.cream} />
        <rect x={-37} y={14} width={18} height={4} fill={c.workMain} />
      </g>
      {/* Small car */}
      <g transform="translate(-4 22)">
        <path d="M0,-6 L4,-14 Q6,-17 10,-17 L24,-17 Q28,-17 30,-14 L34,-6 Q38,-6 38,-2 L38,2 L-4,2 L-4,-2 Q-4,-6 0,-6 Z" fill={c.carYellow} />
        <path d="M6,-7 L8,-14 L16,-14 L16,-7 Z M19,-7 L19,-14 L26,-14 L30,-7 Z" fill={c.glass} />
        <circle cx={6} cy={2} r={4} fill={c.screen} />
        <circle cx={28} cy={2} r={4} fill={c.screen} />
        <circle cx={36} cy={-3} r={1.5} fill={c.bulbWarm} />
      </g>
      <Bush x={48} y={20} size={11} />
      <Bush x={66} y={16} size={10} />
    </IslandBase>
  )
}

export default WorkIsland

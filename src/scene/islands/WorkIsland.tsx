import { palette as c } from '../palette'
import type { IslandSpec } from '../layout'
import IslandBase from './IslandBase'
import SmallTree from './SmallTree'

type TowerProps = { x: number; base: number; width: number; height: number; rows: number; cols: number; dark: boolean[] }

/** An office tower with a shaded side and a grid of windows, some lit. */
function Tower({ x, base, width, height, rows, cols, dark }: TowerProps) {
  const top = base - height
  const side = width * 0.28
  const padX = width * 0.16
  const cellW = (width - padX * 2) / cols
  const cellH = (height - 14) / rows
  return (
    <g>
      <path d={`M${x + width},${top} L${x + width + side},${top + 5} L${x + width + side},${base} L${x + width},${base} Z`} fill={c.workDark} />
      <rect x={x} y={top} width={width} height={height} fill={c.workMain} />
      <rect x={x} y={top} width={width * 0.18} height={height} fill={c.workLight} opacity="0.35" />
      {Array.from({ length: rows * cols }, (_, i) => {
        const r = Math.floor(i / cols)
        const col = i % cols
        return (
          <rect
            key={i}
            x={x + padX + col * cellW + 1.2}
            y={top + 7 + r * cellH + 1.2}
            width={cellW - 2.4}
            height={cellH - 2.4}
            rx="0.6"
            fill={dark[i % dark.length] ? c.windowDark : c.windowLit}
          />
        )
      })}
    </g>
  )
}

/** Blue island: office towers, a desk with a monitor, a briefcase, a coffee mug and trees. */
function WorkIsland({ island }: { island: IslandSpec }) {
  return (
    <IslandBase id={island.id} width={island.width} depth={island.depth} seed={11}>
      {/* Back row */}
      <SmallTree x={-100} y={-6} size={30} kind="pine" />
      <Tower x={-74} base={-4} width={28} height={66} rows={6} cols={2} dark={[false, true, false, false, true]} />
      <Tower x={-40} base={-10} width={32} height={96} rows={9} cols={3} dark={[false, false, true, false, false, false, true]} />
      <line x1={-24} y1={-106} x2={-24} y2={-122} stroke={c.metal} strokeWidth="2.4" />
      <circle className="island-blink" cx={-24} cy={-124} r="3.4" fill={c.signalRed} />
      <Tower x={1} base={-4} width={26} height={54} rows={5} cols={2} dark={[true, false, false]} />
      <SmallTree x={76} y={-8} size={34} />
      <SmallTree x={100} y={-2} size={26} />

      {/* Desk with monitor */}
      <g>
        <rect x={34} y={-2} width={54} height={5} rx="1.5" fill={c.wood} />
        <rect x={38} y={3} width={4} height={12} fill={c.woodDark} />
        <rect x={80} y={3} width={4} height={12} fill={c.woodDark} />
        <rect x={54} y={-8} width={6} height={6} fill={c.metal} />
        <rect x={42} y={-32} width={30} height={24} rx="2.5" fill={c.screen} />
        <rect x={45} y={-29} width={24} height={18} rx="1" fill={c.screenGlow} />
        <rect x={48} y={-25} width={12} height={2.4} rx="1.2" fill={c.cream} />
        <rect x={48} y={-20} width={17} height={2.4} rx="1.2" fill={c.cream} opacity="0.7" />
      </g>

      {/* Briefcase */}
      <g>
        <path d="M-78,-12 Q-78,-19 -72,-19 L-66,-19 Q-60,-19 -60,-12" fill="none" stroke={c.woodDark} strokeWidth="3" />
        <rect x={-90} y={-12} width={42} height={24} rx="3.5" fill={c.wood} />
        <rect x={-90} y={-3} width={42} height={3} fill={c.woodDark} />
        <rect x={-72} y={-5} width={6} height={7} rx="1" fill={c.gold} />
      </g>

      {/* Coffee mug with steam */}
      <g>
        <path d="M-10,-6 q-4,-6 0,-11 q4,-5 0,-10" fill="none" stroke={c.cream} strokeWidth="2" strokeLinecap="round" opacity="0.85" />
        <path d="M-1,6 a6,6 0 1 1 0,12" fill="none" stroke={c.cream} strokeWidth="3" />
        <rect x={-20} y={1} width={20} height={21} rx="3" fill={c.cream} />
        <rect x={-20} y={8} width={20} height={4} fill={c.workMain} />
      </g>
    </IslandBase>
  )
}

export default WorkIsland

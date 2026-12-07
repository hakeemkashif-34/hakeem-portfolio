import { palette as c } from '../palette'
import type { IslandSpec } from '../layout'
import IslandBase from './IslandBase'

// Rows of "code" on the laptop: indent, length, colour.
const CODE_ROWS: [number, number, string][] = [
  [0, 30, c.codePink],
  [8, 38, c.codeBlue],
  [8, 24, c.codeGold],
  [16, 34, c.codeMint],
  [16, 20, c.codeBlue],
  [8, 28, c.codePink],
  [0, 16, c.codeGold],
]

/** Gear outline with `teeth` teeth, centred on (0, 0). */
function gearPath(teeth: number, outer: number, inner: number) {
  const pts: string[] = []
  const step = (Math.PI * 2) / teeth
  for (let i = 0; i < teeth; i++) {
    const a = i * step
    for (const [da, r] of [[-0.3, inner], [-0.18, outer], [0.18, outer], [0.3, inner]] as const) {
      const ang = a + da * step * 1.4
      pts.push(`${(Math.cos(ang) * r).toFixed(2)},${(Math.sin(ang) * r).toFixed(2)}`)
    }
  }
  return `M${pts.join(' L')} Z`
}

const GEAR = gearPath(9, 19, 14.5)

/** Green and teal island: laptop with code, phone with a moon calendar, dumbbell, camera on a stand, gear and rocket. */
function ProjectsIsland({ island }: { island: IslandSpec }) {
  return (
    <IslandBase id={island.id} width={island.width} depth={island.depth} seed={23}>
      {/* Rocket */}
      <g transform="translate(112 -6)">
        <path d="M-5,0 L0,12 L5,0 Z" fill={c.goldDeep} opacity="0.9" />
        <path d="M-9,-4 L-16,4 L-9,2 Z M9,-4 L16,4 L9,2 Z" fill={c.signalRed} />
        <path d="M0,-58 C10,-46 11,-20 9,0 L-9,0 C-11,-20 -10,-46 0,-58 Z" fill={c.cream} />
        <path d="M0,-58 C5,-52 7,-46 8,-42 L-8,-42 C-7,-46 -5,-52 0,-58 Z" fill={c.signalRed} />
        <circle cx="0" cy="-28" r="5" fill={c.codeBlue} stroke={c.metal} strokeWidth="1.6" />
      </g>

      {/* Laptop */}
      <g>
        <rect x={-80} y={-88} width={92} height={66} rx="5" fill={c.screen} />
        <rect x={-75} y={-83} width={82} height={56} rx="2" fill={c.screenInner} />
        {CODE_ROWS.map(([indent, len, colour], i) => (
          <rect key={i} x={-70 + indent} y={-79 + i * 7.4} width={len} height={3.8} rx="1.9" fill={colour} />
        ))}
        <path d="M-84,-22 L16,-22 L28,-8 L-96,-8 Z" fill={c.metalLight} />
        <path d="M-60,-18 L0,-18 L4,-13 L-64,-13 Z" fill={c.metal} opacity="0.35" />
      </g>

      {/* Phone with a small calendar and a crescent moon */}
      <g transform="translate(36 -76)">
        <rect x={0} y={0} width={32} height={58} rx="6" fill={c.screen} />
        <rect x={3} y={6} width={26} height={44} rx="2" fill={c.screenNight} />
        <circle cx={18} cy={17} r={7} fill={c.gold} />
        <circle cx={21.5} cy={14.5} r={6.2} fill={c.screenNight} />
        {Array.from({ length: 9 }, (_, i) => (
          <rect
            key={i}
            x={6 + (i % 3) * 7.2}
            y={28 + Math.floor(i / 3) * 6.4}
            width={5.4}
            height={4.6}
            rx="0.8"
            fill={i === 4 ? c.gold : c.projectsLight}
            opacity={i === 4 ? 1 : 0.8}
          />
        ))}
        <rect x={12} y={52.5} width={8} height={2} rx="1" fill={c.metalLight} />
      </g>

      {/* Camera on a stand */}
      <g transform="translate(-50 14)">
        <path d="M0,-18 L-9,0 M0,-18 L9,0 M0,-18 L0,0" stroke={c.metal} strokeWidth="2.2" strokeLinecap="round" />
        <rect x={-13} y={-34} width={26} height={17} rx="3" fill={c.screen} />
        <rect x={-6} y={-38} width={10} height={5} rx="1.5" fill={c.screen} />
        <circle cx={1} cy={-25.5} r={6} fill={c.metalLight} />
        <circle cx={1} cy={-25.5} r={3.4} fill={c.codeBlue} />
        <circle cx={-9} cy={-30} r={1.6} fill={c.signalRed} />
      </g>

      {/* Dumbbell */}
      <g transform="translate(-100 6)">
        <rect x={-14} y={-2} width={44} height={4} rx="2" fill={c.metalLight} />
        <rect x={-16} y={-11} width={8} height={22} rx="2" fill={c.metal} />
        <rect x={-8} y={-8} width={5} height={16} rx="1.5" fill={c.metal} />
        <rect x={19} y={-8} width={5} height={16} rx="1.5" fill={c.metal} />
        <rect x={24} y={-11} width={8} height={22} rx="2" fill={c.metal} />
      </g>

      {/* Gear */}
      <g transform="translate(76 2)">
        <g className="island-spin">
          <path d={GEAR} fill={c.projectsDark} />
          <circle r="8" fill={c.projectsLight} />
          <circle r="4" fill={c.projectsDark} />
        </g>
      </g>
    </IslandBase>
  )
}

export default ProjectsIsland

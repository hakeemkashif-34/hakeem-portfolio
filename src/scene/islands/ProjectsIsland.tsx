import { palette as c } from '../palette'
import type { IslandSpec } from '../layout'
import IslandBase from './IslandBase'
import Bush from './Bush'

// Rows of "code" on the laptop: indent, length, colour.
const CODE_ROWS: [number, number, string][] = [
  [0, 26, c.codePink],
  [7, 34, c.codeBlue],
  [7, 20, c.codeGold],
  [14, 30, c.codeMint],
  [14, 18, c.codeBlue],
  [7, 24, c.codePink],
  [0, 14, c.codeGold],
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

const GEAR = gearPath(9, 16, 12)

// Little coloured blocks stacked at the front.
const BLOCKS = [
  { x: 8, y: 14, fill: c.codePink },
  { x: 19, y: 14, fill: c.codeBlue },
  { x: 13.5, y: 4, fill: c.codeGold },
]

/**
 * Green and teal island. Centrepiece: a rocket on a launch tower.
 * Real work: laptop with code, phone with a moon calendar (PrayerFit), dumbbell beside a camera on a stand (spotr).
 */
function ProjectsIsland({ island }: { island: IslandSpec }) {
  return (
    <IslandBase id={island.id} width={island.width} depth={island.depth} seed={23}>
      {/* Server rack */}
      <g transform="translate(96 -10)">
        <rect x={0} y={-44} width={24} height={44} rx="2.5" fill={c.screen} />
        {[0, 1, 2, 3].map((r) => (
          <g key={r}>
            <rect x={3} y={-41 + r * 10.5} width={18} height={8} rx="1" fill={c.screenNight} />
            <circle className={r % 2 ? 'island-blink' : undefined} cx={7} cy={-37 + r * 10.5} r="1.4" fill={r % 2 ? c.codeMint : c.codeGold} />
            <rect x={11} y={-38 + r * 10.5} width={8} height={2} rx="1" fill={c.projectsLight} opacity="0.6" />
          </g>
        ))}
      </g>

      {/* Launch tower and rocket (centrepiece) */}
      <g>
        <ellipse cx={4} cy={-10} rx={28} ry={5} fill={c.metal} />
        <g stroke={c.goldDeep} strokeWidth="2" fill="none" strokeLinecap="round">
          <path d="M20,-12 V-136 M30,-12 V-136" />
          <path d="M20,-12 L30,-28 L20,-44 L30,-60 L20,-76 L30,-92 L20,-108 L30,-124 L20,-136" strokeWidth="1.4" />
          <path d="M20,-104 H12 M20,-64 H12" strokeWidth="2.6" />
        </g>
        <path d="M-3,-14 L0,-4 L3,-14 Z M-8,-14 L-5,0 L-2,-14 Z" fill={c.goldDeep} opacity="0.9" />
        <path d="M-12,-30 L-20,-14 L-11,-16 Z M12,-30 L20,-14 L11,-16 Z" fill={c.signalRed} />
        <path d="M0,-130 C12,-112 13,-50 11,-14 L-11,-14 C-13,-50 -12,-112 0,-130 Z" fill={c.cream} />
        <path d="M0,-130 C6,-122 9,-112 10,-104 L-10,-104 C-9,-112 -6,-122 0,-130 Z" fill={c.signalRed} />
        <rect x={-11} y={-58} width={22} height={5} fill={c.projectsMain} />
        <circle cx="0" cy="-84" r="6" fill={c.codeBlue} stroke={c.metal} strokeWidth="1.8" />
        <path d="M-11,-104 C-12,-80 -12,-50 -11,-14" fill="none" stroke={c.metalLight} strokeWidth="3" opacity="0.6" />
      </g>

      {/* Laptop with code */}
      <g>
        <rect x={-122} y={-70} width={74} height={52} rx="4.5" fill={c.screen} />
        <rect x={-117} y={-65} width={64} height={42} rx="2" fill={c.screenInner} />
        {CODE_ROWS.map(([indent, len, colour], i) => (
          <rect key={i} x={-112 + indent} y={-62 + i * 5.6} width={len} height={3} rx="1.5" fill={colour} />
        ))}
        <path d="M-126,-18 L-44,-18 L-36,-6 L-134,-6 Z" fill={c.metalLight} />
        <path d="M-108,-15 L-62,-15 L-59,-10 L-111,-10 Z" fill={c.metal} opacity="0.35" />
      </g>

      {/* Phone with a small calendar and a crescent moon (PrayerFit) */}
      <g transform="translate(44 -72)">
        <rect x={0} y={0} width={30} height={56} rx="6" fill={c.screen} />
        <rect x={3} y={6} width={24} height={42} rx="2" fill={c.screenNight} />
        <circle cx={17} cy={16} r={6.5} fill={c.gold} />
        <circle cx={20.2} cy={13.8} r={5.8} fill={c.screenNight} />
        {Array.from({ length: 9 }, (_, i) => (
          <rect
            key={i}
            x={5.5 + (i % 3) * 6.8}
            y={27 + Math.floor(i / 3) * 6}
            width={5}
            height={4.4}
            rx="0.8"
            fill={i === 4 ? c.gold : c.projectsLight}
            opacity={i === 4 ? 1 : 0.8}
          />
        ))}
        <rect x={11} y={50.5} width={8} height={2} rx="1" fill={c.metalLight} />
      </g>

      {/* Gear */}
      <g transform="translate(86 4)">
        <g className="island-spin">
          <path d={GEAR} fill={c.projectsDark} />
          <circle r="6.5" fill={c.projectsLight} />
          <circle r="3" fill={c.projectsDark} />
        </g>
      </g>

      {/* Dumbbell beside a camera on a stand (spotr) */}
      <g transform="translate(-112 14)">
        <rect x={-2} y={-2} width={40} height={4} rx="2" fill={c.metalLight} />
        <rect x={-4} y={-11} width={8} height={22} rx="2" fill={c.metal} />
        <rect x={4} y={-8} width={5} height={16} rx="1.5" fill={c.metal} />
        <rect x={27} y={-8} width={5} height={16} rx="1.5" fill={c.metal} />
        <rect x={32} y={-11} width={8} height={22} rx="2" fill={c.metal} />
      </g>
      <g transform="translate(-54 16)">
        <path d="M0,-18 L-9,0 M0,-18 L9,0 M0,-18 L0,0" stroke={c.metal} strokeWidth="2.2" strokeLinecap="round" />
        <rect x={-13} y={-34} width={26} height={17} rx="3" fill={c.screen} />
        <rect x={-6} y={-38} width={10} height={5} rx="1.5" fill={c.screen} />
        <circle cx={1} cy={-25.5} r={6} fill={c.metalLight} />
        <circle cx={1} cy={-25.5} r={3.4} fill={c.codeBlue} />
        <circle className="island-blink" cx={-9} cy={-30} r={1.6} fill={c.signalRed} />
      </g>

      {/* Front filler: circuit traces, blocks, lightbulb, plant */}
      <g stroke={c.projectsDark} strokeWidth="1.6" fill="none" opacity="0.8">
        <path d="M-30,24 H-14 L-8,18 H4 M-24,14 L-18,8 H-4" />
      </g>
      {[[-30, 24], [4, 18], [-4, 8]].map(([x, y]) => (
        <circle key={`${x},${y}`} cx={x} cy={y} r="2.2" fill={c.gold} />
      ))}
      {BLOCKS.map((b) => (
        <g key={`${b.x},${b.y}`}>
          <rect x={b.x} y={b.y} width={10} height={10} rx="1.5" fill={b.fill} />
          <rect x={b.x} y={b.y} width={10} height={3} rx="1.5" fill={c.cream} opacity="0.4" />
        </g>
      ))}
      <g transform="translate(48 22)">
        <rect x={-5} y={-8} width={10} height={8} rx="2" fill={c.metal} />
        <circle cx={0} cy={-18} r={14} fill="url(#bulb-glow)" />
        <circle cx={0} cy={-18} r={8} fill={c.bulbWarm} />
        <path d="M-3,-14 L-1,-20 L1,-16 L3,-21" fill="none" stroke={c.goldDeep} strokeWidth="1.2" />
      </g>
      <Bush x={108} y={14} size={10} />
      <Bush x={-82} y={22} size={8} />
    </IslandBase>
  )
}

export default ProjectsIsland

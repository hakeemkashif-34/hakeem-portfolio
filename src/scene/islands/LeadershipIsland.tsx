import { palette as c } from '../palette'
import type { IslandSpec } from '../layout'
import IslandBase from './IslandBase'
import SmallTree from './SmallTree'
import Bush from './Bush'
import Figure from './Figure'
import { MEGAPHONE, PLAY_BUTTON, SOUND_LINES, STUDENT, VIDEO_SCREEN } from './idleSpots'

const ARCH_BULBS = Array.from({ length: 11 }, (_, i) => {
  const a = Math.PI + (Math.PI * i) / 10
  return { x: Math.cos(a) * 50, y: -66 + Math.sin(a) * 50 }
})

const BUNTING = [
  { x: -96, y: -84 },
  { x: -86, y: -80 },
  { x: -76, y: -77 },
  { x: -66, y: -76 },
]

/**
 * Pink and coral island. Centrepiece: a stage arch with spotlights.
 * Real work: a mentor teaching a student at a whiteboard (mentoring) and a screen with a play button (video channel).
 */
function LeadershipIsland({ island }: { island: IslandSpec }) {
  return (
    <IslandBase id={island.id} width={island.width} depth={island.depth} seed={53}>
      <SmallTree x={-126} y={-6} size={30} kind="pine" />
      <SmallTree x={130} y={-4} size={26} />

      {/* Flag on a pole, with bunting to the arch */}
      <g>
        <rect x={-108} y={-110} width={3.5} height={102} rx="1.5" fill={c.metal} />
        <circle cx={-106.25} cy={-111} r="3" fill={c.gold} />
        <path d="M-104.5,-106 C-92,-112 -82,-100 -68,-106 L-68,-82 C-82,-76 -92,-88 -104.5,-82 Z" fill={c.leadershipDark} />
        <path d="M-104.5,-106 C-92,-112 -82,-100 -68,-106 L-68,-98 C-82,-92 -92,-104 -104.5,-98 Z" fill={c.cream} opacity="0.5" />
        <path d="M-105,-86 Q-80,-72 -54,-80" fill="none" stroke={c.wire} strokeWidth="0.9" />
        {BUNTING.map((p, i) => (
          <path key={p.x} d={`M${p.x - 4},${p.y} L${p.x + 4},${p.y} L${p.x},${p.y + 8} Z`} fill={i % 2 ? c.gold : c.codeBlue} />
        ))}
      </g>

      {/* Stage arch (centrepiece) */}
      <g>
        <path d="M-58,-8 V-66 A58,58 0 0 1 58,-66 V-8 H46 V-66 A46,46 0 0 0 -46,-66 V-8 Z" fill={c.leadershipMain} />
        <path d="M-58,-66 A58,58 0 0 1 58,-66" fill="none" stroke={c.leadershipLight} strokeWidth="2" opacity="0.8" />
        {ARCH_BULBS.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y + 2} r="2" fill={c.bulbWarm} />
        ))}
        <rect x={-46} y={-14} width={92} height={6} fill={c.leadershipDark} />
        {/* Spotlights on top, with soft beams */}
        <path d="M-40,-112 L-8,-18 L-34,-18 Z" fill={c.stageLight} opacity="0.18" />
        <path d="M40,-112 L8,-18 L34,-18 Z" fill={c.stageLight} opacity="0.18" />
        <rect x={-46} y={-120} width={12} height={9} rx="2" fill={c.screen} transform="rotate(20 -40 -116)" />
        <rect x={34} y={-120} width={12} height={9} rx="2" fill={c.screen} transform="rotate(-20 40 -116)" />
        <path d="M-40,-111 L-40,-104 M40,-111 L40,-104" stroke={c.metal} strokeWidth="2" />
      </g>

      {/* Mentoring: a whiteboard on an easel, a mentor pointing at it, and a student with a hand up to ask a question */}
      <g>
        <path d="M-38,-8 L-30,-58 M-6,-8 L-14,-58 M-22,-58 L-22,-8" stroke={c.wood} strokeWidth="2.6" strokeLinecap="round" />
        <rect x={-44} y={-66} width={44} height={32} rx="2" fill={c.cream} stroke={c.metalLight} strokeWidth="2" />
        <rect x={-42} y={-36} width={40} height={2.4} fill={c.metalLight} />
        {/* A rising line with a few dots, and a heading */}
        <path d="M-38,-40 L-29,-47 L-21,-44 L-8,-58" fill="none" stroke={c.leadershipDark} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {[[-29, -47], [-21, -44], [-8, -58]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="2" fill={c.codeBlue} />
        ))}
        <rect x={-38} y={-62} width={14} height={2.2} rx="1" fill={c.workMain} opacity="0.8" />
        <Figure x={20} y={-8} fill={c.goldDeep} pose="point" size={1.2} />
        <Figure x={STUDENT.x} y={STUDENT.y} fill={c.workMain} pose="ask" size={STUDENT.size} />
      </g>

      {/* Screen on a stand with a play button (a cursor clicks it on hover, idle/LeadershipIdle.tsx) */}
      <g transform={`translate(${VIDEO_SCREEN.x} ${VIDEO_SCREEN.y})`}>
        <path d="M-8,0 L0,-24 L8,0" fill="none" stroke={c.metal} strokeWidth="2.6" strokeLinecap="round" />
        <rect x={-24} y={-60} width={48} height={34} rx="4" fill={c.screen} />
        <rect x={-21} y={-57} width={42} height={28} rx="2" fill={c.screenSoft} />
        <circle cx={PLAY_BUTTON.x} cy={PLAY_BUTTON.y} r={PLAY_BUTTON.r} fill="none" stroke={c.cream} strokeWidth="2" />
        <path d="M-3,-48.5 L5,-43 L-3,-37.5 Z" fill={c.cream} />
      </g>

      {/* Microphone stand */}
      <g transform="translate(68 14)">
        <path d="M-6,0 L0,-4 L6,0 M0,-4 V-30" stroke={c.metal} strokeWidth="2" fill="none" strokeLinecap="round" />
        <rect x={-3} y={-38} width={6} height={10} rx="3" fill={c.screen} />
      </g>

      {/* Megaphone with sound waves (they light up in turn on hover, idle/LeadershipIdle.tsx) */}
      <g transform={`translate(${MEGAPHONE.x} ${MEGAPHONE.y})`}>
        <rect x={-4} y={-6} width={7} height={10} rx="2" fill={c.metal} />
        <path d="M0,-12 L22,-22 L22,4 L0,-4 Z" fill={c.leadershipDark} />
        <rect x={-6} y={-13} width={8} height={10} rx="2" fill={c.cream} />
        <ellipse cx={22} cy={-9} rx="3" ry="13" fill={c.cream} />
        <path d={SOUND_LINES.join(' ')} fill="none" stroke={c.cream} strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Front filler: small audience and bushes */}
      <Figure x={-30} y={24} fill={c.workMain} size={0.7} />
      <Figure x={-16} y={26} fill={c.projectsMain} size={0.7} />
      <Figure x={-2} y={24} fill={c.educationMain} size={0.7} />
      <Bush x={22} y={24} size={9} />
      <Bush x={100} y={18} size={10} />
    </IslandBase>
  )
}

export default LeadershipIsland

import { palette as c } from '../palette'
import { VIEW_HEIGHT } from '../layout'
import { seededRandom } from '../random'

export type PillarSpec = {
  /** Centre x of the top. */
  x: number
  /** y of the flat top. */
  top: number
  /** Width of the top. */
  width: number
}

type PillarProps = PillarSpec & {
  variant: 'back' | 'front'
  seed: number
}

/** A rock pillar rising from below the frame, with a flat, lighter top. */
function Pillar({ x, top, width, variant, seed }: PillarProps) {
  const rand = seededRandom(seed)
  const bottom = VIEW_HEIGHT + 40
  const half = width / 2
  const flare = width * 0.12

  // Slightly irregular sides, flaring out toward the bottom.
  const steps = 6
  const left: string[] = []
  const right: string[] = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const y = top + (bottom - top) * t
    const jl = i === 0 ? 0 : (rand() - 0.5) * width * 0.08
    const jr = i === 0 ? 0 : (rand() - 0.5) * width * 0.08
    left.push(`${(x - half - flare * t + jl).toFixed(1)},${y.toFixed(1)}`)
    right.push(`${(x + half + flare * t + jr).toFixed(1)},${y.toFixed(1)}`)
  }
  const body = `M${left.join(' L')} L${right.reverse().join(' L')} Z`

  const streaks = Array.from({ length: 3 }, () => {
    const sx = x - half * 0.6 + rand() * width * 0.9
    const sy = top + width * 0.1 + rand() * 30
    const len = 60 + rand() * 200
    return `M${sx.toFixed(1)},${sy.toFixed(1)} L${(sx + (rand() - 0.5) * 6).toFixed(1)},${(sy + len).toFixed(1)}`
  })

  const isFront = variant === 'front'
  const capRy = Math.max(5, width * 0.09)

  return (
    <g className={`pillar pillar--${variant}`}>
      <path d={body} fill={`url(#pillar-${variant}-body)`} />
      {streaks.map((d, i) => (
        <path key={i} d={d} stroke={c.streakDark} strokeWidth={isFront ? 3 : 2} opacity="0.35" fill="none" strokeLinecap="round" />
      ))}
      <path d={body} fill="url(#pillar-depth)" />
      <ellipse cx={x} cy={top} rx={half} ry={capRy} fill={isFront ? c.pillarFrontTop : c.pillarBackTop} />
      <path
        d={`M${x - half},${top} A${half},${capRy} 0 0 0 ${x + half},${top}`}
        fill="none"
        stroke={isFront ? c.pillarRim : c.pillarBackShade}
        strokeWidth={isFront ? 3 : 2}
        opacity="0.6"
      />
    </g>
  )
}

export default Pillar

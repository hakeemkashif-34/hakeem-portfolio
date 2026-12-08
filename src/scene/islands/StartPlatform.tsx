import { palette as c } from '../palette'
import { MEMORY_BALL_START } from '../layout'
import Sprite from '../Sprite'
import type { SceneTransform } from '../viewport'

/** Small round pedestal where the memory ball will appear. Its top centre is MEMORY_BALL_START. */
function StartPlatform({ transform }: { transform: SceneTransform }) {
  const { x, y } = MEMORY_BALL_START
  return (
    <Sprite id="layer-start-platform" box={{ x: x - 64, y: y - 28, w: 128, h: 84 }} scene={transform}>
      <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="38" rx="60" ry="14" fill={c.platformShade} />
      <ellipse cx="0" cy="34" rx="58" ry="13" fill="url(#platform-side)" />
      <path d="M-44,0 L-44,28 A44,11 0 0 0 44,28 L44,0 Z" fill="url(#platform-side)" />
      <path d="M-44,20 A44,11 0 0 0 44,20" fill="none" stroke={c.platformShade} strokeWidth="2" opacity="0.5" />
      <ellipse cx="0" cy="0" rx="44" ry="11" fill={c.platformTop} />
      <ellipse cx="0" cy="0" rx="32" ry="7.5" fill="none" stroke={c.platformSide} strokeWidth="2" />
      <ellipse cx="0" cy="-2" rx="40" ry="22" fill="url(#platform-glow)" />
      </g>
    </Sprite>
  )
}

export default StartPlatform

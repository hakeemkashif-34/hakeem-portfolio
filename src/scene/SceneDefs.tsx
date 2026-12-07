import { palette as c } from './palette'
import { HORIZON_Y, ISLANDS, LIP_Y, VIEW_HEIGHT, VIEW_WIDTH } from './layout'
import { ISLAND_COLOURS } from './islands/islandColours'

/** All gradients for the scene, defined once. */
function SceneDefs() {
  return (
    <defs>
      <linearGradient id="sky-gradient" x1="0" y1="0" x2="0" y2={HORIZON_Y} gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor={c.skyTop} />
        <stop offset="0.6" stopColor={c.skyMid} />
        <stop offset="1" stopColor={c.skyHorizon} />
      </linearGradient>

      {/* Clouds are drawn in local units: top near -80, flat base at 0. */}
      <linearGradient id="cloud-gradient" x1="0" y1="-80" x2="0" y2="10" gradientUnits="userSpaceOnUse">
        <stop offset="0.35" stopColor={c.cloudLight} />
        <stop offset="1" stopColor={c.cloudShade} />
      </linearGradient>

      <linearGradient id="hill-far-gradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={c.hillFar} />
        <stop offset="1" stopColor={c.skyHorizon} />
      </linearGradient>
      <linearGradient id="hill-near-gradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={c.hillNear} />
        <stop offset="1" stopColor={c.hillFar} />
      </linearGradient>

      <linearGradient id="plateau-gradient" x1="0" y1={HORIZON_Y} x2="0" y2={LIP_Y} gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor={c.plateauFar} />
        <stop offset="1" stopColor={c.plateauNear} />
      </linearGradient>

      <linearGradient id="horizon-haze" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={c.skyHorizon} stopOpacity="0.85" />
        <stop offset="1" stopColor={c.skyHorizon} stopOpacity="0" />
      </linearGradient>

      <linearGradient id="wall-gradient" x1="0" y1={LIP_Y} x2="0" y2={VIEW_HEIGHT} gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor={c.wallTop} />
        <stop offset="0.3" stopColor={c.wallMid} />
        <stop offset="0.75" stopColor={c.wallDeep} />
        <stop offset="1" stopColor={c.wallDeep} />
      </linearGradient>
      <linearGradient id="streak-fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="1" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>

      <linearGradient id="wall-side-left" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={c.wallSideShade} />
        <stop offset="1" stopColor={c.wallSideLit} />
      </linearGradient>
      <linearGradient id="wall-side-right" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={c.wallSideLit} />
        <stop offset="1" stopColor={c.wallSideShade} />
      </linearGradient>

      <linearGradient id="pillar-back-body" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={c.pillarBackTop} />
        <stop offset="0.35" stopColor={c.pillarBackBody} />
        <stop offset="1" stopColor={c.pillarBackShade} />
      </linearGradient>
      <linearGradient id="pillar-front-body" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={c.pillarFrontTop} />
        <stop offset="0.3" stopColor={c.pillarFrontBody} />
        <stop offset="1" stopColor={c.pillarFrontShade} />
      </linearGradient>
      <linearGradient id="pillar-depth" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0.15" stopColor={c.wallDeep} stopOpacity="0" />
        <stop offset="1" stopColor={c.wallDeep} stopOpacity="0.85" />
      </linearGradient>

      <linearGradient id="haze-gradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={c.haze} stopOpacity="0" />
        <stop offset="1" stopColor={c.haze} stopOpacity="0.5" />
      </linearGradient>

      {/* Islands */}
      <linearGradient id="rock-gradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={c.rockLight} />
        <stop offset="0.45" stopColor={c.rockMid} />
        <stop offset="0.8" stopColor={c.rockDark} />
        <stop offset="1" stopColor={c.rockTip} />
      </linearGradient>
      {ISLANDS.map(({ id }) => (
        <radialGradient key={id} id={`surface-${id}`} cx="0.45" cy="0.35" r="0.7">
          <stop offset="0" stopColor={ISLAND_COLOURS[id].light} />
          <stop offset="1" stopColor={ISLAND_COLOURS[id].main} />
        </radialGradient>
      ))}
      <filter id="soft-glow" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="4" />
      </filter>

      {/* Lines: user-space region, because a vertical line has a zero-width bounding box. */}
      <filter id="line-glow" filterUnits="userSpaceOnUse" x="0" y="0" width={VIEW_WIDTH} height={VIEW_HEIGHT}>
        <feGaussianBlur stdDeviation="3.5" />
      </filter>

      {/* Memory ball platform */}
      <linearGradient id="platform-side" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={c.platformSide} />
        <stop offset="0.45" stopColor={c.platformTop} />
        <stop offset="1" stopColor={c.platformShade} />
      </linearGradient>
      <radialGradient id="platform-glow">
        <stop offset="0" stopColor={c.platformGlow} stopOpacity="0.95" />
        <stop offset="1" stopColor={c.platformGlow} stopOpacity="0" />
      </radialGradient>
    </defs>
  )
}

export default SceneDefs

import { palette as c } from './palette'
import { HORIZON_Y, LIP_Y, VIEW_HEIGHT } from './layout'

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
    </defs>
  )
}

export default SceneDefs

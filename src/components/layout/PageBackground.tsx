import { palette as c } from '../../scene/palette'

/** One soft cloud: overlapping circles on a flat base. */
function Cloud({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="18" rx="110" ry="22" fill={c.pageCloudShade} />
      <circle cx="-55" cy="4" r="34" fill={c.pageCloud} />
      <circle cx="-5" cy="-14" r="48" fill={c.pageCloud} />
      <circle cx="50" cy="2" r="36" fill={c.pageCloud} />
      <rect x="-90" y="4" width="180" height="26" rx="13" fill={c.pageCloud} />
    </g>
  )
}

/**
 * The still background behind every page: a deep purple sky (pages.css), a few faint clouds
 * and a soft glow at the bottom. The same on every page, Contact included.
 */
function PageBackground() {
  return (
    <div className="page-background" aria-hidden="true">
      <svg className="page-background__clouds" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" focusable="false">
        <g opacity="0.8">
          <Cloud x={170} y={150} s={0.9} />
          <Cloud x={1250} y={110} s={1.1} />
          <Cloud x={760} y={330} s={0.6} />
          <Cloud x={110} y={620} s={0.7} />
          <Cloud x={1330} y={560} s={0.8} />
        </g>
      </svg>
    </div>
  )
}

export default PageBackground

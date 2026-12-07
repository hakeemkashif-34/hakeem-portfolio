type CloudProps = {
  x: number
  y: number
  scale: number
  flip?: boolean
}

/** One soft, puffy cloud. Drawn around (0, 0) with a flat base at y = 0. */
function Cloud({ x, y, scale, flip = false }: CloudProps) {
  const sx = flip ? -scale : scale
  return (
    <g transform={`translate(${x} ${y}) scale(${sx} ${scale})`}>
      <g className="cloud" fill="url(#cloud-gradient)">
        <ellipse cx="0" cy="-8" rx="150" ry="20" />
        <circle cx="-95" cy="-22" r="30" />
        <circle cx="-48" cy="-42" r="46" />
        <circle cx="10" cy="-56" r="58" />
        <circle cx="68" cy="-36" r="42" />
        <circle cx="112" cy="-18" r="28" />
      </g>
    </g>
  )
}

export default Cloud

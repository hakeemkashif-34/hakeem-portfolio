import { VIEW_HEIGHT, VIEW_WIDTH } from '../layout'

/** Sky, drawn past every edge so parallax never shows a gap. */
function Sky() {
  return (
    <g id="layer-sky">
      <rect x="-60" y="-60" width={VIEW_WIDTH + 120} height={VIEW_HEIGHT + 120} fill="url(#sky-gradient)" />
    </g>
  )
}

export default Sky

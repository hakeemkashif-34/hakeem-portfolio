import { VIEW_HEIGHT, VIEW_WIDTH } from '../layout'

/** Soft lavender haze settling into the bottom of the canyon. No blur filters. */
function Haze() {
  return (
    <g id="layer-haze">
      <rect x="-40" y="720" width={VIEW_WIDTH + 80} height={VIEW_HEIGHT - 720 + 40} fill="url(#haze-gradient)" />
      <rect x="-40" y="880" width={VIEW_WIDTH + 80} height={VIEW_HEIGHT - 880 + 40} fill="url(#haze-gradient)" />
    </g>
  )
}

export default Haze

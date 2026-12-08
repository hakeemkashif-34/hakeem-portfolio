import { VIEW_HEIGHT, VIEW_WIDTH } from '../layout'

/** A thin lavender mist band partway down, then the dark abyss at the bottom. No blur filters. */
function Haze() {
  return (
    <g id="layer-haze">
      <rect x="-60" y="700" width={VIEW_WIDTH + 120} height="220" fill="url(#haze-gradient)" />
      <rect x="-60" y="860" width={VIEW_WIDTH + 120} height={VIEW_HEIGHT - 860 + 60} fill="url(#abyss-gradient)" />
    </g>
  )
}

export default Haze

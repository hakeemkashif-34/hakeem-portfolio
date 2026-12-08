import { VIEW_HEIGHT, VIEW_WIDTH } from '../layout'

/** Deep night-blue sky for the opening sequence. Fades out when day comes. */
function NightSky() {
  return <rect className="night-layer" x="-60" y="-60" width={VIEW_WIDTH + 120} height={VIEW_HEIGHT + 120} fill="url(#night-sky)" />
}

export default NightSky

import { VIEW_HEIGHT, VIEW_WIDTH } from '../layout'

/**
 * Dark wash over everything behind the islands during the opening sequence:
 * faint at the top so the shelves still show, near-black in the canyon. Fades out when day comes.
 */
function NightVeil() {
  return <rect className="night-layer" x="-80" y="-80" width={VIEW_WIDTH + 160} height={VIEW_HEIGHT + 160} fill="url(#night-veil)" />
}

export default NightVeil

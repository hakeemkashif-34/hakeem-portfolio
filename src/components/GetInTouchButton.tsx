import { Link } from 'react-router'
import { site } from '../content/site'
import { prefetchPage } from '../navigation/pageLoaders'

/** Pill in the bottom right of the home scene that opens the Contact page. Fades in after the intro. */
function GetInTouchButton({ shown }: { shown: boolean }) {
  return (
    <Link
      to="/contact"
      className={`get-in-touch${shown ? ' get-in-touch--shown' : ''}`}
      // Hidden from keyboard and screen readers until it shows.
      tabIndex={shown ? undefined : -1}
      aria-hidden={shown ? undefined : true}
      onPointerEnter={() => prefetchPage('contact')}
      onFocus={() => prefetchPage('contact')}
    >
      {site.ui.getInTouch}
    </Link>
  )
}

export default GetInTouchButton

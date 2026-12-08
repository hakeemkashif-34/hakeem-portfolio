import { Link } from 'react-router'
import { site } from '../content/site'
import { prefetchPage } from '../navigation/pageLoaders'
import PeekingFigure from './PeekingFigure'

/**
 * Pill in the top right of the home scene that opens the Contact page. Fades in after the intro.
 * A small figure peeks out from behind its left edge every so often.
 */
function GetInTouchButton({ shown }: { shown: boolean }) {
  return (
    <div className={`get-in-touch${shown ? ' get-in-touch--shown' : ''}`}>
      <PeekingFigure side="left" active={shown} size={44} />
      <Link
        to="/contact"
        className="get-in-touch__link"
        // Hidden from keyboard and screen readers until it shows.
        tabIndex={shown ? undefined : -1}
        aria-hidden={shown ? undefined : true}
        onPointerEnter={() => prefetchPage('contact')}
        onFocus={() => prefetchPage('contact')}
      >
        {site.ui.getInTouch}
      </Link>
    </div>
  )
}

export default GetInTouchButton

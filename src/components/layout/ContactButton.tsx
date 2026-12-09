import { NavLink } from 'react-router'
import { site } from '../../content/site'
import { prefetchPage } from '../../navigation/pageLoaders'
import PeekingFigure from '../PeekingFigure'

/**
 * The Contact button on the right of the top bar, on every page. Styled like "Get in touch" on the home scene,
 * with the small figure peeking out from behind its left edge.
 */
function ContactButton() {
  return (
    <div className="top-bar__contact">
      <PeekingFigure side="left" size={34} />
      <NavLink
        to={site.contact.path}
        className="get-in-touch__link get-in-touch__link--bar"
        onPointerEnter={() => prefetchPage('contact')}
        onFocus={() => prefetchPage('contact')}
      >
        {site.contact.label}
      </NavLink>
    </div>
  )
}

export default ContactButton

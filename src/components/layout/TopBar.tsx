import { site } from '../../content/site'
import DocButton from '../ui/DocButton'
import MainNav from './MainNav'
import MobileMenu from './MobileMenu'

/** Name (plain text) on the left, pill nav in the centre, resume on the right. The nav folds into a menu on narrow screens. */
function TopBar() {
  return (
    <header className="top-bar">
      <div className="top-bar__inner">
        <p className="top-bar__brand">
          <span className="avatar" aria-hidden="true">
            {site.initials}
          </span>
          <span className="top-bar__name">{site.name}</span>
        </p>
        <nav className="top-bar__nav" aria-label={site.ui.mainNav}>
          <MainNav className="main-nav--pill" peek />
          <MobileMenu />
        </nav>
        <DocButton doc="resume" label={site.ui.viewResume} className="top-bar__resume" />
      </div>
    </header>
  )
}

export default TopBar

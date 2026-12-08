import { site } from '../../content/site'
import MainNav from './MainNav'
import MobileMenu from './MobileMenu'
import ContactButton from './ContactButton'

/**
 * Name as an HTML tag (<HakeemKashif />, not a link) on the left, pill nav in the centre, Contact button on the right.
 * The nav folds into a menu on narrow screens.
 */
function TopBar() {
  return (
    <header className="top-bar">
      <div className="top-bar__inner">
        <p className="top-bar__brand">
          <span className="visually-hidden">{site.name}</span>
          <span className="name-tag" aria-hidden="true">
            <span className="name-tag__bracket">&lt;</span>
            <span className="name-tag__name">{site.nameTag}</span>
            <span className="name-tag__bracket"> /&gt;</span>
          </span>
        </p>
        <nav className="top-bar__nav" aria-label={site.ui.mainNav}>
          <MainNav className="main-nav--pill" />
          <MobileMenu />
        </nav>
        <ContactButton />
      </div>
    </header>
  )
}

export default TopBar

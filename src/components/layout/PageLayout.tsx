import { Outlet, useLocation } from 'react-router'
import { site } from '../../content/site'
import { accentVars, pageThemeVars } from '../../styles/theme'
import TopBar from './TopBar'
import PageBackground from './PageBackground'
import { accentFor } from './navAccent'
import '../../styles/pages.css'

/** Shared frame for every page except home: calm sky, top bar, and the page itself. */
function PageLayout() {
  const { pathname } = useLocation()
  return (
    <div className="page-app" style={{ ...pageThemeVars, ...accentVars(accentFor(pathname)) }}>
      <a className="skip-link" href="#content">
        {site.ui.skipToContent}
      </a>
      <PageBackground />
      <TopBar />
      {/* The key restarts the fade-in on each new page. */}
      <main id="content" className="page" key={pathname} tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  )
}

export default PageLayout

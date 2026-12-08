import type { CSSProperties } from 'react'
import { NavLink } from 'react-router'
import { site } from '../../content/site'
import { accentVars } from '../../styles/theme'

/** The pill nav. The current page is marked with its island's colour. Contact is a separate button (ContactButton). */
function MainNav({ className = '', onNavigate }: { className?: string; onNavigate?: () => void }) {
  return (
    <ul className={`main-nav ${className}`.trim()}>
      {site.nav.map((item) => (
        <li key={item.path} className="main-nav__item">
          <NavLink
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) => `main-nav__link${isActive ? ' main-nav__link--active' : ''}`}
            style={accentVars(item.accent) as CSSProperties}
            onClick={onNavigate}
          >
            {item.label}
          </NavLink>
        </li>
      ))}
    </ul>
  )
}

export default MainNav

import type { CSSProperties } from 'react'
import { NavLink } from 'react-router'
import { site } from '../../content/site'
import { accentVars } from '../../styles/theme'
import PeekingFigure from '../PeekingFigure'

/** The pill nav. The current page is filled with its island's colour. With `peek`, a small figure peeks out beside Contact. */
function MainNav({ className = '', onNavigate, peek = false }: { className?: string; onNavigate?: () => void; peek?: boolean }) {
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
          {peek && item.path === '/contact' && <PeekingFigure side="right" size={30} />}
        </li>
      ))}
    </ul>
  )
}

export default MainNav

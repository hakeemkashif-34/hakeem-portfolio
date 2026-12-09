import { site } from '../../content/site'
import type { Accent } from '../../styles/theme'

/** The nav item a path belongs to (for example /projects/spotr belongs to Projects). */
export function navItemFor(pathname: string) {
  return site.nav.find((item) => item.path !== '/' && (pathname === item.path || pathname.startsWith(`${item.path}/`)))
}

/** The accent colour of the page at this path. */
export const accentFor = (pathname: string): Accent => navItemFor(pathname)?.accent ?? 'home'

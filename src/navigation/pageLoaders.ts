import type { ComponentType } from 'react'
import type { IslandId } from '../scene/layout'

type Loader = () => Promise<ComponentType>

/**
 * Each page's code, loaded on demand. The router and the island hover prefetch share these,
 * so a page is only downloaded once.
 */
export const pageLoaders = {
  layout: async () => (await import('../components/layout/PageLayout')).default,
  experience: async () => (await import('../islands/experience/ExperiencePage')).default,
  projects: async () => (await import('../islands/projects/ProjectsPage')).default,
  projectDetail: async () => (await import('../islands/projects/ProjectDetailPage')).default,
  about: async () => (await import('../islands/about/AboutPage')).default,
  leadership: async () => (await import('../islands/leadership/LeadershipPage')).default,
  education: async () => (await import('../islands/education/EducationPage')).default,
  contact: async () => (await import('../pages/contact/ContactPage')).default,
  notFound: async () => (await import('../pages/NotFoundPage')).default,
} satisfies Record<string, Loader>

export type PageKey = keyof typeof pageLoaders

/** Start downloading a page (and the shared layout) before it is needed. Errors are ignored here. */
export function prefetchPage(key: PageKey) {
  void pageLoaders.layout().catch(() => {})
  void pageLoaders[key]().catch(() => {})
}

/** Which page each island opens. */
export const ISLAND_PAGES: Record<IslandId, { path: string; page: PageKey }> = {
  work: { path: '/experience', page: 'experience' },
  projects: { path: '/projects', page: 'projects' },
  about: { path: '/about', page: 'about' },
  leadership: { path: '/leadership', page: 'leadership' },
  education: { path: '/education', page: 'education' },
}

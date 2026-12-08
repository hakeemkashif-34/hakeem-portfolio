import type { ComponentType } from 'react'
import { createBrowserRouter } from 'react-router'
import RootLayout from './pages/RootLayout'
import HomePage from './pages/HomePage'
import { pageLoaders } from './navigation/pageLoaders'

/** Lazy route: the page's code downloads the first time it is visited. */
const page = (load: () => Promise<ComponentType>) => ({ lazy: { Component: load } })

export const router = createBrowserRouter([
  {
    Component: RootLayout,
    HydrateFallback: () => null,
    children: [
      // The scene loads with the site, so home stays fast.
      { index: true, Component: HomePage },
      {
        ...page(pageLoaders.layout),
        children: [
          { path: 'experience', ...page(pageLoaders.experience) },
          { path: 'projects', ...page(pageLoaders.projects) },
          { path: 'projects/:slug', ...page(pageLoaders.projectDetail) },
          { path: 'about', ...page(pageLoaders.about) },
          { path: 'leadership', ...page(pageLoaders.leadership) },
          { path: 'education', ...page(pageLoaders.education) },
          { path: 'contact', ...page(pageLoaders.contact) },
          { path: '*', ...page(pageLoaders.notFound) },
        ],
      },
    ],
  },
])

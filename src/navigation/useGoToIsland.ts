import { useCallback } from 'react'
import { useNavigate } from 'react-router'
import type { IslandId } from '../scene/layout'
import { ISLAND_PAGES, prefetchPage } from './pageLoaders'
import { isTravelling, runTravel } from './travel'

/**
 * Opens an island's page. The memory ball plays first (see travel.ts); clicks during it are ignored.
 * With reduced motion, or a skip, the page opens straight away.
 */
export function useGoToIsland() {
  const navigate = useNavigate()
  return useCallback(
    async (id: IslandId) => {
      if (isTravelling()) return
      const { path, page } = ISLAND_PAGES[id]
      // Load the page while the ball travels, so it opens the moment the ball arrives.
      prefetchPage(page)
      if (await runTravel(id)) await navigate(path)
    },
    [navigate],
  )
}

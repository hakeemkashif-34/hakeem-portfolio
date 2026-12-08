import { useCallback } from 'react'
import { useNavigate } from 'react-router'
import type { IslandId } from '../scene/layout'
import { ISLAND_PAGES } from './pageLoaders'

/**
 * Opens an island's page. This is the one place a travel animation goes:
 * Milestone 5 plays the memory ball and zoom here, then navigates.
 */
export function useGoToIsland() {
  const navigate = useNavigate()
  return useCallback(
    async (id: IslandId) => {
      // Milestone 5: await playMemoryBall(id) here.
      await navigate(ISLAND_PAGES[id].path)
    },
    [navigate],
  )
}

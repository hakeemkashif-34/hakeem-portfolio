import { createContext, useContext } from 'react'
import type { IslandId } from '../layout'

/** What clicking or pointing at an island does. Set by the page that shows the scene. */
export type IslandActions = {
  select: (id: IslandId) => void
  preview: (id: IslandId) => void
}

const noop = () => {}

export const IslandActionsContext = createContext<IslandActions>({ select: noop, preview: noop })

export const useIslandActions = () => useContext(IslandActionsContext)

import { useCallback, useState } from 'react'
import Scene from '../scene/Scene'
import type { IslandId } from '../scene/layout'
import { useGoToIsland } from '../navigation/useGoToIsland'
import { ISLAND_PAGES, prefetchPage } from '../navigation/pageLoaders'
import { usePageTitle } from '../navigation/usePageTitle'
import GetInTouchButton from '../components/GetInTouchButton'
import { sceneThemeVars } from '../styles/theme'

/** The islands scene, with the "Get in touch" button in the corner. */
function HomePage() {
  usePageTitle()
  const goToIsland = useGoToIsland()
  const [introDone, setIntroDone] = useState(false)
  const onIntroDone = useCallback(() => setIntroDone(true), [])
  const onSelectIsland = useCallback((id: IslandId) => void goToIsland(id), [goToIsland])
  const onPreviewIsland = useCallback((id: IslandId) => prefetchPage(ISLAND_PAGES[id].page), [])

  return (
    <main className="app app--scene" style={sceneThemeVars}>
      <Scene onSelectIsland={onSelectIsland} onPreviewIsland={onPreviewIsland} onIntroDone={onIntroDone} />
      <GetInTouchButton shown={introDone} />
    </main>
  )
}

export default HomePage

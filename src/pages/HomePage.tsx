import { useCallback, useState } from 'react'
import Scene from '../scene/Scene'
import PhoneScene from '../scene/phone/PhoneScene'
import type { IslandId } from '../scene/layout'
import { usePhoneLayout } from '../scene/usePhoneLayout'
import { useGoToIsland } from '../navigation/useGoToIsland'
import { ISLAND_PAGES, prefetchPage } from '../navigation/pageLoaders'
import { usePageTitle } from '../navigation/usePageTitle'
import GetInTouchButton from '../components/GetInTouchButton'
import { sceneThemeVars } from '../styles/theme'

/** The islands scene, with the "Get in touch" button in the corner. Phones get a scrolling, stacked version. */
function HomePage() {
  usePageTitle()
  const phone = usePhoneLayout()
  const goToIsland = useGoToIsland()
  const [introDone, setIntroDone] = useState(false)
  const onIntroDone = useCallback(() => setIntroDone(true), [])
  const onSelectIsland = useCallback((id: IslandId) => void goToIsland(id), [goToIsland])
  const onPreviewIsland = useCallback((id: IslandId) => prefetchPage(ISLAND_PAGES[id].page), [])
  const SceneView = phone ? PhoneScene : Scene

  return (
    <main className={`app ${phone ? 'app--phone' : 'app--scene'}`} style={sceneThemeVars}>
      <SceneView key={phone ? 'phone' : 'desktop'} onSelectIsland={onSelectIsland} onPreviewIsland={onPreviewIsland} onIntroDone={onIntroDone} />
      <GetInTouchButton shown={introDone} compact={phone} />
    </main>
  )
}

export default HomePage

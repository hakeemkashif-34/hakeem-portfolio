import type { CSSProperties } from 'react'
import Scene from './scene/Scene'
import { palette } from './scene/palette'

// Title colours come from the scene palette, so everything is tuned in one place.
const themeVars = {
  '--sky-top': palette.skyTop,
  '--title-text': palette.titleText,
  '--title-glow': palette.titleGlow,
} as CSSProperties

function App() {
  return (
    <main className="app" style={themeVars}>
      <Scene />
      <h1 className="app__title">Hakeem's World</h1>
    </main>
  )
}

export default App

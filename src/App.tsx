import type { CSSProperties } from 'react'
import Scene from './scene/Scene'
import { palette } from './scene/palette'

// Text colours come from the scene palette, so everything is tuned in one place.
const themeVars = {
  '--sky-top': palette.skyTop,
  '--title-text': palette.titleText,
  '--title-glow': palette.titleGlow,
  '--prompt-text': palette.cream,
} as CSSProperties

function App() {
  return (
    <main className="app" style={themeVars}>
      <Scene />
    </main>
  )
}

export default App

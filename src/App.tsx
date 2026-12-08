import type { CSSProperties } from 'react'
import Scene from './scene/Scene'
import { palette } from './scene/palette'

// Text colours come from the scene palette, so everything is tuned in one place.
const themeVars = {
  '--sky-top': palette.skyTop,
  '--title-text': palette.titleText,
  '--title-glow': palette.titleGlow,
  '--prompt-backing': palette.promptBacking,
  '--memory-text': palette.memoryText,
  '--memory-glow': palette.memoryGlow,
  '--line-core': palette.lineCore,
  '--line-glow-soft': `${palette.lineGlow}80`,
  '--line-glow-faint': `${palette.lineGlow}2e`,
  '--sparkle': palette.sparkle,
  '--dust': palette.dust,
  '--night-title': palette.nightTitle,
  '--night-title-glow': palette.nightTitleGlow,
} as CSSProperties

function App() {
  return (
    <main className="app" style={themeVars}>
      <Scene />
    </main>
  )
}

export default App

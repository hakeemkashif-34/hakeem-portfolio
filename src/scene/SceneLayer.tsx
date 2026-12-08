import type { ReactNode } from 'react'
import { VIEW_HEIGHT, VIEW_WIDTH } from './layout'

/** One full-screen, still SVG layer of the scene. Nothing inside it should move: moving parts are sprites. */
function SceneLayer({ children }: { children: ReactNode }) {
  return (
    <svg className="scene" viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {children}
    </svg>
  )
}

export default SceneLayer

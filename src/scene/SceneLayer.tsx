import type { ReactNode } from 'react'
import { PARALLAX, VIEW_HEIGHT, VIEW_WIDTH } from './layout'

type SceneLayerProps = {
  /** Which parallax amount this layer uses. */
  depth: keyof typeof PARALLAX
  /** Only the island layer takes pointer events. */
  interactive?: boolean
  children: ReactNode
}

/** One full-screen SVG layer of the scene. All layers share the same viewBox and slice crop. */
function SceneLayer({ depth, interactive = false, children }: SceneLayerProps) {
  return (
    <svg
      className={`scene${interactive ? ' scene--interactive' : ''}`}
      data-parallax={depth}
      viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}

export default SceneLayer

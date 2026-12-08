import type { CSSProperties } from 'react'
import { palette as c } from '../palette'
import { ISLANDS } from '../layout'
import { viewBoxToScreen, type SceneTransform } from '../viewport'
import IslandLabel from './IslandLabel'

/** HTML overlay that keeps each label pinned just above its island at any window size. */
function IslandLabels({ transform }: { transform: SceneTransform }) {
  const style = {
    '--scene-scale': transform.scale,
    '--label-bg': c.labelBg,
    '--label-text': c.labelText,
    '--label-glow': c.lineGlow,
  } as CSSProperties

  return (
    <div className="island-labels" data-parallax="islands" style={style}>
      {ISLANDS.map((island) => {
        const anchor = viewBoxToScreen({ x: island.cx, y: island.labelY }, transform)
        return (
          <div key={island.id} className="island-label-anchor" data-island-anchor={island.id} style={{ left: anchor.x, top: anchor.y }}>
            <IslandLabel island={island} />
          </div>
        )
      })}
    </div>
  )
}

export default IslandLabels

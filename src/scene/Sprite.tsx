import type { ReactNode, SVGProps } from 'react'
import type { SceneTransform } from './viewport'
import { boxStyle, type Box } from './box'

type SpriteProps = Omit<SVGProps<SVGSVGElement>, 'viewBox'> & {
  box: Box
  scene: SceneTransform
  children: ReactNode
}

/**
 * A small SVG that covers only `box`, drawn in the scene's own viewBox units.
 * Anything that moves is a sprite, so moving it shifts a small layer instead of redrawing the whole screen.
 */
function Sprite({ box, scene, className, style, children, ...rest }: SpriteProps) {
  return (
    <svg
      className={`sprite${className ? ` ${className}` : ''}`}
      viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`}
      style={{ ...boxStyle(box, scene), ...style }}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  )
}

export default Sprite

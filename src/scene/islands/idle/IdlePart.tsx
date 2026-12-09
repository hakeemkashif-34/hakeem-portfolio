import type { ReactNode } from 'react'
import type { Box } from '../../box'
import type { Point } from '../../layout'

type IdlePartProps = {
  /** Screen pixels per viewBox unit. */
  s: number
  /** Where the part sits, in the island's own units (0, 0 is the centre of the top surface). */
  box: Box
  /** Top-left of the part this one is nested in (island units). Top-level parts leave it out. */
  parent?: Point
  /** The point it turns and scales around (island units). Defaults to the box centre. */
  origin?: Point
  /** Name useIslandIdle looks for. Static parts leave it out. */
  name?: string
  /** Hide anything outside the box (a screen the code scrolls inside). */
  clip?: boolean
  /** Starts hidden; useIslandIdle fades it in. */
  hidden?: boolean
  /** SVG art for this part, drawn in island units. */
  children?: ReactNode
  /** Parts that move with this one (a forearm on an upper arm). */
  parts?: ReactNode
}

/**
 * One moving piece of an island, as its own small layer over the art.
 * It is moved only by CSS transform and opacity, so the island itself is never redrawn.
 */
function IdlePart({ s, box, parent = { x: 0, y: 0 }, origin, name, clip, hidden, children, parts }: IdlePartProps) {
  const o = origin ?? { x: box.x + box.w / 2, y: box.y + box.h / 2 }
  return (
    <div
      className={`idle-part${clip ? ' idle-part--clip' : ''}`}
      data-idle={name}
      style={{
        left: (box.x - parent.x) * s,
        top: (box.y - parent.y) * s,
        width: box.w * s,
        height: box.h * s,
        transformOrigin: `${((o.x - box.x) * s).toFixed(2)}px ${((o.y - box.y) * s).toFixed(2)}px`,
        opacity: hidden ? 0 : undefined,
      }}
    >
      {children && (
        <svg viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`} aria-hidden="true" focusable="false">
          {children}
        </svg>
      )}
      {parts}
    </div>
  )
}

export default IdlePart

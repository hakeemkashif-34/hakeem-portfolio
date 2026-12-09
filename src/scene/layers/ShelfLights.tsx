import { SHELF_SECTIONS } from '../layout'
import { ISLAND_COLOURS } from '../islands/islandColours'
import { boxStyle } from '../box'
import type { SceneTransform } from '../viewport'
import { SHELF_TOP, base } from './shelfData'

/**
 * A soft glow over each shelf section that shows while its island is hovered.
 * Each is a tiny CSS layer that only fades, so the shelves themselves are never redrawn.
 */
function ShelfLights({ transform }: { transform: SceneTransform }) {
  return (
    <>
      {SHELF_SECTIONS.map((s) => (
        <div
          key={s.id}
          className="shelf-glow"
          data-shelf-glow={s.id}
          style={{
            ...boxStyle({ x: s.left, y: SHELF_TOP - 20, w: s.right - s.left, h: base - SHELF_TOP + 20 }, transform),
            background: `radial-gradient(60% 60% at 50% 60%, ${ISLAND_COLOURS[s.id].light}99, ${ISLAND_COLOURS[s.id].light}00)`,
          }}
        />
      ))}
    </>
  )
}

export default ShelfLights

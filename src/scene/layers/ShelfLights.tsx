import { SHELF_SECTIONS } from '../layout'
import { ISLAND_COLOURS } from '../islands/islandColours'
import { boxStyle } from '../box'
import { viewBoxToScreen, type SceneTransform } from '../viewport'
import { BALL_R, SHELF_TOP, TWINKLES, base } from './shelfData'

/**
 * Lights over the shelves: twinkling balls, and a soft glow per section that shows while its island is hovered.
 * Each is a tiny CSS layer that only fades, so the shelves themselves are never redrawn.
 */
function ShelfLights({ transform }: { transform: SceneTransform }) {
  const size = BALL_R * 2.4 * transform.scale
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
      {TWINKLES.map((p, i) => {
        const at = viewBoxToScreen(p, transform)
        return <div key={i} className="shelf-twinkle" style={{ left: at.x - size / 2, top: at.y - size / 2, width: size, height: size }} />
      })}
    </>
  )
}

export default ShelfLights

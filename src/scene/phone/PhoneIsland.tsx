import type { CSSProperties } from 'react'
import { palette as c } from '../palette'
import { islandBox, type IslandSpec } from '../layout'
import { ISLAND_ART } from '../islands/islandArt'
import { ISLAND_COLOURS } from '../islands/islandColours'
import IslandGlow from '../islands/IslandGlow'
import IslandLabel from '../islands/IslandLabel'
import IslandIdle from '../islands/idle/IslandIdle'
import { useIslandActions } from '../islands/islandActions'
import { BALL_SIZE } from '../memoryBall/memoryBallTiming'

/**
 * One island in the phone stack: its label, then the island, centred.
 * Inside, back to front: glow, the art, its dark shade (night), the moving pieces, and the memory ball that drops onto it.
 * `s` is screen pixels per viewBox unit.
 */
function PhoneIsland({ island, s, index }: { island: IslandSpec; s: number; index: number }) {
  const Art = ISLAND_ART[island.id]
  const box = islandBox(island)
  const viewBox = `${box.x} ${box.y} ${box.w} ${box.h}`
  const actions = useIslandActions()
  const colours = ISLAND_COLOURS[island.id]
  const artId = `island-art-${island.id}`
  const surface = { left: (island.cx - box.x) * s, top: (island.topY - box.y) * s }

  return (
    <li className="phone-island-item">
      <div className="phone-island__label" data-island-anchor={island.id}>
        <IslandLabel island={island} />
      </div>
      <div
        className="phone-island"
        data-island-wrap={island.id}
        data-phone-island={island.id}
        style={
          {
            width: box.w * s,
            height: box.h * s,
            // The label's bottom sits where it does on desktop: just above the island's tallest art.
            marginTop: -(island.labelY - box.y) * s,
            '--bob-delay': `${(-index * 0.9).toFixed(1)}s`,
            '--ball-r': `${BALL_SIZE.radius * s}px`,
            '--ball-light': colours.light,
            '--ball-main': colours.main,
            '--ball-dark': colours.dark,
          } as CSSProperties
        }
      >
        <div className="phone-island__float">
          <IslandGlow island={island} box={box} scale={s} />
          <svg className="island-art" viewBox={viewBox} aria-hidden="true" focusable="false">
            <g
              id={artId}
              className="island"
              data-island-group={island.id}
              transform={`translate(${island.cx} ${island.topY})`}
              // The label is the keyboard way in, so the art itself stays out of the tab order.
              onClick={() => actions.select(island.id)}
            >
              <Art island={island} />
            </g>
          </svg>
          <svg className="island-shade" viewBox={viewBox} aria-hidden="true" focusable="false">
            <mask id={`${artId}-mask`} style={{ maskType: 'alpha' }}>
              <use href={`#${artId}`} />
            </mask>
            <rect x={box.x} y={box.y} width={box.w} height={box.h} fill={c.islandShade} mask={`url(#${artId}-mask)`} />
          </svg>
          <IslandIdle island={island} box={box} s={s} />
          <div className="memory-ball__flash" style={surface} />
          <div className="phone-ball" style={surface}>
            <div className="memory-ball__glow" />
            <div className="memory-ball__body" />
          </div>
        </div>
      </div>
    </li>
  )
}

export default PhoneIsland

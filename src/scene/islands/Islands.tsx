import type { ComponentType, CSSProperties } from 'react'
import { palette as c } from '../palette'
import { ISLANDS, islandBox, type IslandId, type IslandSpec } from '../layout'
import { boxStyle } from '../box'
import type { SceneTransform } from '../viewport'
import WorkIsland from './WorkIsland'
import ProjectsIsland from './ProjectsIsland'
import AboutIsland from './AboutIsland'
import LeadershipIsland from './LeadershipIsland'
import EducationIsland from './EducationIsland'
import IslandGlow from './IslandGlow'
import RisingParticles from './RisingParticles'
import { useIslandActions } from './islandActions'
import IslandIdle from './idle/IslandIdle'

const ISLAND_ART: Record<IslandId, ComponentType<{ island: IslandSpec }>> = {
  work: WorkIsland,
  projects: ProjectsIsland,
  about: AboutIsland,
  leadership: LeadershipIsland,
  education: EducationIsland,
}

/**
 * One island as its own small layer. The wrapper is what bobs, lifts and scales (a cheap CSS transform).
 * Inside, back to front: hover glow, the art, twinkle lights (added by useIslandMotion),
 * a dark shade in the island's exact shape (fades in to dim it), the moving pieces (idle/, run by useIslandIdle,
 * dimmed with a matching brightness), and rising particles.
 */
function IslandSprite({ island, transform }: { island: IslandSpec; transform: SceneTransform }) {
  const Art = ISLAND_ART[island.id]
  const box = islandBox(island)
  const viewBox = `${box.x} ${box.y} ${box.w} ${box.h}`
  const s = transform.scale
  const style: CSSProperties = {
    ...boxStyle(box, transform),
    // Scale around the top surface centre.
    transformOrigin: `${((island.cx - box.x) * s).toFixed(1)}px ${((island.topY - box.y) * s).toFixed(1)}px`,
  }
  const artId = `island-art-${island.id}`
  const actions = useIslandActions()

  return (
    <div className="island-wrap" data-island-wrap={island.id} style={style}>
      <IslandGlow island={island} box={box} scale={s} />
      <svg className="island-art" viewBox={viewBox} aria-hidden="true" focusable="false">
        <g
          id={artId}
          className="island"
          data-island-group={island.id}
          transform={`translate(${island.cx} ${island.topY})`}
          // The label button next to it is the keyboard way in, so the art itself stays out of the tab order.
          onClick={() => actions.select(island.id)}
          onPointerEnter={() => actions.preview(island.id)}
        >
          <Art island={island} />
        </g>
      </svg>
      <div className="island-twinkles" data-island-twinkles={island.id} />
      <svg className="island-shade" viewBox={viewBox} aria-hidden="true" focusable="false">
        <mask id={`${artId}-mask`} style={{ maskType: 'alpha' }}>
          <use href={`#${artId}`} />
        </mask>
        <rect x={box.x} y={box.y} width={box.w} height={box.h} fill={c.islandShade} mask={`url(#${artId}-mask)`} />
      </svg>
      <IslandIdle island={island} box={box} s={s} />
      <RisingParticles island={island} box={box} scale={s} />
    </div>
  )
}

/** All 5 islands in place. */
function Islands({ transform }: { transform: SceneTransform }) {
  return (
    <>
      {ISLANDS.map((island) => (
        <IslandSprite key={island.id} island={island} transform={transform} />
      ))}
    </>
  )
}

export default Islands

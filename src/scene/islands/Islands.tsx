import type { ComponentType } from 'react'
import { ISLANDS, type IslandId, type IslandSpec } from '../layout'
import WorkIsland from './WorkIsland'
import ProjectsIsland from './ProjectsIsland'
import AboutIsland from './AboutIsland'
import LeadershipIsland from './LeadershipIsland'
import EducationIsland from './EducationIsland'
import IslandGlow from './IslandGlow'
import RisingParticles from './RisingParticles'

const ISLAND_ART: Record<IslandId, ComponentType<{ island: IslandSpec }>> = {
  work: WorkIsland,
  projects: ProjectsIsland,
  about: AboutIsland,
  leadership: LeadershipIsland,
  education: EducationIsland,
}

/** All 5 islands in place. The inner group is the one that bobs, lifts and scales. */
function Islands() {
  return (
    <g id="layer-islands">
      {ISLANDS.map((island) => {
        const Art = ISLAND_ART[island.id]
        return (
          <g key={island.id} transform={`translate(${island.cx} ${island.topY})`}>
            <g className="island" data-island-group={island.id}>
              <IslandGlow island={island} />
              <Art island={island} />
              <RisingParticles island={island} />
            </g>
          </g>
        )
      })}
    </g>
  )
}

export default Islands

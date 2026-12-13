import type { ComponentType } from 'react'
import type { IslandId, IslandSpec } from '../layout'
import WorkIsland from './WorkIsland'
import ProjectsIsland from './ProjectsIsland'
import AboutIsland from './AboutIsland'
import LeadershipIsland from './LeadershipIsland'
import EducationIsland from './EducationIsland'

/** Each island's art, by id. Shared by the desktop scene and the phone stack. */
export const ISLAND_ART: Record<IslandId, ComponentType<{ island: IslandSpec }>> = {
  work: WorkIsland,
  projects: ProjectsIsland,
  about: AboutIsland,
  leadership: LeadershipIsland,
  education: EducationIsland,
}

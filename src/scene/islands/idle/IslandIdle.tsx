import type { ComponentType } from 'react'
import { OBJECT_SCALE, type IslandId, type IslandSpec } from '../../layout'
import type { Box } from '../../box'
import WorkIdle from './WorkIdle'
import ProjectsIdle from './ProjectsIdle'
import AboutIdle from './AboutIdle'
import LeadershipIdle from './LeadershipIdle'
import EducationIdle from './EducationIdle'

const IDLE: Record<IslandId, ComponentType<{ s: number }>> = {
  work: WorkIdle,
  projects: ProjectsIdle,
  about: AboutIdle,
  leadership: LeadershipIdle,
  education: EducationIdle,
}

/**
 * The island's moving pieces, over its art. Anchored at the centre of the top surface,
 * inside the island's wrapper so they bob, lift and dim with it.
 */
function IslandIdle({ island, box, s }: { island: IslandSpec; box: Box; s: number }) {
  const Idle = IDLE[island.id]
  return (
    <div className="island-idle" data-island-idle={island.id} style={{ left: (island.cx - box.x) * s, top: (island.topY - box.y) * s }}>
      {/* The art's objects are drawn OBJECT_SCALE larger than island units (IslandBase), so these are too. */}
      <Idle s={s * OBJECT_SCALE} />
    </div>
  )
}

export default IslandIdle

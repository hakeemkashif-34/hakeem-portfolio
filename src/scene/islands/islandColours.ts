import { palette as c } from '../palette'
import type { IslandId } from '../layout'

export type IslandColours = { light: string; main: string; dark: string }

/** Each island's own surface colours, from the palette. */
export const ISLAND_COLOURS: Record<IslandId, IslandColours> = {
  work: { light: c.workLight, main: c.workMain, dark: c.workDark },
  projects: { light: c.projectsLight, main: c.projectsMain, dark: c.projectsDark },
  about: { light: c.aboutLight, main: c.aboutMain, dark: c.aboutDark },
  leadership: { light: c.leadershipLight, main: c.leadershipMain, dark: c.leadershipDark },
  education: { light: c.educationLight, main: c.educationMain, dark: c.educationDark },
}

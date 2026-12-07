// Shared scene geometry, in viewBox units (1920 x 1080).

export const VIEW_WIDTH = 1920
export const VIEW_HEIGHT = 1080

/** Where the far plateau meets the sky. */
export const HORIZON_Y = 430

/** Front edge of the plateau, where the cliff drops into the canyon. */
export const LIP_Y = 520

/** Horizontal band the islands float in (30% to 60% of the height). Keep it visually open. */
export const ISLAND_BAND = { top: 324, bottom: 648 } as const

/** Bottom-centre area kept free of foreground pillars, for the memory ball. */
export const CLEAR_ZONE = { left: 760, right: 1160, top: 800, bottom: 1080 } as const

/** Where the memory ball starts: bottom centre, inside the clear zone. */
export const MEMORY_BALL_START = { x: 960, y: 1000 } as const

/** At 16:10 screens, "slice" crops about 160 units off each side. Keep key art inside this. */
export const SAFE_X = { left: 160, right: 1760 } as const

// ---------------------------------------------------------------------------
// Islands
// ---------------------------------------------------------------------------

export type IslandId = 'work' | 'projects' | 'about' | 'leadership' | 'education'

export type Point = { readonly x: number; readonly y: number }

export type IslandSpec = {
  readonly id: IslandId
  /** Visible label text. */
  readonly name: string
  /** Horizontal centre. */
  readonly cx: number
  /** Y of the top surface centre. */
  readonly topY: number
  /** Width of the top surface. */
  readonly width: number
  /** Rock height, from the top surface down to the bottom tip. */
  readonly depth: number
  /** Where the bottom edge of the label sits (just above the objects under it). */
  readonly labelY: number
}

/**
 * The 5 islands, left to right, in a gentle arc: About Me highest and largest in the centre.
 * Art and labels may rise above ISLAND_BAND.top (to about y 280), but must stay clear of the clouds.
 */
export const ISLANDS: readonly IslandSpec[] = [
  { id: 'work', name: 'Work Experience', cx: 295, topY: 498, width: 250, depth: 140, labelY: 366 },
  { id: 'projects', name: 'Projects', cx: 605, topY: 470, width: 290, depth: 160, labelY: 372 },
  { id: 'about', name: 'About Me', cx: 960, topY: 440, width: 340, depth: 180, labelY: 346 },
  { id: 'leadership', name: 'Leadership', cx: 1315, topY: 470, width: 290, depth: 160, labelY: 384 },
  { id: 'education', name: 'Education', cx: 1625, topY: 498, width: 250, depth: 140, labelY: 384 },
]

/** Bottom tip of the rock, where the island's line connects. */
export const islandTip = (island: IslandSpec): Point => ({ x: island.cx, y: island.topY + island.depth })

/** Centre of the top surface, where the camera will zoom to. */
export const islandSurfaceCentre = (island: IslandSpec): Point => ({ x: island.cx, y: island.topY })

/** Key points for each island, keyed by id. Used by the lines now and the memory ball and zoom later. */
export const ISLAND_POINTS = Object.fromEntries(
  ISLANDS.map((island) => [island.id, { tip: islandTip(island), surfaceCentre: islandSurfaceCentre(island) }]),
) as Record<IslandId, { tip: Point; surfaceCentre: Point }>

/** Idle and hover motion, in viewBox units and seconds. */
export const ISLAND_MOTION = {
  bobAmplitude: 5,
  bobHalfCycleMin: 3.2,
  bobHalfCycleMax: 4.4,
  hoverLift: 8,
  hoverDuration: 0.4,
} as const

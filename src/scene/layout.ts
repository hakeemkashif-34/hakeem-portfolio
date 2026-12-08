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
export const MEMORY_BALL_START = { x: 960, y: 950 } as const

/** At 16:10 (e.g. 1440x900), "slice" crops 96 units off each side. Keep key art inside this. */
export const SAFE_X = { left: 110, right: 1810 } as const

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
  /**
   * Where the bottom edge of the label sits. Every label is the same distance (24 units, 20px at 1440x900)
   * above its island's tallest art: the glass tower, robot arm, house and hoop, arch, and bell tower.
   * Measured from the rendered art; re-measure if the art changes.
   */
  readonly labelY: number
}

/**
 * The 5 islands, left to right, in a gentle arc: About Me highest and largest in the centre.
 * The 4 outer islands share one size; About Me is a little bigger. Rims are 69 units apart,
 * the row is centred on 960, and the outer rims sit 12 units inside SAFE_X (about 26 units in from the screen edges at 1440x900).
 * Art and labels may rise above ISLAND_BAND.top (to about y 280), but must stay clear of the clouds.
 */
export const ISLANDS: readonly IslandSpec[] = [
  { id: 'work', name: 'Work Experience', cx: 260, topY: 520, width: 276, depth: 122, labelY: 340.8 },
  { id: 'projects', name: 'Projects', cx: 605, topY: 510, width: 276, depth: 122, labelY: 358.8 },
  { id: 'about', name: 'About Me', cx: 960, topY: 494, width: 296, depth: 132, labelY: 357.6 },
  { id: 'leadership', name: 'Leadership', cx: 1315, topY: 510, width: 276, depth: 122, labelY: 343.2 },
  { id: 'education', name: 'Education', cx: 1660, topY: 520, width: 276, depth: 122, labelY: 349.2 },
]

/** Objects on every island are drawn at this size, so they read clearly from a distance. */
export const OBJECT_SCALE = 1.14

/** Box (viewBox units) that holds an island's art, with room for its tallest objects and loose pebbles. */
export const islandBox = (island: IslandSpec) => ({
  x: island.cx - island.width / 2 - 45,
  y: island.topY - 230,
  w: island.width + 90,
  h: island.depth + 270,
})

/** Bottom tip of the rock, where the island's line connects. */
export const islandTip = (island: IslandSpec): Point => ({ x: island.cx, y: island.topY + island.depth })

/** Centre of the top surface. Marked by the dev-only debug overlay. */
export const islandSurfaceCentre = (island: IslandSpec): Point => ({ x: island.cx, y: island.topY })

/** Key points for each island, keyed by id. The lines and the memory ball end at the tip. */
export const ISLAND_POINTS = Object.fromEntries(
  ISLANDS.map((island) => [island.id, { tip: islandTip(island), surfaceCentre: islandSurfaceCentre(island) }]),
) as Record<IslandId, { tip: Point; surfaceCentre: Point }>

/** Idle and hover motion, in viewBox units and seconds. */
export const ISLAND_MOTION = {
  bobAmplitude: 5,
  bobHalfCycleMin: 3.2,
  bobHalfCycleMax: 4.4,
  hoverLift: 8,
  hoverScale: 1.05,
  hoverDuration: 0.35,
} as const

// ---------------------------------------------------------------------------
// Background
// ---------------------------------------------------------------------------

/** Memory shelves along the horizon. Rows and ball spacing are a fixed grid. */
export const SHELVES = {
  base: HORIZON_Y + 12,
  rowHeight: 12,
  ballSpacing: 10,
  nearTop: [302, 370],
  farTop: [340, 392],
} as const

/** Where each island's shelf section starts and ends (midpoints between island centres). */
export const SHELF_SECTIONS = ISLANDS.map((island, i) => ({
  id: island.id,
  left: i === 0 ? -60 : (ISLANDS[i - 1].cx + island.cx) / 2,
  right: i === ISLANDS.length - 1 ? VIEW_WIDTH + 60 : (island.cx + ISLANDS[i + 1].cx) / 2,
}))

/** Maximum mouse parallax shift per layer, in viewBox units. Vertical shift is 60% of this. */
export const PARALLAX = {
  sky: 2,
  shelves: 4,
  canyon: 7,
  islands: 10,
  front: 14,
} as const

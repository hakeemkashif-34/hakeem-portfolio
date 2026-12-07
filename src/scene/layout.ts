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

import type { IslandId } from '../scene/layout'

/**
 * The trip to an island before its page opens (the memory ball on the home scene).
 * Resolves true when the page should open (finished or skipped), false when the trip was cancelled.
 */
export type Travel = (id: IslandId) => Promise<boolean>

let travel: Travel | null = null
let busy = false

/** The home scene sets this when it opens and clears it (null) when it closes. */
export function setTravel(fn: Travel | null) {
  travel = fn
}

/** True while a trip is playing. */
export const isTravelling = () => busy

/** Plays the trip if there is one. Resolves true when the page should open. */
export async function runTravel(id: IslandId): Promise<boolean> {
  if (!travel) return true
  busy = true
  try {
    return await travel(id)
  } finally {
    busy = false
  }
}

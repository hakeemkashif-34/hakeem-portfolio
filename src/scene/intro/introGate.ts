import { ISLANDS, type IslandId } from '../layout'

/**
 * Shared state for the opening sequence. Hover and parallax wait for `isReady()`.
 * An island stays still until `wake(id)`; the island motion hook decides what waking does.
 */
export type IntroGate = {
  isReady: () => boolean
  setReady: () => void
  isAwake: (id: IslandId) => boolean
  wake: (id: IslandId) => void
  /** Called after an island wakes. Pass null to stop listening. */
  onWake: (listener: ((id: IslandId) => void) | null) => void
}

export function createIntroGate(playing: boolean): IntroGate {
  let ready = !playing
  const awake = new Set<IslandId>(playing ? [] : ISLANDS.map(({ id }) => id))
  let listener: ((id: IslandId) => void) | null = null
  return {
    isReady: () => ready,
    setReady: () => {
      ready = true
    },
    isAwake: (id) => awake.has(id),
    wake: (id) => {
      if (awake.has(id)) return
      awake.add(id)
      listener?.(id)
    },
    onWake: (fn) => {
      listener = fn
    },
  }
}

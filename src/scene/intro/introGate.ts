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
  /** Calls `listener` after each island wakes. Returns a function that stops listening. */
  onWake: (listener: (id: IslandId) => void) => () => void
}

export function createIntroGate(playing: boolean): IntroGate {
  let ready = !playing
  const awake = new Set<IslandId>(playing ? [] : ISLANDS.map(({ id }) => id))
  const listeners = new Set<(id: IslandId) => void>()
  return {
    isReady: () => ready,
    setReady: () => {
      ready = true
    },
    isAwake: (id) => awake.has(id),
    wake: (id) => {
      if (awake.has(id)) return
      awake.add(id)
      listeners.forEach((fn) => fn(id))
    },
    onWake: (fn) => {
      listeners.add(fn)
      return () => void listeners.delete(fn)
    },
  }
}

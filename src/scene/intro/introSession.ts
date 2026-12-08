const KEY = 'hakeems-world:intro-played'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** True on the first visit in this browser session, unless reduced motion is on. */
export function shouldPlayIntro(): boolean {
  if (reducedMotion()) return false
  try {
    return window.sessionStorage.getItem(KEY) !== '1'
  } catch {
    return false
  }
}

/** Remember that the intro has played, so later loads (and returning home) start in daytime. */
export function markIntroPlayed() {
  try {
    window.sessionStorage.setItem(KEY, '1')
  } catch {
    // Storage blocked: the intro may play again, which is harmless.
  }
}

/** For Milestone 5's return home: true once the intro has played this session, so the scene opens in daytime. */
export function hasIntroPlayed(): boolean {
  try {
    return window.sessionStorage.getItem(KEY) === '1'
  } catch {
    return true
  }
}

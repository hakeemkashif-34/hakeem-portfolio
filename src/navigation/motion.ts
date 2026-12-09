/** True when the visitor asked for less motion. Checked at the moment of use. */
export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Scroll behaviour that respects reduced motion. */
export const scrollBehaviour = (): ScrollBehavior => (prefersReducedMotion() ? 'auto' : 'smooth')

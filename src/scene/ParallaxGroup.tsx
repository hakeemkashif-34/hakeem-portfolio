import type { ReactNode } from 'react'
import type { PARALLAX } from './layout'

/** A full-screen group that shifts with the mouse by its depth's amount. Its children are its own layers. */
function ParallaxGroup({ depth, children }: { depth: keyof typeof PARALLAX; children: ReactNode }) {
  return (
    <div className="parallax-group" data-parallax={depth}>
      {children}
    </div>
  )
}

export default ParallaxGroup

import { useEffect, useRef, useState } from 'react'
import { palette as c } from '../scene/palette'
import './peekingFigure.css'

const REDUCE = '(prefers-reduced-motion: reduce)'
/** Wait between peeks, in milliseconds. */
const GAP = { min: 8000, max: 12000 }

/**
 * A small, friendly figure that peeks out from behind a button every 8 to 12 seconds,
 * looks at the visitor, blinks, then ducks back. Its parent must be position: relative.
 * `side` is the side of the parent it peeks out from. Hidden with reduced motion; waits while the tab is hidden.
 */
function PeekingFigure({ side, active = true, size = 40 }: { side: 'left' | 'right'; active?: boolean; size?: number }) {
  const [reduce, setReduce] = useState(() => window.matchMedia(REDUCE).matches)
  const [peeking, setPeeking] = useState(false)
  const timer = useRef(0)

  useEffect(() => {
    const query = window.matchMedia(REDUCE)
    const onChange = () => setReduce(query.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (reduce || !active || peeking) return
    const schedule = () => {
      window.clearTimeout(timer.current)
      if (document.visibilityState === 'hidden') return
      timer.current = window.setTimeout(() => setPeeking(true), GAP.min + Math.random() * (GAP.max - GAP.min))
    }
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        window.clearTimeout(timer.current)
        setPeeking(false)
      } else schedule()
    }
    schedule()
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.clearTimeout(timer.current)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reduce, active, peeking])

  if (reduce) return null

  return (
    <span className={`peek peek--${side}`} style={{ width: size, height: size }} aria-hidden="true">
      <span
        className={`peek__figure${peeking ? ' peek__figure--out' : ''}`}
        // The next wait starts once it has ducked back.
        onAnimationEnd={(e) => {
          if (e.animationName.startsWith('peek-slide')) setPeeking(false)
        }}
      >
        <svg viewBox="0 0 40 40" width={size} height={size} focusable="false">
          {/* Little sprout on top, with a glowing bud */}
          <path d="M20,8 Q19,4 21,1" fill="none" stroke={c.leaf} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="21.5" cy="1.8" r="2" fill={c.gold} />
          {/* Round head */}
          <circle cx="20" cy="21" r="13" fill={c.cream} stroke={c.platformSide} strokeWidth="1.6" />
          <g className="peek__eyes">
            <ellipse cx="15.5" cy="20" rx="1.9" ry="2.4" fill={c.screen} />
            <ellipse cx="24.5" cy="20" rx="1.9" ry="2.4" fill={c.screen} />
            <circle cx="16.1" cy="19.2" r="0.7" fill="#fff" />
            <circle cx="25.1" cy="19.2" r="0.7" fill="#fff" />
          </g>
          <ellipse cx="12" cy="25" rx="2.6" ry="1.6" fill={c.bulbPink} />
          <ellipse cx="28" cy="25" rx="2.6" ry="1.6" fill={c.bulbPink} />
          <path d="M17.5,26.5 Q20,28.6 22.5,26.5" fill="none" stroke={c.screen} strokeWidth="1.3" strokeLinecap="round" />
          {/* Hands holding on to the edge it peeks from */}
          <circle className="peek__hand" cx="33" cy="26" r="3.2" fill={c.cream} stroke={c.platformSide} strokeWidth="1.2" />
          <circle className="peek__hand" cx="33" cy="33" r="3.2" fill={c.cream} stroke={c.platformSide} strokeWidth="1.2" />
        </svg>
      </span>
    </span>
  )
}

export default PeekingFigure

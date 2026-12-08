import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'

/** Pauses every GSAP animation and CSS animation while the tab is hidden, and resumes when it's back. */
export function usePauseWhenHidden(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const onChange = () => {
      const hidden = document.visibilityState === 'hidden'
      if (hidden) gsap.globalTimeline.pause()
      else gsap.globalTimeline.resume()
      root.current?.classList.toggle('is-paused', hidden)
    }
    document.addEventListener('visibilitychange', onChange)
    return () => {
      document.removeEventListener('visibilitychange', onChange)
      gsap.globalTimeline.resume()
    }
  }, [root])
}

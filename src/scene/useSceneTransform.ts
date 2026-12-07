import { useEffect, useState, type RefObject } from 'react'
import { getSceneTransform, type SceneTransform } from './viewport'

/** Tracks the scene's viewBox-to-screen transform as the scene element resizes. */
export function useSceneTransform(element: RefObject<HTMLElement | null>): SceneTransform {
  const [transform, setTransform] = useState(() => getSceneTransform(window.innerWidth, window.innerHeight))

  useEffect(() => {
    const el = element.current
    if (!el) return
    const update = () => setTransform(getSceneTransform(el.clientWidth, el.clientHeight))
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [element])

  return transform
}

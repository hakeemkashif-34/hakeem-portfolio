import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router'
import { site } from '../content/site'
import { prefetchPage } from '../navigation/pageLoaders'
import PeekingFigure from './PeekingFigure'

/** Keeps the button's vertical centre on the title's ("Welcome to Hakeem's World"), at any window size. */
function useTitleCentre(ref: React.RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const el = ref.current
    const title = document.querySelector<HTMLElement>('.intro-title')
    if (!el || !title) return
    const place = () => {
      const r = title.getBoundingClientRect()
      el.style.setProperty('--title-centre', `${(r.top + r.height / 2).toFixed(1)}px`)
    }
    place()
    const watch = new ResizeObserver(place)
    watch.observe(title)
    window.addEventListener('resize', place)
    return () => {
      watch.disconnect()
      window.removeEventListener('resize', place)
    }
  }, [ref])
}

/**
 * Pill in the top right of the home scene that opens the Contact page. Fades in after the intro.
 * A small figure peeks out from behind its left edge every so often.
 * `compact`: the smaller phone version, in the top right corner above the title.
 */
function GetInTouchButton({ shown, compact = false }: { shown: boolean; compact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  useTitleCentre(ref)
  return (
    <div ref={ref} className={`get-in-touch${shown ? ' get-in-touch--shown' : ''}${compact ? ' get-in-touch--compact' : ''}`}>
      <PeekingFigure side="left" active={shown} size={compact ? 32 : 44} />
      <Link
        to="/contact"
        className="get-in-touch__link"
        // Hidden from keyboard and screen readers until it shows.
        tabIndex={shown ? undefined : -1}
        aria-hidden={shown ? undefined : true}
        onPointerEnter={() => prefetchPage('contact')}
        onFocus={() => prefetchPage('contact')}
      >
        {site.ui.getInTouch}
      </Link>
    </div>
  )
}

export default GetInTouchButton

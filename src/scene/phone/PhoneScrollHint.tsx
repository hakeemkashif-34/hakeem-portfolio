import { useEffect, useRef, useState, type RefObject } from 'react'
import { scrollBehaviour } from '../../navigation/motion'
import { site } from '../../content/site'

/** How close to the bottom of the page counts as "at the bottom", in px. */
const BOTTOM_SLACK = 24
/** Room kept above the next island's label when scrolling to it, in px. */
const LABEL_MARGIN = 16
/** Labels this close to the top of the screen (or above it) are already passed, in px. */
const PASSED = LABEL_MARGIN + 8

/** True when two screen rectangles overlap. */
const overlaps = (a: DOMRect, b: DOMRect) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom

/**
 * A small scroll-down hint at the bottom centre of the phone home scene: 3 chevrons that light up top to bottom.
 * Hidden at the bottom of the page and whenever it would cover an island label. Tapping it scrolls to the next island.
 */
function PhoneScrollHint({ root, shown }: { root: RefObject<HTMLElement | null>; shown: boolean }) {
  const ref = useRef<HTMLButtonElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const host = root.current
    const button = ref.current
    if (!host || !button || !shown) return
    let frame = 0
    const check = () => {
      frame = 0
      const doc = document.documentElement
      const atBottom = window.scrollY + window.innerHeight >= doc.scrollHeight - BOTTOM_SLACK
      const hint = button.getBoundingClientRect()
      const coversLabel = [...host.querySelectorAll('.island-label')].some((label) => overlaps(hint, label.getBoundingClientRect()))
      setVisible(!atBottom && !coversLabel)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [root, shown])

  /** Scrolls so the next island's label sits near the top of the screen (or to the bottom if there is none). */
  const scrollToNext = () => {
    const labels = [...(root.current?.querySelectorAll<HTMLElement>('.phone-island__label') ?? [])]
    const next = labels.find((label) => label.getBoundingClientRect().top > PASSED)
    const top = next ? window.scrollY + next.getBoundingClientRect().top - LABEL_MARGIN : document.documentElement.scrollHeight
    window.scrollTo({ top, behavior: scrollBehaviour() })
  }

  const on = shown && visible
  return (
    <button
      ref={ref}
      type="button"
      className={`scroll-hint${on ? ' scroll-hint--shown' : ''}`}
      onClick={scrollToNext}
      aria-label={site.ui.scrollToNextIsland}
      tabIndex={on ? undefined : -1}
      aria-hidden={on ? undefined : true}
    >
      <svg viewBox="0 0 24 36" aria-hidden="true" focusable="false">
        {[0, 1, 2].map((i) => (
          <path key={i} className="scroll-hint__chevron" d={`M5 ${5 + i * 10} l7 6 l7 -6`} />
        ))}
      </svg>
    </button>
  )
}

export default PhoneScrollHint

import { useCallback, useEffect, useRef, useState } from 'react'
import { scrollBehaviour } from '../../navigation/motion'

/**
 * Tracks which card is in view, so the sidebar can highlight it.
 * `jumpTo` scrolls a card into view (smoothly, unless reduced motion is on) and moves focus to it.
 */
export function useActiveEntry(ids: string[]) {
  const [active, setActive] = useState<string | null>(ids[0] ?? null)
  // While a jump is scrolling, the observer must not overwrite the clicked entry.
  const lockUntil = useRef(0)
  const key = ids.join('|')

  useEffect(() => {
    const cards = key
      .split('|')
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (!cards.length) return
    const visible = new Map<string, number>()
    // At the very bottom of the page the last card may never reach the reading area, so it wins there.
    const atBottom = () => window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
    const pick = () => {
      if (Date.now() < lockUntil.current) return
      const top = atBottom() ? cards[cards.length - 1] : cards.find((card) => (visible.get(card.id) ?? 0) > 0)
      if (top) setActive(top.id)
    }
    const observer = new IntersectionObserver(
      (records) => {
        for (const r of records) visible.set(r.target.id, r.isIntersecting ? r.intersectionRatio : 0)
        pick()
      },
      // Only the upper part of the window counts as "reading".
      { rootMargin: '-90px 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] },
    )
    cards.forEach((card) => observer.observe(card))

    // Scrolling can reach the bottom without any card crossing the reading area's edge, so check on scroll too.
    const onScroll = () => atBottom() && pick()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [key])

  const jumpTo = useCallback((id: string) => {
    const card = document.getElementById(id)
    if (!card) return
    setActive(id)
    lockUntil.current = Date.now() + 900
    card.scrollIntoView({ behavior: scrollBehaviour(), block: 'start' })
    card.focus({ preventScroll: true })
  }, [])

  return { active, setActive, jumpTo }
}

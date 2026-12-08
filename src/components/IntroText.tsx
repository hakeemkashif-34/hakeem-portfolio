import { useEffect, useState, type CSSProperties } from 'react'
import { TYPING } from '../scene/intro/introTiming'
import { ISLANDS, VIEW_WIDTH } from '../scene/layout'
import { viewBoxToScreen, type SceneTransform } from '../scene/viewport'

const TITLE = "Welcome to Hakeem's World"
/** The title in parts. The name part gets its own style (see TITLE_STYLE). */
const PARTS = [
  { text: 'Welcome to ', name: false },
  { text: 'Hakeem', name: true },
  { text: "'s World", name: false },
] as const
const REDUCE = '(prefers-reduced-motion: reduce)'

/**
 * TEMPORARY: 4 looks for "Hakeem" to compare, picked with ?title=1 to ?title=4 (default 1).
 * 1 solid navy, 2 highlighter swipe, 3 handwritten, 4 hand-drawn underline.
 * Once one is chosen, keep it and remove the rest.
 */
const TITLE_STYLE = (() => {
  const n = Number(new URLSearchParams(window.location.search).get('title'))
  return n >= 1 && n <= 4 ? n : 1
})()
if (TITLE_STYLE === 3) void import('@fontsource/caveat/latin-700.css')

/** Highlighter swipe (style 2) and underline (style 4), drawn by hand in a 100 x 20 box and stretched to the word. */
function NameMark() {
  if (TITLE_STYLE === 2)
    return (
      <svg className="intro-title__mark intro-title__mark--swipe" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
        <path d="M2 6 C 20 3, 45 4, 70 3 S 96 4, 98 5 L 97 15 C 80 17, 55 16, 30 17 S 6 16, 3 15 Z" />
      </svg>
    )
  if (TITLE_STYLE === 4)
    return (
      <svg className="intro-title__mark intro-title__mark--underline" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
        <path d="M3 12 C 22 7, 48 9, 70 8 S 92 7, 97 9" />
      </svg>
    )
  return null
}

/** Highest label bottom, in viewBox units. */
const LABEL_Y = Math.min(...ISLANDS.map((i) => i.labelY))
/** Room kept above that label for its own height and its hover lift, in viewBox units. */
const LABEL_ROOM = 70
/** The title and prompt together are about this many title font sizes tall. */
const BLOCK_EMS = 2.6

/**
 * Largest title size, in px, that keeps the title and prompt clear of the labels.
 * Only matters on short, wide windows, where the scene crops off the top of the sky.
 */
function maxTitleSize(transform: SceneTransform) {
  const labelTop = viewBoxToScreen({ x: VIEW_WIDTH / 2, y: LABEL_Y - LABEL_ROOM }, transform).y
  const top = window.innerHeight * 0.035
  return Math.max(16, (labelTop - top - 10) / BLOCK_EMS)
}

type IntroTextProps = {
  transform: SceneTransform
  /** The opening sequence has finished (or never played). The prompt waits for this. */
  introDone: boolean
  /** The visitor skipped the opening sequence, so the title finishes at once. */
  skipped: boolean
}

/**
 * The welcome title, typed out letter by letter with a blinking cursor, and the prompt under it.
 * Both are real HTML; the full title is always in the page for screen readers and search.
 * With reduced motion on, both show at once.
 */
function IntroText({ transform, introDone, skipped }: IntroTextProps) {
  const [reduce] = useState(() => window.matchMedia(REDUCE).matches)
  const [typed, setTyped] = useState(reduce ? TITLE.length : 0)
  const finished = skipped || typed >= TITLE.length

  useEffect(() => {
    if (reduce || skipped) return
    let count = 0
    let timer = window.setTimeout(function step() {
      count += 1
      setTyped(count)
      if (count < TITLE.length) timer = window.setTimeout(step, TYPING.letter * 1000)
    }, TYPING.start * 1000)
    return () => window.clearTimeout(timer)
  }, [reduce, skipped])

  const shown = finished ? TITLE.length : typed
  const showPrompt = finished && introDone

  return (
    <div className="intro-text" style={{ '--title-max': `${maxTitleSize(transform).toFixed(1)}px` } as CSSProperties}>
      <h1 className="intro-title" data-title-style={TITLE_STYLE}>
        <span className="visually-hidden">{TITLE}</span>
        <span aria-hidden="true">
          {PARTS.map((part, i) => {
            const start = PARTS.slice(0, i).reduce((n, p) => n + p.text.length, 0)
            const count = Math.min(Math.max(shown - start, 0), part.text.length)
            // The cursor sits in the part being typed (or at the very end once done).
            const hasCursor = !reduce && (shown < TITLE.length ? shown >= start && shown < start + part.text.length : i === PARTS.length - 1)
            return (
              <span
                key={part.text}
                className={part.name ? `intro-title__name${count === part.text.length ? ' intro-title__name--done' : ''}` : undefined}
              >
                {part.name && <NameMark />}
                {part.text.slice(0, count)}
                {hasCursor && <span className={`intro-cursor${finished ? ' intro-cursor--done' : ''}`} />}
                {count < part.text.length && <span className="intro-title__rest">{part.text.slice(count)}</span>}
              </span>
            )
          })}
        </span>
      </h1>
      <p className={`intro-prompt${showPrompt ? ' intro-prompt--shown' : ''}`}>
        Which <span className="intro-prompt__memory">memory</span> would you like to visit?
      </p>
    </div>
  )
}

export default IntroText

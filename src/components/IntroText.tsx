import { useEffect, useState, type CSSProperties } from 'react'
import { TYPING } from '../scene/intro/introTiming'
import { ISLANDS, VIEW_WIDTH } from '../scene/layout'
import { viewBoxToScreen, type SceneTransform } from '../scene/viewport'

const TITLE = "Welcome to Hakeem's World"
const REDUCE = '(prefers-reduced-motion: reduce)'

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
      <h1 className="intro-title">
        <span className="visually-hidden">{TITLE}</span>
        <span aria-hidden="true">
          {TITLE.slice(0, shown)}
          {!reduce && <span className={`intro-cursor${finished ? ' intro-cursor--done' : ''}`} />}
          <span className="intro-title__rest">{TITLE.slice(shown)}</span>
        </span>
      </h1>
      <p className={`intro-prompt${showPrompt ? ' intro-prompt--shown' : ''}`}>
        Which <span className="intro-prompt__memory">memory</span> would you like to visit?
      </p>
    </div>
  )
}

export default IntroText

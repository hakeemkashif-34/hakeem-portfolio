import { useEffect, useState, type CSSProperties } from 'react'
import '@fontsource/caveat/latin-700.css'
import { TYPING } from '../scene/intro/introTiming'
import { ISLANDS, VIEW_WIDTH } from '../scene/layout'
import { viewBoxToScreen, type SceneTransform } from '../scene/viewport'

const TITLE = "Welcome to Hakeem's World"
/** The title in parts. "Hakeem's" is in Caveat 700, in the same colour. */
const PARTS = [
  { text: 'Welcome to ', name: false },
  { text: "Hakeem's", name: true },
  { text: ' World', name: false },
] as const
const REDUCE = '(prefers-reduced-motion: reduce)'

/** The longest the title waits for the name's font before it shows anyway, in ms. */
const FONT_WAIT_MS = 2000

/** Resolves once the name's font has downloaded (or after FONT_WAIT_MS), so it never swaps in mid-title. */
const nameFontReady: Promise<void> = Promise.race([
  document.fonts.load('700 1em "Caveat"', "Hakeem's").then(() => undefined),
  new Promise<void>((resolve) => window.setTimeout(resolve, FONT_WAIT_MS)),
]).catch(() => undefined)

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
  const top = window.innerHeight * 0.0487
  return Math.max(16, (labelTop - top - 10) / BLOCK_EMS)
}

type IntroTextProps = {
  /** The desktop scene's transform, to keep the title clear of the labels. Phones leave it out: the title sits above the islands. */
  transform?: SceneTransform
  /** The opening sequence has finished (or never played). The prompt waits for this. */
  introDone: boolean
  /** The visitor skipped the opening sequence, so the title finishes at once. */
  skipped: boolean
  /** Types this many times faster (2 is twice as fast, used on phones). */
  speed?: number
}

/**
 * The welcome title, typed out letter by letter with a blinking cursor, and the prompt under it.
 * Both are real HTML; the full title is always in the page for screen readers and search.
 * With reduced motion on, both show at once.
 */
function IntroText({ transform, introDone, skipped, speed = 1 }: IntroTextProps) {
  const [reduce] = useState(() => window.matchMedia(REDUCE).matches)
  const [typed, setTyped] = useState(reduce ? TITLE.length : 0)
  const finished = skipped || typed >= TITLE.length
  // Typing waits for the name's font, so "Hakeem's" is in its font from the first letter.
  const [fontReady, setFontReady] = useState(false)

  useEffect(() => {
    let live = true
    void nameFontReady.then(() => live && setFontReady(true))
    return () => {
      live = false
    }
  }, [])

  useEffect(() => {
    if (reduce || skipped || !fontReady) return
    let count = 0
    let timer = window.setTimeout(function step() {
      count += 1
      setTyped(count)
      if (count < TITLE.length) timer = window.setTimeout(step, (TYPING.letter * 1000) / speed)
    }, (TYPING.start * 1000) / speed)
    return () => window.clearTimeout(timer)
  }, [reduce, skipped, fontReady, speed])

  const shown = finished ? TITLE.length : typed
  const showPrompt = finished && introDone

  return (
    <div className="intro-text" style={transform ? ({ '--title-max': `${maxTitleSize(transform).toFixed(1)}px` } as CSSProperties) : undefined}>
      <h1 className="intro-title" style={{ visibility: fontReady ? undefined : 'hidden' }}>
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
                className={part.name ? 'intro-title__name' : undefined}
              >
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

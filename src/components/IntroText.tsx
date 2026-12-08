import { useEffect, useState } from 'react'
import { PROMPT_Y, VIEW_WIDTH } from '../scene/layout'
import { viewBoxToScreen, type SceneTransform } from '../scene/viewport'

const TITLE = "Welcome to Hakeem's World"
const PROMPT = 'Which memory would you like to visit?'
const START_DELAY_MS = 500
const LETTER_MS = 75
const PROMPT_DELAY_MS = 500
const REDUCE = '(prefers-reduced-motion: reduce)'

/**
 * The welcome title, typed out letter by letter with a blinking cursor, then the prompt.
 * Both are real HTML; the full title is always in the page for screen readers and search.
 * With reduced motion on, both show at once.
 */
function IntroText({ transform }: { transform: SceneTransform }) {
  const [reduce] = useState(() => window.matchMedia(REDUCE).matches)
  const [typed, setTyped] = useState(reduce ? TITLE.length : 0)
  const [showPrompt, setShowPrompt] = useState(reduce)

  useEffect(() => {
    if (reduce) return
    let count = 0
    let timer = window.setTimeout(function step() {
      count += 1
      setTyped(count)
      if (count < TITLE.length) timer = window.setTimeout(step, LETTER_MS)
      else timer = window.setTimeout(() => setShowPrompt(true), PROMPT_DELAY_MS)
    }, START_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [reduce])

  const done = typed >= TITLE.length
  const prompt = viewBoxToScreen({ x: VIEW_WIDTH / 2, y: PROMPT_Y }, transform)

  return (
    <>
      <h1 className="intro-title">
        <span className="visually-hidden">{TITLE}</span>
        <span aria-hidden="true">
          {TITLE.slice(0, typed)}
          {!reduce && <span className={`intro-cursor${done ? ' intro-cursor--done' : ''}`} />}
          <span className="intro-title__rest">{TITLE.slice(typed)}</span>
        </span>
      </h1>
      <p
        className={`intro-prompt${showPrompt ? ' intro-prompt--shown' : ''}`}
        // Under the platform, but never below the bottom of the screen on very wide windows.
        style={{ top: `min(${prompt.y.toFixed(1)}px, calc(100% - 1.3em))` }}
      >
        {PROMPT}
      </p>
    </>
  )
}

export default IntroText

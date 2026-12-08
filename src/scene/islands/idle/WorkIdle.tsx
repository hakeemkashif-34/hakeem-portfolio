import { palette as c } from '../../palette'
import IdlePart from './IdlePart'
import { CODE_PERIOD, CODE_ROW, DESK_Y, LEFT_CODE, MONITOR_XS, RIGHT_CODE, SCREEN, TOWER, towerWindow, type CodeRow } from '../workParts'

/** Windows that switch on and off: tower window index (row * 3 + column). */
const FLICKER_WINDOWS = [1, 4, 8, 13, 17, 22, 26]
/** Copies of the code stacked down the screen: enough to fill it while it scrolls one period. */
const COPIES = 3

/** The code on one monitor: a tall strip (copies of the rows) inside the screen, which hides anything outside it. */
function Screen({ s, x, code }: { s: number; x: number; code: CodeRow[] }) {
  const screen = { x: x + SCREEN.x, y: DESK_Y + SCREEN.y, w: SCREEN.w, h: SCREEN.h }
  const strip = { x: screen.x, y: screen.y, w: screen.w, h: 2.5 + COPIES * CODE_PERIOD }
  const rows = Array.from({ length: COPIES }, (_, copy) =>
    code.map(([indent, len, colour], i) => (
      <rect
        key={`${copy}-${i}`}
        x={x - 14 + indent}
        y={DESK_Y - 31 + copy * CODE_PERIOD + i * CODE_ROW}
        width={len}
        height={2}
        rx="1"
        fill={colour}
      />
    )),
  )
  return (
    <IdlePart
      s={s}
      box={screen}
      clip
      parts={
        <IdlePart s={s} box={strip} parent={screen} name="code">
          {rows}
        </IdlePart>
      }
    >
      <rect x={screen.x} y={screen.y} width={screen.w} height={screen.h} rx="1.5" fill={c.screenInner} />
    </IdlePart>
  )
}

/** Work Experience: some tower windows switch on and off, and the code on both monitors scrolls (useIslandIdle). */
function WorkIdle({ s }: { s: number }) {
  return (
    <>
      {FLICKER_WINDOWS.map((i) => {
        const w = towerWindow(TOWER, i)
        return (
          // Lit windows get a dark cover, dark windows a lit one.
          <IdlePart key={i} s={s} box={{ x: w.x, y: w.y, w: w.width, h: w.height }} name="window" hidden>
            <rect x={w.x} y={w.y} width={w.width} height={w.height} rx="0.6" fill={w.lit ? c.windowDark : c.windowLit} />
          </IdlePart>
        )
      })}
      {MONITOR_XS.map((mx, i) => (
        <Screen key={mx} s={s} x={mx} code={i ? RIGHT_CODE : LEFT_CODE} />
      ))}
    </>
  )
}

export default WorkIdle

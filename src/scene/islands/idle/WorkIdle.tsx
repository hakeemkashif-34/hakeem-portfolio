import { palette as c } from '../../palette'
import IdlePart from './IdlePart'
import { RACKS, TOWER, MONITOR_XS, rackLeds, towerWindow } from '../workParts'

// Rows of "code" on each monitor: indent, length, colour. Drawn twice so the scroll loops without a seam.
type CodeRow = [number, number, string]
const CODE: CodeRow[][] = [
  [
    [0, 16, c.codePink],
    [4, 20, c.codeBlue],
    [4, 12, c.codeGold],
    [8, 16, c.codeMint],
    [4, 10, c.codeBlue],
    [0, 8, c.codePink],
  ],
  [
    [0, 12, c.codeGold],
    [4, 22, c.codeMint],
    [8, 14, c.codePink],
    [8, 18, c.codeBlue],
    [4, 8, c.codeGold],
    [0, 14, c.codeMint],
  ],
]
const ROW = 3.6

/** Windows that switch on and off: tower window index (row * 3 + column). */
const FLICKER_WINDOWS = [1, 4, 8, 13, 17, 22, 26]

/** Work Experience: rack lights and tower windows flicker, code scrolls on both monitors. */
function WorkIdle({ s }: { s: number }) {
  return (
    <>
      {MONITOR_XS.map((mx, m) => {
        const screen = { x: mx - 16.5, y: -35.5, w: 33, h: 24 }
        return (
          <IdlePart
            key={mx}
            s={s}
            box={screen}
            clip
            parts={
              <IdlePart s={s} parent={screen} box={{ ...screen, h: ROW * 12 }} name="code">
                {[...CODE[m], ...CODE[m]].map(([indent, len, colour], i) => (
                  <rect key={i} x={mx - 14 + indent} y={-33 + i * ROW} width={len} height={2} rx="1" fill={colour} />
                ))}
              </IdlePart>
            }
          />
        )
      })}

      {RACKS.flatMap(rackLeds).map((led) => (
        // A cover in the rack's colour: fading it in turns the light off.
        <IdlePart key={`${led.x},${led.y}`} s={s} box={{ x: led.x - 2, y: led.y - 2, w: 4, h: 4 }} name="led" hidden>
          <circle cx={led.x} cy={led.y} r="1.7" fill={c.screenNight} />
        </IdlePart>
      ))}

      {FLICKER_WINDOWS.map((i) => {
        const w = towerWindow(TOWER, i)
        return (
          // Lit windows get a dark cover, dark windows a lit one.
          <IdlePart key={i} s={s} box={{ x: w.x, y: w.y, w: w.width, h: w.height }} name="window" hidden>
            <rect x={w.x} y={w.y} width={w.width} height={w.height} rx="0.6" fill={w.lit ? c.windowDark : c.windowLit} />
          </IdlePart>
        )
      })}
    </>
  )
}

export default WorkIdle

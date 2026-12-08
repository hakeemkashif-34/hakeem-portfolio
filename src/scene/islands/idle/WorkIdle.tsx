import { palette as c } from '../../palette'
import IdlePart from './IdlePart'
import { TOWER, towerWindow } from '../workParts'

/** Windows that switch on and off: tower window index (row * 3 + column). */
const FLICKER_WINDOWS = [1, 4, 8, 13, 17, 22, 26]

/** Work Experience: some tower windows flicker on and off (useIslandIdle). */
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
    </>
  )
}

export default WorkIdle

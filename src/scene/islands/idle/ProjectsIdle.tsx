import { palette as c } from '../../palette'
import IdlePart from './IdlePart'
import { Block } from '../ProjectsIsland'
import { ARM, BLOCK_SIZE, PICKUP_BLOCK, PLACED_BLOCK } from '../robotArm'

const { shoulder: S, elbow: E, wrist: W } = ARM
const blockBox = (b: { x: number; y: number }) => ({ x: b.x, y: b.y - 2, w: BLOCK_SIZE, h: BLOCK_SIZE + 2 })
const UPPER_BOX = { x: -24, y: -112, w: 30, h: 98 }
const FORE_BOX = { x: -12, y: -112, w: 62, h: 52 }
const GRIP_BOX = { x: 33, y: -74, w: 20, h: 40 }
const CARRIED = { x: W.x - 5.5, y: W.y + 18 }

/**
 * Projects: the robot arm picks up a block and places it on the stack (useIslandIdle).
 * Upper arm, forearm and gripper are nested layers, each turning around its own joint.
 */
function ProjectsIdle({ s }: { s: number }) {
  return (
    <>
      <IdlePart s={s} box={blockBox(PICKUP_BLOCK)} name="arm-pickup" origin={{ x: PICKUP_BLOCK.x + BLOCK_SIZE / 2, y: PICKUP_BLOCK.y + BLOCK_SIZE }}>
        <Block {...PICKUP_BLOCK} fill={c.backpack} />
      </IdlePart>
      <IdlePart s={s} box={blockBox(PLACED_BLOCK)} name="arm-placed" hidden origin={{ x: PLACED_BLOCK.x + BLOCK_SIZE / 2, y: PLACED_BLOCK.y + BLOCK_SIZE }}>
        <Block {...PLACED_BLOCK} fill={c.backpack} />
      </IdlePart>

      <IdlePart
        s={s}
        box={UPPER_BOX}
        origin={S}
        name="arm-upper"
        parts={
          <IdlePart
            s={s}
            parent={UPPER_BOX}
            box={FORE_BOX}
            origin={E}
            name="arm-fore"
            parts={
              <IdlePart
                s={s}
                parent={FORE_BOX}
                box={GRIP_BOX}
                origin={W}
                name="arm-grip"
                parts={
                  <IdlePart s={s} parent={GRIP_BOX} box={blockBox(CARRIED)} name="arm-carried" hidden>
                    <Block {...CARRIED} fill={c.backpack} />
                  </IdlePart>
                }
              >
                <rect x={W.x - 3} y={W.y + 4} width={6} height={9} fill={c.metal} />
                <path
                  d={`M${W.x - 8},${W.y + 13} H${W.x + 10} M${W.x - 8},${W.y + 13} V${W.y + 22} M${W.x + 10},${W.y + 13} V${W.y + 22}`}
                  stroke={c.metal}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx={W.x} cy={W.y} r="7" fill={c.screen} />
              </IdlePart>
            }
          >
            <path d={`M${E.x},${E.y} L${W.x},${W.y}`} stroke={c.projectsMain} strokeWidth="11" strokeLinecap="round" />
            <path d={`M${E.x},${E.y - 3} L${W.x},${W.y - 3}`} stroke={c.projectsLight} strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
            <circle cx={E.x} cy={E.y} r="9" fill={c.screen} />
            <circle cx={E.x} cy={E.y} r="4" fill={c.codeGold} />
          </IdlePart>
        }
      >
        <path d={`M${S.x},${S.y} L${E.x},${E.y}`} stroke={c.projectsMain} strokeWidth="13" strokeLinecap="round" />
        <path d={`M${S.x - 3},${S.y} L${E.x - 3},${E.y}`} stroke={c.projectsLight} strokeWidth="4" strokeLinecap="round" opacity="0.7" />
        <circle cx={S.x} cy={S.y} r="9" fill={c.screen} />
        <circle cx={S.x} cy={S.y} r="4" fill={c.codeGold} />
      </IdlePart>
    </>
  )
}

export default ProjectsIdle

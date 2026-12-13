import { useRef } from 'react'
import SceneLayer from '../SceneLayer'
import SceneDefs from '../SceneDefs'
import { skyStyle } from '../skyStyle'
import { useSceneTransform } from '../useSceneTransform'
import MemoryShelves from '../layers/MemoryShelves'
import Clouds from '../layers/Clouds'
import Plateau from '../layers/Plateau'
import CanyonWalls from '../layers/CanyonWalls'
import { CanyonDepths } from '../layers/CanyonDepths'
import BackPillars from '../layers/BackPillars'
import Haze from '../layers/Haze'
import FrontPillars from '../layers/FrontPillars'
import NightSky from '../intro/NightSky'
import NightVeil from '../intro/NightVeil'

/**
 * The sky and canyon behind the stacked islands on phones. Fixed to the screen, so the islands scroll over it.
 * The same still art as the desktop scene, cropped to the middle of the canyon.
 */
function PhoneBackdrop({ night }: { night: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const transform = useSceneTransform(ref)
  return (
    <div className="phone-backdrop" ref={ref} style={skyStyle(transform)} aria-hidden="true">
      {night && <NightSky transform={transform} />}
      <SceneLayer>
        <SceneDefs />
        <MemoryShelves />
      </SceneLayer>
      <Clouds transform={transform} />
      <SceneLayer>
        <Plateau />
        <CanyonWalls />
        <CanyonDepths />
        <BackPillars />
        <Haze />
        <FrontPillars />
      </SceneLayer>
      {night && <NightVeil transform={transform} />}
    </div>
  )
}

export default PhoneBackdrop

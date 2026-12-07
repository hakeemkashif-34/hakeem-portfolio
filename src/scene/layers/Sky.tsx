import { VIEW_HEIGHT, VIEW_WIDTH } from '../layout'

function Sky() {
  return (
    <g id="layer-sky">
      <rect x="0" y="0" width={VIEW_WIDTH} height={VIEW_HEIGHT} fill="url(#sky-gradient)" />
    </g>
  )
}

export default Sky

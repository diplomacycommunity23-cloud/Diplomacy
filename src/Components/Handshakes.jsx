import { useState } from 'react'
import { handshakes } from '../media'

// Photos aligned to the same background; the slider moves from one to the next.
export default function Handshakes() {
  const [frame, setFrame] = useState(0)
  return (
    <figure className="wrap shake">
      <img src={handshakes[frame]} alt="The Secretary-General shakes hands with a newly appointed diplomat" width="1453" height="950" />
      <figcaption>
        <label htmlFor="handshake">Handshake {frame + 1} of {handshakes.length}</label>
        <input id="handshake" type="range" min="0" max={handshakes.length - 1} value={frame} onChange={(e) => setFrame(Number(e.target.value))} />
      </figcaption>
      <div hidden>{handshakes.map((src) => <img key={src} src={src} alt="" />)}</div>
    </figure>
  )
}

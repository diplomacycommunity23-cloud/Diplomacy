import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { handshakes } from '../media'

// Seventeen photos aligned to the same background. Scrolling through the
// section (or moving the slider) swaps the person on the other side.
const last = handshakes.length - 1

// Scroll position where the stage sticks, and how far it stays stuck.
const metrics = (el) => {
  const stage = el.firstElementChild
  return {
    start: window.scrollY + el.getBoundingClientRect().top - parseFloat(getComputedStyle(stage).top),
    room: el.offsetHeight - stage.offsetHeight,
  }
}

export default function Handshakes({ link = true }) {
  const track = useRef(null)
  const [frame, setFrame] = useState(0)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = track.current
      if (!el) return
      const { start, room } = metrics(el)
      const progress = Math.min(1, Math.max(0, (window.scrollY - start) / room))
      setFrame(Math.round(progress * last))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const goTo = (index) => {
    setFrame(index)
    const { start, room } = metrics(track.current)
    window.scrollTo({ top: start + (index / last) * room, behavior: 'instant' })
  }

  return (
    <section className="shake" ref={track} aria-labelledby="shake-title">
      <div className="shake-stage">
        <div className="shake-photo" role="img" aria-label="The Secretary-General shakes hands with a newly appointed diplomat">
          {handshakes.map((src, i) => (
            <img key={src} src={src} alt="" loading="lazy" className={i === frame ? 'is-on' : undefined} />
          ))}
        </div>
        <div className="shake-text">
          <h2 id="shake-title">Seventeen handshakes, one oath</h2>
          <p>On 23 November 2024, newly appointed diplomats pledged confidentiality, integrity and responsibility. Each of them shook hands with the Secretary-General.</p>
          <label className="shake-range">
            <span>Handshake {frame + 1} of {handshakes.length}</span>
            <input type="range" min="0" max={last} value={frame} onChange={(e) => goTo(Number(e.target.value))} />
          </label>
          {link && <Link className="textlink" to="/secretariatmeetings">Read about the ceremony</Link>}
        </div>
      </div>
    </section>
  )
}

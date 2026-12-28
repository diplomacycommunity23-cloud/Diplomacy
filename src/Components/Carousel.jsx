import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { photo } from '../media'

// A sideways row of cards. Touch and trackpads scroll it natively;
// a mouse can drag it.
export default function Carousel({ label, items }) {
  const track = useRef(null)
  const drag = useRef(null)

  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false }
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d || !(e.buttons & 1)) return
    const distance = e.clientX - d.x
    if (!d.moved && Math.abs(distance) < 6) return
    if (!d.moved) {
      d.moved = true
      track.current.setPointerCapture(e.pointerId)
      track.current.classList.add('is-dragging')
    }
    track.current.scrollLeft = d.left - distance
  }
  const onPointerUp = () => {
    track.current.classList.remove('is-dragging')
    // The click that ends a drag fires right after this and must still see it.
    setTimeout(() => { drag.current = null })
  }
  const onClickCapture = (e) => {
    if (drag.current?.moved) { e.preventDefault(); e.stopPropagation() }
  }

  return (
    <div className="carousel" role="group" aria-label={label}>
      <ul
        ref={track}
        onPointerDown={onPointerDown} onPointerMove={onPointerMove}
        onPointerUp={onPointerUp} onPointerCancel={onPointerUp}
        onClickCapture={onClickCapture} onDragStart={(e) => e.preventDefault()}
      >
        {items.map((item) => (
          <li key={item.to}>
            <Link to={item.to}>
              <span className="zoom"><img src={photo(item.photo)} alt="" loading="lazy" /></span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

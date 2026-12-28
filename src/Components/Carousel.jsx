import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { photo } from '../media'

export default function Carousel({ label, items }) {
  const track = useRef(null)
  const step = (dir) => {
    const el = track.current
    const card = el.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap)
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * card, behavior: smooth ? 'smooth' : 'auto' })
  }
  return (
    <div className="carousel" role="group" aria-label={label}>
      <ul ref={track}>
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
      <div className="carousel-buttons">
        <button type="button" onClick={() => step(-1)}>Previous</button>
        <button type="button" onClick={() => step(1)}>Next</button>
      </div>
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { photo, photoSmall } from '../media'

export default function Gallery({ names, alt }) {
  const [index, setIndex] = useState(null)
  const dialog = useRef(null)
  const open = index !== null
  const step = (d) => setIndex((i) => (i + d + names.length) % names.length)

  useEffect(() => {
    if (open && !dialog.current.open) dialog.current.showModal()
    if (!open && dialog.current.open) dialog.current.close()
  }, [open])

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }

  return (
    <>
      <ul className="gallery">
        {names.map((name, i) => (
          <li key={name}>
            <button type="button" onClick={() => setIndex(i)} aria-label={`Open photo ${i + 1} of ${names.length}`}>
              <img src={i % 5 === 0 ? photo(name) : photoSmall(name)} alt={alt} loading="lazy" />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Photo viewer"
        onClose={() => setIndex(null)}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === e.currentTarget && setIndex(null)}
      >
        {open && (
          <>
            <img src={photo(names[index])} alt={alt} />
            <div className="lightbox-bar">
              <span>{index + 1} of {names.length}</span>
              <button type="button" onClick={() => step(-1)}>Previous</button>
              <button type="button" onClick={() => step(1)}>Next</button>
              <button type="button" onClick={() => setIndex(null)}>Close</button>
            </div>
          </>
        )}
      </dialog>
    </>
  )
}

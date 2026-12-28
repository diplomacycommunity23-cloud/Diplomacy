import { Link } from 'react-router-dom'
import useTitle from '../Components/useTitle'
import Gallery from '../Components/Gallery'
import Handshakes from '../Components/Handshakes'
import { activities } from '../content'
import { photo } from '../media'

export default function Activity({ id }) {
  const a = activities[id]
  useTitle(a.title)
  return (
    <>
      <article>
        <header className="wrap page-head">
          <h1>{a.title}</h1>
          <p className="meta"><span>{a.kind}</span><time>{a.date}</time></p>
        </header>
        <img className="wide-photo" src={photo(a.hero)} alt={a.alt} />
        <div className="wrap section prose">{a.body.map((t) => <p key={t}>{t}</p>)}</div>
      </article>
      {id === 'oath' && <Handshakes link={false} />}
      <section className="wrap section" aria-label="Photos"><Gallery names={a.gallery} alt={a.galleryAlt} /></section>
      {id === 'oath' && (
        <section className="wrap section is-tight">
          <h2>The Secretariat at work</h2>
          <Gallery names={['secretariat-51', 'secretariat-49', 'secretariat-48', 'secretariat-53', 'secretariat-47']} alt="The Secretariat of the Diplomacy Community" />
        </section>
      )}
      <nav className="wrap more" aria-label="More activities">
        <h2>More activities</h2>
        <ul>
          {Object.entries(activities).filter(([key]) => key !== id).map(([key, o]) => (
            <li key={key}><Link to={o.to}><strong>{o.title}</strong><time>{o.date}</time></Link></li>
          ))}
        </ul>
      </nav>
    </>
  )
}

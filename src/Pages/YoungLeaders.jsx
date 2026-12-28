import useTitle from '../Components/useTitle'
import { join, youngLeaders } from '../content'
import { photo } from '../media'

export default function YoungLeaders() {
  useTitle('Young Leaders Platform')
  return (
    <>
      <section className="split-head">
        <div>
          <h1>Young Leaders Platform</h1>
          <p>{youngLeaders.intro}</p>
          <a className="button" href={join[0].href} target="_blank" rel="noopener noreferrer">Become a member</a>
        </div>
        <img src={photo('oath-08')} alt="Members listening to a speaker from the audience steps" />
      </section>
      <section className="wrap section lists">
        {youngLeaders.lists.map((l) => (
          <div key={l.title}><h2>{l.title}</h2><ul>{l.items.map((i) => <li key={i}>{i}</li>)}</ul></div>
        ))}
      </section>
    </>
  )
}

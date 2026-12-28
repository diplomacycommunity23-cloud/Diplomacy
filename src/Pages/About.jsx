import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import useTitle from '../Components/useTitle'
import { about, timeline } from '../content'
import { photo } from '../media'

const titles = { who: 'Who we are', story: 'Our story', mission: 'Our mission' }

export default function About({ section }) {
  useTitle(titles[section])
  useEffect(() => {
    if (section === 'who') window.scrollTo(0, 0)
    else document.getElementById(section).scrollIntoView()
  }, [section])

  return (
    <div data-scroll-target>
      <section className="split-head" id="who">
        <div>
          <h1>Who we are</h1>
          {about.who.map((t) => <p key={t}>{t}</p>)}
        </div>
        <img src={photo('stand-0780')} alt="Four members of the Diplomacy Community at ADA University" />
      </section>

      <section className="wrap section story-block" id="story">
        <div>
          <h2>Our story</h2>
          <p>{about.story[0]}</p>
        </div>
        <ol className="timeline">
          {timeline.map((t) => (
            <li key={t.date}>
              <time>{t.date}</time>
              {t.to ? <Link to={t.to}>{t.text}</Link> : <span>{t.text}</span>}
            </li>
          ))}
        </ol>
      </section>

      <section className="photo-band" id="mission">
        <img src={photo('secretariat-52')} alt="The Secretariat around a meeting table" loading="lazy" />
        <div>
          <h2>Our mission</h2>
          {about.mission.map((t) => <p key={t}>{t}</p>)}
          <Link className="textlink" to="/internalinterests">Our interests</Link>
        </div>
      </section>
    </div>
  )
}

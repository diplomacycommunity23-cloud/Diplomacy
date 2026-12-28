import { Link } from 'react-router-dom'
import useTitle from '../Components/useTitle'
import ContactForm from '../Components/ContactForm'
import { about, activities } from '../content'
import { photo } from '../media'
import logo from '../media/logo-white.webp'

export default function Home() {
  useTitle()
  const { visits, oath, stand } = activities
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <h1>Diplomacy in Dynamics, Dialogue for Development</h1>
            <p>A community in Baku for young people who want to work in diplomacy and international relations.</p>
            <Link className="button is-light" to="/whoweare">Who we are</Link>
          </div>
          <img src={logo} alt="" width="453" height="551" />
        </div>
      </section>

      <section className="wrap section intro">
        <img src={photo('oath-45')} alt="Members of the Diplomacy Community in the atrium of ADA University" />
        <div>
          <h2>About us</h2>
          <p>{about.story[0]}</p>
          <Link className="textlink" to="/ourstory">Our story</Link>
        </div>
      </section>

      <section className="wrap section is-tight" aria-labelledby="act-title">
        <h2 id="act-title">Activities</h2>
        <div className="stories">
          {[visits, oath, stand].map((a) => (
            <Link key={a.to} to={a.to} className="story">
              <img src={photo(a.cover)} alt="" loading="lazy" />
              <h3>{a.title}</h3>
              <time>{a.date}</time>
            </Link>
          ))}
        </div>
      </section>

      <section className="soft" aria-labelledby="sg-title">
        <div className="wrap section contact">
          <div>
            <h2 id="sg-title">Write to the Secretary-General</h2>
            <p>Huseyn Abdullayev founded the Diplomacy Community in 2020.</p>
            <Link className="textlink" to="/secretarygeneral">About the Secretary-General</Link>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  )
}

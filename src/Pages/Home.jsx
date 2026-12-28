import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import useTitle from '../Components/useTitle'
import Carousel from '../Components/Carousel'
import HeroVideo from '../Components/HeroVideo'
import ContactForm from '../Components/ContactForm'
import { about, activities, explore } from '../content'
import { photo } from '../media'
import { parallax } from '../motion'

export default function Home() {
  useTitle()
  useEffect(() => parallax(), [])
  const { visits, oath, stand } = activities
  return (
    <>
      <section className="hero">
        <HeroVideo />
        <div className="wrap">
          <h1>Diplomacy Community</h1>
          <p className="slogan">Diplomacy in Dynamics, Dialogue for Development</p>
        </div>
      </section>

      <section className="section" aria-labelledby="about-title">
        <div className="wrap split">
          <h2 id="about-title" className="display">A platform for young diplomats</h2>
          <div>
            <p>{about.story[0]}</p>
            <Link className="textlink" to="/whoweare">Who we are</Link>
          </div>
        </div>
        <Carousel label="Explore the community" items={explore} />
      </section>

      <section className="wrap team" aria-labelledby="team-title">
        <div className="team-head">
          <h2 id="team-title" className="display">The Secretariat</h2>
          <Link className="textlink" to="/structure">See our structure</Link>
        </div>
        <div className="team-photo">
          <img src={photo('secretariat-53')} alt="The Secretariat of the Diplomacy Community" loading="lazy" />
        </div>
      </section>

      <section className="wrap section" aria-labelledby="act-title">
        <h2 id="act-title" className="display">Activities</h2>
        <Link to={visits.to} className="lead-story">
          <span className="zoom"><img src={photo('alley-8134')} alt="" loading="lazy" /></span>
          <div>
            <h3>{visits.title}</h3>
            <p>{visits.body[0]}</p>
            <time>{visits.date}</time>
          </div>
        </Link>
        <div className="stories">
          {[oath, stand].map((a) => (
            <Link key={a.to} to={a.to} className="story">
              <span className="zoom"><img src={photo(a.cover)} alt="" loading="lazy" /></span>
              <div>
                <h3>{a.title}</h3>
                <p>{a.short}</p>
                <time>{a.date}</time>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="soft" aria-labelledby="sg-title">
        <div className="wrap section contact">
          <div>
            <h2 id="sg-title" className="display">Write to the Secretary-General</h2>
            <p>Huseyn Abdullayev founded the Diplomacy Community in 2020.</p>
            <Link className="textlink" to="/secretarygeneral">About the Secretary-General</Link>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  )
}

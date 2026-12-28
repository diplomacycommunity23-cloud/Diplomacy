import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import useTitle from '../Components/useTitle'
import Handshakes from '../Components/Handshakes'
import StakeholderGlobe from '../Components/StakeholderGlobe'
import ContactForm from '../Components/ContactForm'
import { about, activities, awards, interests, join } from '../content'
import { photo } from '../media'
import video from '../media/baku-night.mp4'
import poster from '../media/baku-night.jpg'
import portrait from '../media/secretary-general.webp'
import gold from '../media/award-gold.webp'
import silver from '../media/award-silver.webp'

const HeroVideo = () => {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) ref.current.play().catch(() => {})
  }, [])
  return (
    <>
      <video
        ref={ref} src={video} poster={poster} muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
      />
      <button type="button" className="hero-toggle" onClick={() => (playing ? ref.current.pause() : ref.current.play())}>
        {playing ? 'Pause video' : 'Play video'}
      </button>
    </>
  )
}

export default function Home() {
  useTitle()
  const { visits, oath, stand } = activities
  return (
    <>
      <section className="hero">
        <HeroVideo />
        <div className="hero-text">
          <h1><span>Diplomacy in</span> <span>Dynamics,</span> <span>Dialogue for</span> <span>Development</span></h1>
          <p>A community in Baku for young people who want to work in diplomacy and international relations.</p>
          <Link className="button is-light" to="/whoweare">Who we are</Link>
        </div>
      </section>

      <nav className="actions" aria-label="Join the community">
        {join.map((j) => (
          <a key={j.label} href={j.href} target="_blank" rel="noopener noreferrer"><strong>{j.label}</strong><span>{j.text}</span></a>
        ))}
      </nav>

      <section className="statement">
        <div className="wrap">
          <h2>A platform for the next generation of diplomats</h2>
          <div>
            <p>{about.story[0]}</p>
            <Link className="button" to="/ourstory">Our story</Link>
          </div>
        </div>
        <img src={photo('oath-45')} alt="Members of the Diplomacy Community in the atrium of ADA University" loading="lazy" />
      </section>

      <Handshakes />

      <section className="wrap section" aria-labelledby="act-title">
        <h2 id="act-title">Activities</h2>
        <div className="stories">
          {[visits, oath, stand].map((a) => (
            <Link key={a.to} to={a.to} className="story">
              <span className="story-photo"><img src={photo(a.cover)} alt="" loading="lazy" /></span>
              <span className="story-text">
                <time>{a.date}</time>
                <h3>{a.title}</h3>
                <p>{a.short}</p>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="pact" aria-label="Our interests">
        {interests.map((i) => (
          <article key={i.id}><h2>{i.title}</h2><p>{i.text}</p></article>
        ))}
      </section>

      <section className="light section" aria-labelledby="stake-title">
        <div className="wrap">
          <h2 id="stake-title">Who we work with and for</h2>
          <StakeholderGlobe />
        </div>
      </section>

      <section className="deep" aria-labelledby="award-title"><div className="wrap section award-teaser">
        <div className="medals"><img src={silver} alt="Silver Award medallion" loading="lazy" /><img src={gold} alt="Gold Award medallion" loading="lazy" /></div>
        <div>
          <h2 id="award-title">Diplomacy Community Awards</h2>
          <p>{awards.intro[0]}</p>
          <Link className="button" to="/dcaward">See the two awards</Link>
        </div>
      </div></section>

      <section className="sg" aria-labelledby="sg-title">
        <img src={portrait} alt="Huseyn Abdullayev" loading="lazy" />
        <div className="sg-text">
          <h2 id="sg-title">Write to the Secretary-General</h2>
          <p>Huseyn Abdullayev founded the Diplomacy Community in 2020. <Link to="/secretarygeneral">Read about his role</Link></p>
          <ContactForm />
        </div>
      </section>
    </>
  )
}

import useTitle from '../Components/useTitle'
import { interests } from '../content'
import { photo } from '../media'

export default function Interests({ active }) {
  useTitle(interests.find((i) => i.id === active).title)
  const ordered = [...interests].sort((a, b) => (b.id === active) - (a.id === active))
  return (
    <>
      <h1 className="sr-only">Our interests</h1>
      <section className="pact is-page">
        {ordered.map((i) => <article key={i.id}><h2>{i.title}</h2><p>{i.text}</p></article>)}
      </section>
      <img className="wide-photo" src={photo('stand-0819')} alt="Members at the Diplomacy Community stand, with national flags behind them" />
    </>
  )
}

import useTitle from '../Components/useTitle'
import { awards } from '../content'
import gold from '../media/award-gold.webp'
import silver from '../media/award-silver.webp'

export default function Awards() {
  useTitle('DC Awards')
  return (
    <>
      <section className="wrap page-head">
        <h1>Diplomacy Community Awards</h1>
        <div className="prose">{awards.intro.map((t) => <p key={t}>{t}</p>)}</div>
      </section>
      {[['gold', gold], ['silver', silver]].map(([key, src]) => (
        <section key={key} className={`award is-${key}`}>
          <div className="wrap">
            <img src={src} alt={`${awards[key].title} medallion`} />
            <div>
              <h2>{awards[key].title}</h2>
              <p className="lead">{awards[key].who}</p>
              {awards[key].body.map((t) => <p key={t}>{t}</p>)}
            </div>
          </div>
        </section>
      ))}
    </>
  )
}

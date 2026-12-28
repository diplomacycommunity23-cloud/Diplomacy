import useTitle from '../Components/useTitle'
import { CONSTITUTION_PDF, constitution } from '../content'

const page = (n) => `${CONSTITUTION_PDF}#page=${n}`
const Row = ({ title, n }) => (
  <a href={page(n)} target="_blank" rel="noopener noreferrer"><span>{title}</span><span>{n}</span></a>
)

export default function Constitution() {
  useTitle('Constitution')
  return (
    <section className="wrap page-head constitution">
      <div>
        <h1>Constitution</h1>
        <p>Submitted by Huseyn Abdullayev, Secretary-General, on 10 August 2023. It sets out the roles, policies and oath of the Diplomacy Community in 43 pages.</p>
        <a className="button" href={CONSTITUTION_PDF} target="_blank" rel="noopener noreferrer">Open the PDF</a>
      </div>
      <ol className="contents">
        {constitution.map((c) => (
          <li key={c.title}>
            <Row title={c.title} n={c.page} />
            {c.items.length > 0 && <ul>{c.items.map(([t, n]) => <li key={t}><Row title={t} n={n} /></li>)}</ul>}
          </li>
        ))}
      </ol>
    </section>
  )
}

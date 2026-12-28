import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import useTitle from '../Components/useTitle'
import { CONSTITUTION_PDF, roles, tree } from '../content'
import { photo } from '../media'

export default function Structure() {
  useTitle('Structure')
  const [active, setActive] = useState('sg')
  const panel = useRef(null)
  const role = roles[active]

  const choose = (id) => {
    setActive(id)
    // On small screens the panel sits below the tree, so bring it into view.
    if (window.matchMedia('(max-width: 1080px)').matches) panel.current.scrollIntoView({ block: 'center' })
  }

  const branch = (node) => (
    <li key={node.id}>
      <button type="button" aria-pressed={active === node.id} onClick={() => choose(node.id)}>{roles[node.id].title}</button>
      {node.children && <ul>{node.children.map(branch)}</ul>}
    </li>
  )

  return (
    <>
      <section className="wrap page-head">
        <h1>Structure</h1>
        <p>Choose a role to see what it is responsible for.</p>
      </section>
      <section className="deep org-section">
        <div className="wrap">
          <ul className="org">{branch(tree)}</ul>
          <div ref={panel} className="role" aria-live="polite">
            <h2>{role.title}</h2>
            <ul>{role.duties.map((d) => <li key={d}>{d}</li>)}</ul>
            {role.page
              ? <a className="textlink" href={`${CONSTITUTION_PDF}#page=${role.page}`} target="_blank" rel="noopener noreferrer">Full task role in the Constitution</a>
              : <Link className="textlink" to={role.to}>About the Secretary-General</Link>}
          </div>
        </div>
      </section>
      <img className="wide-photo" src={photo('secretariat-53')} alt="The Secretariat of the Diplomacy Community" loading="lazy" />
    </>
  )
}

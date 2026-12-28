import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import emblemNavy from '../media/emblem-navy.webp'
import { EMAIL, PHONE, join, nav, social } from '../content'

const Item = ({ item }) =>
  item.href
    ? <a href={item.href} target="_blank" rel="noopener noreferrer">{item.label}</a>
    : <NavLink to={item.to}>{item.label}</NavLink>

export default function Header() {
  const [open, setOpen] = useState(null) // label of the open dropdown
  const [drawer, setDrawer] = useState(false)
  const root = useRef(null)

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(null); setDrawer(false) } }
    const onDown = (e) => { if (!root.current?.contains(e.target)) setOpen(null) }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [drawer])

  return (
    <>
    <div className="topbar">
      <div>
        <p>Diplomacy in Dynamics, Dialogue for Development</p>
        <ul>
          <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          <li><a href={PHONE.href}>{PHONE.label}</a></li>
          {social.slice(0, 3).map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
        </ul>
      </div>
    </div>
    <header ref={root} className="header">
      <div className="header-row">
        <Link to="/" className="brand" aria-label="Diplomacy Community, home">
          <img src={emblemNavy} alt="" width="56" height="56" />
          <span>Diplomacy<br />Community</span>
        </Link>
        <nav className="nav" aria-label="Main">
          {nav.map((group) => (
            <div
              key={group.label}
              className="nav-group"
              onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(group.label)}
              onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(null)}
            >
              <button
                type="button"
                aria-expanded={open === group.label}
                onClick={(e) => setOpen(open === group.label && e.detail === 0 ? null : group.label)}
              >
                {group.label}
              </button>
              {open === group.label && (
                <ul className="dropdown">
                  {group.items.map((item) => <li key={item.label}><Item item={item} /></li>)}
                </ul>
              )}
            </div>
          ))}
        </nav>
        <a className="button header-cta" href={join[0].href} target="_blank" rel="noopener noreferrer">Become a member</a>
        <button type="button" className="menu-button" aria-expanded={drawer} aria-controls="drawer" onClick={() => setDrawer(!drawer)}>
          {drawer ? 'Close' : 'Menu'}
        </button>
      </div>
      {drawer && (
        <nav className="drawer" id="drawer" aria-label="Main">
          {nav.map((group) => (
            <section key={group.label}>
              <h2>{group.label}</h2>
              <ul>{group.items.map((item) => <li key={item.label}><Item item={item} /></li>)}</ul>
            </section>
          ))}
        </nav>
      )}
    </header>
    </>
  )
}

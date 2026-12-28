import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import emblemNavy from '../media/emblem-navy.webp'
import { join, nav } from '../content'

const Item = ({ item }) =>
  item.href
    ? <a href={item.href} target="_blank" rel="noopener noreferrer">{item.label}</a>
    : <NavLink to={item.to}>{item.label}</NavLink>

export default function Header({ pathname }) {
  const [open, setOpen] = useState(null) // label of the open dropdown
  const [drawer, setDrawer] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const root = useRef(null)
  // On the home page the header sits on the photo until the visitor scrolls.
  const overlay = pathname === '/' && !scrolled && !drawer

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(null); setDrawer(false) } }
    const onDown = (e) => { if (!root.current?.contains(e.target)) setOpen(null) }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [drawer])

  return (
    <header ref={root} className={`header${overlay ? ' is-overlay' : ''}`}>
      <div className="header-row">
        <Link to="/" className="brand" aria-label="Diplomacy Community, home">
          <img src={emblemNavy} alt="" width="44" height="44" />
          <span>Diplomacy Community</span>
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
        <button type="button" className="menu-button" aria-expanded={drawer} aria-controls="drawer" aria-label={drawer ? 'Close menu' : 'Open menu'} onClick={() => setDrawer(!drawer)}>
          <span /><span /><span />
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
  )
}

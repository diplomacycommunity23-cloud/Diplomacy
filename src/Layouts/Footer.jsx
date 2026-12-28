import { Link, useLocation } from 'react-router-dom'
import logo from '../media/logo-white.webp'
import { EMAIL, PHONE, join, nav, social } from '../content'

export default function Footer() {
  // The home page shows the join links right under the hero instead.
  const isHome = useLocation().pathname === '/'
  return (
    <footer className={isHome ? 'footer is-home' : 'footer'}>
      {!isHome && <section className="join-band" aria-labelledby="join-title"><div className="wrap join">
        <h2 id="join-title">Join the community</h2>
        <ul>
          {join.map((item) => (
            <li key={item.label}>
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                <strong>{item.label}</strong>
                <span>{item.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </div></section>}
      <div className="wrap footer-main">
        <img src={logo} alt="Diplomacy Community" width="130" height="158" loading="lazy" />
        {nav.slice(0, 3).map((group) => (
          <nav key={group.label} aria-label={group.label}>
            <h3>{group.label}</h3>
            <ul>{group.items.map((i) => <li key={i.to}><Link to={i.to}>{i.label}</Link></li>)}</ul>
          </nav>
        ))}
        <div>
          <h3>Contact</h3>
          <ul>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><a href={PHONE.href}>{PHONE.label}</a></li>
          </ul>
        </div>
        <div>
          <h3>Follow</h3>
          <ul>{social.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul>
        </div>
      </div>
      <p className="wrap legal">© {new Date().getFullYear()} Diplomacy Community. All rights reserved.</p>
    </footer>
  )
}

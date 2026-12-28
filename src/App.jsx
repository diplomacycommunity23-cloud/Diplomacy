import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { BrowserRouter, MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import Header from './Layouts/Header'
import Footer from './Layouts/Footer'
import Home from './Pages/Home'
import About from './Pages/About'
import Interests from './Pages/Interests'
import SecretaryGeneral from './Pages/SecretaryGeneral'
import Awards from './Pages/Awards'
import Activity from './Pages/Activity'
import Constitution from './Pages/Constitution'
import Structure from './Pages/Structure'
import Stakeholders from './Pages/Stakeholders'
import YoungLeaders from './Pages/YoungLeaders'
import { NotFound, Unpublished } from './Pages/Empty'
import { unpublished } from './content'
import { reducedMotion, revealOnScroll } from './motion'

// The hosted preview cannot use real paths, so it keeps the route in memory
// and mirrors it to a plain hash.
const isPreview = import.meta.env.MODE === 'preview'
const Router = isPreview ? MemoryRouter : BrowserRouter
const routerProps = isPreview ? { initialEntries: [`/${window.location.hash.slice(1)}`] } : {}

const LEAVE_MS = 260

const Site = () => {
  const location = useLocation()
  // The page on screen. It stays until the old page has faded out.
  const [shown, setShown] = useState(location)
  const main = useRef(null)
  const leaving = shown.pathname !== location.pathname

  useEffect(() => {
    if (!leaving) return undefined
    const timer = setTimeout(() => setShown(location), reducedMotion() ? 0 : LEAVE_MS)
    return () => clearTimeout(timer)
  }, [leaving, location])

  useEffect(() => {
    if (isPreview) window.history.replaceState(null, '', shown.pathname === '/' ? '#' : `#${shown.pathname.slice(1)}`)
    // Pages with a "section" target scroll themselves.
    if (!document.querySelector('[data-scroll-target]')) window.scrollTo(0, 0)
  }, [shown.pathname])

  useLayoutEffect(() => revealOnScroll(main.current), [shown.pathname])

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); main.current.focus() }}>Skip to content</a>
      <Header key={`header-${shown.pathname}`} pathname={shown.pathname} />
      <div className={leaving ? 'page is-leaving' : 'page'} key={`page-${shown.pathname}`}>
        <main id="main" ref={main} tabIndex={-1}>
          <Routes location={shown}>
            <Route path="/" element={<Home />} />
            <Route path="/whoweare" element={<About section="who" />} />
            <Route path="/ourstory" element={<About section="story" />} />
            <Route path="/ourmission" element={<About section="mission" />} />
            <Route path="/internalinterests" element={<Interests active="internal" />} />
            <Route path="/internationalinterests" element={<Interests active="international" />} />
            <Route path="/secretarygeneral" element={<SecretaryGeneral />} />
            <Route path="/dcaward" element={<Awards />} />
            <Route path="/officialvisits" element={<Activity id="visits" />} />
            <Route path="/secretariatmeetings" element={<Activity id="oath" />} />
            <Route path="/workshops" element={<Activity id="stand" />} />
            <Route path="/constitution" element={<Constitution />} />
            <Route path="/structure" element={<Structure />} />
            <Route path="/stakeholders" element={<Stakeholders />} />
            <Route path="/youngleaders" element={<YoungLeaders />} />
            {Object.entries(unpublished).map(([path, title]) => (
              <Route key={path} path={`/${path}`} element={<Unpublished title={title} />} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer pathname={shown.pathname} />
      </div>
    </>
  )
}

export default function App() {
  return <Router {...routerProps}><Site /></Router>
}

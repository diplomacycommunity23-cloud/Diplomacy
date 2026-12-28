import { Link } from 'react-router-dom'
import useTitle from '../Components/useTitle'
import { social } from '../content'

export function Unpublished({ title }) {
  useTitle(title)
  return (
    <section className="wrap page-head empty">
      <h1>{title}</h1>
      <p>Nothing has been published here yet. New events and publications are announced on <a href={social[0].href} target="_blank" rel="noopener noreferrer">Instagram</a> and <a href={social[1].href} target="_blank" rel="noopener noreferrer">LinkedIn</a>.</p>
      <Link className="button" to="/secretariatmeetings">See past activities</Link>
    </section>
  )
}

export function NotFound() {
  useTitle('Page not found')
  return (
    <section className="wrap page-head empty">
      <h1>Page not found</h1>
      <p>The address may have changed. Use the menu above, or start from the home page.</p>
      <Link className="button" to="/">Go to the home page</Link>
    </section>
  )
}

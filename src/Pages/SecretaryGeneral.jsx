import useTitle from '../Components/useTitle'
import ContactForm from '../Components/ContactForm'
import Gallery from '../Components/Gallery'
import { secretaryGeneral } from '../content'
import portrait from '../media/secretary-general.webp'

export default function SecretaryGeneral() {
  useTitle('Secretary-General')
  return (
    <>
      <section className="split-head">
        <div>
          <h1>Huseyn Abdullayev</h1>
          <p className="lead">Founding Secretary-General</p>
          {secretaryGeneral.slice(0, 2).map((t) => <p key={t}>{t}</p>)}
        </div>
        <img src={portrait} alt="Portrait of Huseyn Abdullayev" />
      </section>
      <section className="wrap section prose">
        {secretaryGeneral.slice(2).map((t) => <p key={t}>{t}</p>)}
      </section>
      <section className="wrap"><Gallery names={['secretariat-50', 'secretariat-46', 'oath-04']} alt="The Secretary-General at work" /></section>
      <section className="wrap section contact">
        <h2>Write to the Secretary-General</h2>
        <ContactForm />
      </section>
    </>
  )
}

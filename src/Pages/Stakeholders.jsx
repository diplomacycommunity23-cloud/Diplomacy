import useTitle from '../Components/useTitle'
import StakeholderGlobe from '../Components/StakeholderGlobe'

export default function Stakeholders() {
  useTitle('Stakeholders')
  return (
    <section className="deep is-page section">
      <div className="wrap">
        <h1>Who are our stakeholders?</h1>
        <StakeholderGlobe />
      </div>
    </section>
  )
}

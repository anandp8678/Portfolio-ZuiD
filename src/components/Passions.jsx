import { passions } from '../data/content.js'
import { PassionIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'

function PassionCard({ passion }) {
  return (
    <div className="passion-card">
      <span className="passion-index mono">{passion.index}</span>
      <PassionIcon name={passion.icon} className="icon" />
      <h3>{passion.title}</h3>
    </div>
  )
}

export default function Passions() {
  return (
    <section id="passions">
      <div className="wrap">
        <Reveal className="head-row" as="div">
          <div>
            <div className="kicker">
              <span className="rule" />
              What I work on
            </div>
            <h2>Four things I keep coming back to.</h2>
          </div>
        </Reveal>
      </div>

      <Reveal
        delay={80}
        className="passion-grid wrap"
        style={{ paddingInline: 0, maxWidth: 'var(--max)', marginInline: 'auto' }}
      >
        {passions.map((p) => (
          <PassionCard key={p.title} passion={p} />
        ))}
      </Reveal>
    </section>
  )
}

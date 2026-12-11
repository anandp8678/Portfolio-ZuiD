import { passions } from '../data/content.js'
import { PassionIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'
import SpotlightCard from './SpotlightCard.jsx'

function PassionCard({ passion }) {
  return (
    <SpotlightCard className="passion-card">
      <div className="passion-top">
        <span className="passion-icon-wrap">
          <PassionIcon name={passion.icon} className="icon" />
        </span>
        <span className="passion-index mono">{passion.index}</span>
      </div>

      <h3>{passion.title}</h3>
      {passion.description && <p>{passion.description}</p>}

      {passion.tags?.length > 0 && (
        <div className="passion-tags">
          {passion.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      )}
    </SpotlightCard>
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
          <p>Core disciplines I enjoy building and learning across.</p>
        </Reveal>

        <Reveal delay={80} className="passion-grid">
          {passions.map((p) => (
            <PassionCard key={p.title} passion={p} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}

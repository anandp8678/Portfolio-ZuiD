import { about, profile } from '../data/content.js'
import Reveal from './Reveal.jsx'

export default function About() {
  return (
    <section id="about" className="section-alt">
      <div className="wrap about-grid">
        <Reveal>
          <div className="kicker">
            <span className="rule" />
            About
          </div>
          <h2>
            A little about  <br />
            <br />
            me and what I do.
          </h2>
        </Reveal>

        <div>
          <Reveal delay={80} className="about-copy">
            {about.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal delay={160} as="dl" className="about-facts">
            <div className="about-fact">
              <dt>Studying</dt>
              <dd>{profile.degree}</dd>
            </div>
            <div className="about-fact">
              <dt>Based in</dt>
              <dd>{profile.location}</dd>
            </div>
            <div className="about-fact">
              <dt>Currently learning</dt>
              <dd>{profile.currentlyLearning}</dd>
            </div>
            <div className="about-fact">
              <dt>Open to</dt>
              <dd>{profile.openTo}</dd>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

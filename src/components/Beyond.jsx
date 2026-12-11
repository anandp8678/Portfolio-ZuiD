import { languagesKnown, hobbies } from '../data/content.js'
import Reveal from './Reveal.jsx'

export default function Beyond() {
  return (
    <section id="beyond">
      <div className="wrap beyond-grid">
        <Reveal>
          <div className="kicker">
            <span className="rule" />
            Beyond code
          </div>
          <h2>Languages I speak.</h2>
          <div className="chip-row">
            {languagesKnown.map((lang, i) => (
              <span className="chip" key={lang} style={{ transitionDelay: `${i * 40}ms` }}>
                {lang}
              </span>
            ))}
            {languagesKnown.length < 3 &&
              Array.from({ length: 3 - languagesKnown.length }).map((_, i) => (
                <span className="chip chip-add" key={`add-lang-${i}`}>
                  + add a language
                </span>
              ))}
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="kicker">
            <span className="rule" />
            &nbsp;
          </div>
          <h2>Hobbies & Interests</h2>
          <div className="chip-row">
            {hobbies.map((hobby, i) => (
              <span className="chip" key={hobby} style={{ transitionDelay: `${i * 40}ms` }}>
                {hobby}
              </span>
            ))}
            {hobbies.length < 4 &&
              Array.from({ length: 4 - hobbies.length }).map((_, i) => (
                <span className="chip chip-add" key={`add-hobby-${i}`}>
                  + add a hobby
                </span>
              ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

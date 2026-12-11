import { education } from '../data/content.js'
import Reveal from './Reveal.jsx'

export default function Education() {
  return (
    <section id="education">
      <div className="wrap">
        <Reveal className="head-row">
          <div>
            <div className="kicker">
              <span className="rule" />
              Education
            </div>
            <h2>Where the fundamentals came from.</h2>
          </div>
        </Reveal>

        <div>
          {education.map((edu, i) => (
            <Reveal delay={i * 60} className="edu-item" key={i}>
              <div>
                <span className="edu-level mono">{edu.level}</span>
                <span className="edu-year mono">{edu.years}</span>
              </div>
              <div>
                <div className="edu-name">{edu.name}</div>
                {edu.course && <div className="edu-course">{edu.course}</div>}
                <div className="edu-meta">
                  {edu.meta.map((m, j) => (
                    <span key={j}>{m}</span>
                  ))}
                </div>
                <p className="edu-desc">{edu.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

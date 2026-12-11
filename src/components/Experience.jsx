import { experience } from '../data/content.js'
import Reveal from './Reveal.jsx'

function TimelineItem({ item, index }) {
  return (
    <Reveal delay={index * 60} className="tl-item">
      <div className="tl-node" />
      <div className="tl-head">
        <div className="tl-role">
          {item.role} · <span className="tl-company">{item.company}</span>
        </div>
        <div className="tl-duration">{item.duration}</div>
      </div>
      <ul className="tl-body">
        {item.responsibilities.map((r, i) => (
          <li key={i}>{r}</li>
        ))}
      </ul>
      <div className="tl-tech">
        {item.tech.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </Reveal>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="section-alt">
      <div className="wrap">
        <Reveal className="head-row">
          <div>
            <div className="kicker">
              <span className="rule" />
              Experience
            </div>
            <h2>Three internships, in order.</h2>
          </div>
        </Reveal>

        <div className="timeline">
          {experience.map((item, i) => (
            <TimelineItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

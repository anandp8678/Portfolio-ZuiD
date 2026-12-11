import { skills } from '../data/content.js'
import Reveal from './Reveal.jsx'

function SkillCategory({ title, items }) {
  return (
    <div className="skill-cat">
      <h4>{title}</h4>
      <div className="skill-tags">
        {items.map((item) => (
          <span className="skill-tag" key={item}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <Reveal className="head-row">
          <div>
            <div className="kicker">
              <span className="rule" />
              Toolkit
            </div>
            <h2>What I build with.</h2>
          </div>
          <p></p>
        </Reveal>

        <Reveal delay={80} className="skills-grid">
          {Object.entries(skills).map(([title, items]) => (
            <SkillCategory key={title} title={title} items={items} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}

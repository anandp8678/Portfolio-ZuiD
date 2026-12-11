import { skills } from '../data/content.js'
import Reveal from './Reveal.jsx'

function SkillCategory({ title, items, index }) {
  return (
    <Reveal delay={index * 70} className="skill-cat">
      <h4>{title}</h4>
      <div className="skill-tags">
        {items.map((item, j) => (
          <span
            className="skill-tag"
            key={item}
            style={{ transitionDelay: `${Math.min(j * 30, 180)}ms` }}
          >
            {item}
          </span>
        ))}
      </div>
    </Reveal>
  )
}

export default function Skills() {
  const allSkills = Object.values(skills).flat()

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
          <p>Languages, frameworks, and tools I ship with across web and mobile.</p>
        </Reveal>

        <div className="skills-marquee" aria-hidden="true">
          <div className="skills-marquee__track">
            {[...allSkills, ...allSkills].map((skill, idx) => (
              <span className="skills-marquee__item" key={`${skill}-${idx}`}>
                <span className="skills-marquee__dot" />
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="skills-grid">
          {Object.entries(skills).map(([title, items], i) => (
            <SkillCategory key={title} title={title} items={items} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

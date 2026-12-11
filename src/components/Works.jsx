import { works, isFilledText } from '../data/content.js'
import Reveal from './Reveal.jsx'

export default function Works() {
  const realWorks = works.filter((w) => isFilledText(w.title))
  if (realWorks.length === 0) return null

  return (
    <section id="works" className="section-alt">
      <div className="wrap">
        <Reveal className="head-row">
          <div>
            <div className="kicker">
              <span className="rule" />
              Elsewhere
            </div>
            <h2>Works &amp; contributions.</h2>
          </div>
          <p>Smaller things that don&apos;t need a full case study.</p>
        </Reveal>

        <Reveal delay={80} className="works-list">
          {realWorks.map((w, i) => (
            <div className="works-item" key={i}>
              <span className="works-cat mono">{w.category}</span>
              <div className="works-title">
                {w.title}
                <span>{w.note}</span>
              </div>
              <span className="works-year mono">{w.year}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

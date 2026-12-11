import { useEffect, useRef, useState } from 'react'
import { experience } from '../data/content.js'
import Reveal from './Reveal.jsx'

function TimelineItem({ item, index, active }) {
  return (
    <Reveal delay={index * 70} className={`tl-item ${active ? 'tl-item--active' : ''}`}>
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
  const timelineRef = useRef(null)
  const [beamProgress, setBeamProgress] = useState(0)

  useEffect(() => {
    const el = timelineRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setBeamProgress(1)
      return
    }

    let raf = 0
    const updateBeam = () => {
      raf = 0
      const rect = el.getBoundingClientRect()
      const triggerY = window.innerHeight * 0.65
      const raw = (triggerY - rect.top) / Math.max(1, rect.height)
      setBeamProgress(Math.min(1, Math.max(0, raw)))
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateBeam)
    }

    updateBeam()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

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

        <div ref={timelineRef} className="timeline">
          <div
            className="timeline-beam"
            style={{ transform: `scaleY(${beamProgress.toFixed(4)})` }}
            aria-hidden="true"
          />
          {experience.map((item, i) => {
            const threshold = experience.length > 1 ? i / (experience.length - 0.35) : 0.1
            return <TimelineItem key={i} item={item} index={i} active={beamProgress >= threshold} />
          })}
        </div>
      </div>
    </section>
  )
}

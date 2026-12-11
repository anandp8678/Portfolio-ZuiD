import { useRef } from 'react'
import { projects, isValidUrl } from '../data/content.js'
import { PassionIcon, IconGitHub, IconExternal } from './Icons.jsx'
import Reveal from './Reveal.jsx'

function ProjectVisual({ project }) {
  const cardRef = useRef(null)

  const handleMove = (e) => {
    const el = cardRef.current
    if (!el || e.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const rect = el.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width
    const ny = (e.clientY - rect.top) / rect.height
    const rx = (0.5 - ny) * 9
    const ry = (nx - 0.5) * 9

    el.style.setProperty('--px', `${(nx * 100).toFixed(1)}%`)
    el.style.setProperty('--py', `${(ny * 100).toFixed(1)}%`)
    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`)
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`)
  }

  const handleLeave = () => {
    const el = cardRef.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <div
      ref={cardRef}
      className="project-visual"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <div className="project-visual__chrome">
        <span className="project-visual__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="project-tag">{project.tag}</span>
      </div>

      <div className="project-visual__emblem">
        <PassionIcon name={project.icon} />
      </div>

      <div className="project-visual__footer">
        <span className="project-visual__title">{project.name}</span>
        <div className="project-visual__chips">
          {project.tech.slice(0, 3).map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <Reveal className="project" as="div">
      <ProjectVisual project={project} />
      <div>
        <span className="project-num">{project.number}</span>
        <h3>{project.name}</h3>
        <p className="project-desc">{project.description}</p>

        <div className="project-block">
          <span className="label">Problem</span>
          <p>{project.problem}</p>
        </div>

        <div className="project-block">
          <span className="label">Key features</span>
          <ul>
            {project.features.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </div>

        <div className="project-tech">
          {project.tech.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>

        {(isValidUrl(project.codeUrl) || isValidUrl(project.demoUrl)) && (
          <div className="project-links">
            {isValidUrl(project.codeUrl) && (
              <a href={project.codeUrl} target="_blank" rel="noopener noreferrer">
                <IconGitHub />
                Code
              </a>
            )}
            {isValidUrl(project.demoUrl) && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                <IconExternal />
                Live Demo
              </a>
            )}
          </div>
        )}
      </div>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <Reveal className="head-row">
          <div>
            <div className="kicker">
              <span className="rule" />
              Selected work
            </div>
            <h2>Projects.</h2>
          </div>
          <p>Full-stack builds combining clean interfaces with real backend logic.</p>
        </Reveal>

        {projects.map((project, i) => (
          <ProjectCard key={i} project={project} />
        ))}
      </div>
    </section>
  )
}

import { projects, isValidUrl } from '../data/content.js'
import { PassionIcon, IconGitHub, IconExternal } from './Icons.jsx'
import Reveal from './Reveal.jsx'

function ProjectCard({ project }) {
  return (
    <Reveal className="project" as="div">
      <div className="project-visual">
        <span className="project-tag">{project.tag}</span>
        <PassionIcon name={project.icon} />
      </div>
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
        <div className="head-row">
          <div>
            <div className="kicker">
              <span className="rule" />
              Selected work
            </div>
            <h2>Projects.</h2>
          </div>
          <p></p>
        </div>

        {projects.map((project, i) => (
          <ProjectCard key={i} project={project} />
        ))}
      </div>
    </section>
  )
}

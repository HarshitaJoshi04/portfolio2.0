import { ArrowUpRight, Github } from 'lucide-react'
import ProjectMedia from './ProjectMedia.jsx'
import { hasProjectValue } from '../data/projects.js'

function isSafeHttpUrl(value) {
  if (!hasProjectValue(value)) return false
  try {
    return ['http:', 'https:'].includes(new URL(value, window.location.href).protocol)
  } catch {
    return false
  }
}

export default function ProjectItem({ project }) {
  const name = hasProjectValue(project.name) ? project.name : '[PROJECT NAME]'
  const category = hasProjectValue(project.category) ? project.category : '[CATEGORY]'
  const year = hasProjectValue(project.year) ? project.year : '[YEAR]'
  const description = hasProjectValue(project.description) ? project.description : '[ONE-LINE PROJECT DESCRIPTION]'
  const technologies = Array.isArray(project.technologies) ? project.technologies.filter(Boolean) : []
  const liveReady = isSafeHttpUrl(project.liveUrl)
  const githubReady = isSafeHttpUrl(project.githubUrl)

  return (
    <li className="project-card">
      <article className="project-card-inner">
        <div className="project-card-media">
          <ProjectMedia media={project.media} number={project.number} label={`${name} preview`} />
        </div>

        <div className="project-card-body">
          <div className="project-card-meta">
            <span className="project-card-number">{project.number}</span>
            <span className="project-card-category">{category}</span>
            <span className="project-card-year">{year}</span>
          </div>

          <h3 className="project-card-title">{name}</h3>
          <p className="project-card-desc">{description}</p>

          {technologies.length > 0 && (
            <ul className="project-card-tags" aria-label="Technologies used">
              {technologies.map((tech) => (
                <li key={tech} className="project-card-tag">{tech}</li>
              ))}
            </ul>
          )}

          <div className="project-card-links">
            {liveReady ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="project-card-link interactive"
                data-cursor="view"
                data-sound-click
              >
                Live Site <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
              </a>
            ) : (
              <span className="project-card-link-placeholder">Live URL pending</span>
            )}

            {githubReady ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="project-card-link project-card-link-muted interactive"
                data-cursor="view"
                data-sound-click
              >
                <Github size={14} strokeWidth={1.6} aria-hidden="true" /> GitHub
              </a>
            ) : (
              <span className="project-card-link-placeholder">GitHub pending</span>
            )}
          </div>
        </div>
      </article>
    </li>
  )
}

import ProjectItem from './ProjectItem.jsx'

export default function ProjectList({ projects }) {
  return (
    <ol className="project-cards-grid" aria-label="Selected projects">
      {projects.map((project) => (
        <ProjectItem key={project.id} project={project} />
      ))}
    </ol>
  )
}

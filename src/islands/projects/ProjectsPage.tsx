import { projects, projectsPage } from '../../content/projects'
import { usePageTitle } from '../../navigation/usePageTitle'
import PageHeader from '../../components/ui/PageHeader'
import ProjectCard from './ProjectCard'

/** Projects: title, then every project as a compact card, side by side (fewer columns on smaller screens). */
function ProjectsPage() {
  usePageTitle(projectsPage.title)
  return (
    <div className="projects-page">
      <PageHeader title={projectsPage.title} subtitle={projectsPage.subtitle} />
      <div className="project-list">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  )
}

export default ProjectsPage

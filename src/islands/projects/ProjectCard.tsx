import type { Project } from '../../content/types'
import { projectsPage } from '../../content/projects'
import { site } from '../../content/site'
import Card from '../../components/ui/Card'
import Icon from '../../components/ui/Icon'
import TagList from '../../components/ui/TagList'
import ProjectPreview from './ProjectPreview'

/** One project in the grid: preview, name, subtitle, description, tags and "Explore Project" (its GitHub repo). */
function ProjectCard({ project }: { project: Project }) {
  const headingId = `project-${project.slug}`
  return (
    <Card as="article" className="project-card" aria-labelledby={headingId}>
      <ProjectPreview project={project} />
      <div className="project-card__body">
        <h2 className="project-card__name" id={headingId}>
          {project.name}
        </h2>
        <p className="project-card__subtitle">{project.subtitle}</p>
        <p className="project-card__description">{project.description}</p>
        <TagList tags={project.tags} label={site.ui.tagsLabel} />
        <a className="button button--outline project-card__explore" href={project.repo} target="_blank" rel="noopener">
          {projectsPage.explore}
          <span className="visually-hidden">
            : {project.name} {site.ui.opensInNewTab}
          </span>
          <Icon name="external" />
        </a>
      </div>
    </Card>
  )
}

export default ProjectCard

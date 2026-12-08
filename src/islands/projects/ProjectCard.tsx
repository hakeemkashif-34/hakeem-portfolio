import { Link } from 'react-router'
import type { Project } from '../../content/types'
import { projectsPage } from '../../content/projects'
import { site } from '../../content/site'
import Card from '../../components/ui/Card'
import Icon from '../../components/ui/Icon'
import PlaceholderImage from '../../components/ui/PlaceholderImage'
import TagList from '../../components/ui/TagList'

/** One project in the grid: preview, name, subtitle, description, tags and "Explore Project". */
function ProjectCard({ project }: { project: Project }) {
  const headingId = `project-${project.slug}`
  return (
    <Card as="article" className="project-card" aria-labelledby={headingId}>
      <PlaceholderImage src={project.image} name={project.name} alt={`${project.name} preview`} shape="preview" />
      <div className="project-card__body">
        <h2 className="project-card__name" id={headingId}>
          {project.name}
        </h2>
        <p className="project-card__subtitle">{project.subtitle}</p>
        <p className="project-card__description">{project.description}</p>
        <TagList tags={project.tags} label={site.ui.tagsLabel} />
        <Link className="button button--outline project-card__explore" to={`/projects/${project.slug}`}>
          {projectsPage.explore}
          <span className="visually-hidden">: {project.name}</span>
          <Icon name="arrow" />
        </Link>
      </div>
    </Card>
  )
}

export default ProjectCard

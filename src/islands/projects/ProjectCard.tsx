import type { Project } from '../../content/types'
import { projectsPage } from '../../content/projects'
import { site } from '../../content/site'
import Card from '../../components/ui/Card'
import Icon from '../../components/ui/Icon'
import TagList from '../../components/ui/TagList'
import ProjectPreview from './ProjectPreview'
import RichText from '../../components/ui/RichText'
import PhotoGallery from '../../components/ui/PhotoGallery'

/** One project as a wide card: media on the left (video or cover, plus an optional photo strip), text on the right. */
function ProjectCard({ project }: { project: Project }) {
  const headingId = `project-${project.slug}`
  return (
    <Card as="article" className="project-card" aria-labelledby={headingId}>
      <div className="project-card__media">
        <ProjectPreview project={project} />
        {project.photos && project.photos.length > 0 && (
          <PhotoGallery photos={project.photos} label={`${project.name} ${site.ui.photosLabel}`} size="strip" />
        )}
      </div>
      <div className="project-card__body">
        <h2 className="project-card__name" id={headingId}>
          {project.name}
        </h2>
        <p className="project-card__subtitle">{project.subtitle}</p>
        <p className="project-card__description">
          <RichText text={project.description} />
        </p>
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

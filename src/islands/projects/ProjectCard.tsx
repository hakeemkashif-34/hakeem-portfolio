import type { Project } from '../../content/types'
import { projectsPage } from '../../content/projects'
import { site } from '../../content/site'
import Card from '../../components/ui/Card'
import Icon from '../../components/ui/Icon'
import TagList from '../../components/ui/TagList'
import ProjectPreview from './ProjectPreview'
import RichText from '../../components/ui/RichText'
import PhotoGallery from '../../components/ui/PhotoGallery'

/** A link button that opens in a new tab. */
function ExternalButton({ href, label, projectName }: { href: string; label: string; projectName: string }) {
  return (
    <a className="button button--outline project-card__button" href={href} target="_blank" rel="noopener">
      {label}
      <span className="visually-hidden">
        : {projectName} {site.ui.opensInNewTab}
      </span>
      <Icon name="external" />
    </a>
  )
}

/** One project as a compact card: media on top, then title, subtitle, description, tags and buttons. */
function ProjectCard({ project }: { project: Project }) {
  const headingId = `project-${project.slug}`
  return (
    <Card as="article" className="project-card" aria-labelledby={headingId}>
      <div className="project-card__media">
        <ProjectPreview project={project} />
      </div>
      <div className="project-card__body">
        <h2 className="project-card__name" id={headingId}>
          {project.name}
        </h2>
        <p className="project-card__subtitle">{project.subtitle}</p>
        <p className="project-card__description">
          <RichText text={project.description} />
        </p>
        {project.points && project.points.length > 0 && (
          <ul className="entry-card__bullets project-card__points">
            {project.points.map((point) => (
              <li key={point}>
                <RichText text={point} />
              </li>
            ))}
          </ul>
        )}
        <div className="project-card__footer">
          <TagList tags={project.tags} label={site.ui.tagsLabel} />
          <div className="project-card__buttons">
            <ExternalButton href={project.repo} label={projectsPage.explore} projectName={project.name} />
            {project.liveSite && <ExternalButton href={project.liveSite} label={projectsPage.liveSite} projectName={project.name} />}
            {project.youtube && <ExternalButton href={project.youtube} label={site.ui.watchVideo} projectName={project.name} />}
            {project.photos && project.photos.length > 0 && (
              <PhotoGallery
                photos={project.photos}
                label={`${project.name} ${site.ui.photosLabel}`}
                trigger={projectsPage.viewPhotos}
              />
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}

export default ProjectCard

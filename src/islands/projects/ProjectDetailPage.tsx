import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { projects, projectsPage } from '../../content/projects'
import type { ProjectLinks, RichText as RichTextValue } from '../../content/types'
import { site } from '../../content/site'
import { usePageTitle } from '../../navigation/usePageTitle'
import Card from '../../components/ui/Card'
import Icon from '../../components/ui/Icon'
import PlaceholderImage from '../../components/ui/PlaceholderImage'
import RichText from '../../components/ui/RichText'
import TagList from '../../components/ui/TagList'
import NotFoundPage from '../../pages/NotFoundPage'

const LINK_ORDER: (keyof ProjectLinks)[] = ['code', 'demo', 'video']

/** A titled section that hides itself when it has nothing in it. */
function Section({ title, show, children }: { title: string; show: boolean; children: ReactNode }) {
  if (!show) return null
  return (
    <section className="detail-section">
      <h2 className="section-title">{title}</h2>
      {children}
    </section>
  )
}

const Paragraphs = ({ items }: { items: string[] }) => items.map((text) => <p key={text}>{text}</p>)

const Bullets = ({ items }: { items: RichTextValue[] }) => (
  <ul className="detail-bullets">
    {items.map((text) => (
      <li key={text}>
        <RichText text={text} />
      </li>
    ))}
  </ul>
)

/** /projects/:slug: image, links, and the project's sections. Unknown slugs show the not-found page. */
function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)
  usePageTitle(project?.name ?? site.notFound.title)
  if (!project) return <NotFoundPage />

  const { overview = [], built = [], howItWorks = [], challenges = [], tools = [] } = project
  const links = LINK_ORDER.filter((key) => project.links?.[key])

  return (
    <div className="narrow-column">
      <Link to="/projects" className="back-link">
        <Icon name="back" />
        {projectsPage.back}
      </Link>
      <Card as="article" className="project-detail">
        <PlaceholderImage src={project.image} name={project.name} alt={`${project.name} preview`} shape="preview" />
        <div className="project-detail__body">
          <h1 className="page-title page-title--left">{project.name}</h1>
          <p className="project-card__subtitle">{project.subtitle}</p>
          {links.length > 0 && (
            <ul className="link-row">
              {links.map((key) => (
                <li key={key}>
                  <a className="button button--primary" href={project.links?.[key]} target="_blank" rel="noopener">
                    <Icon name={key} />
                    {projectsPage.linkLabels[key]}
                    <span className="visually-hidden"> {site.ui.opensInNewTab}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
          <Section title={projectsPage.sections.overview} show={overview.length > 0}>
            <Paragraphs items={overview} />
          </Section>
          <Section title={projectsPage.sections.built} show={built.length > 0}>
            <Bullets items={built} />
          </Section>
          <Section title={projectsPage.sections.howItWorks} show={howItWorks.length > 0}>
            <Paragraphs items={howItWorks} />
          </Section>
          <Section title={projectsPage.sections.challenges} show={challenges.length > 0}>
            <Bullets items={challenges} />
          </Section>
          <Section title={projectsPage.sections.tools} show={tools.length > 0}>
            <TagList tags={tools} label={projectsPage.sections.tools} />
          </Section>
        </div>
      </Card>
    </div>
  )
}

export default ProjectDetailPage

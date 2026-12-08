import type { Entry } from '../../content/types'
import { site } from '../../content/site'
import Card from './Card'
import PlaceholderImage from './PlaceholderImage'
import RichText from './RichText'
import TagList from './TagList'
import PhotoGallery from './PhotoGallery'
import Icon from './Icon'

/** One role: logo, title, company (linked to its website), team, dates, summary, tags, bullets, optional links and photos. */
function EntryCard({ entry, highlighted = false }: { entry: Entry; highlighted?: boolean }) {
  const headingId = `${entry.id}-title`
  const meta = [entry.team, entry.dates].filter(Boolean)
  return (
    <Card
      as="article"
      id={entry.id}
      className={`entry-card${highlighted ? ' entry-card--highlighted' : ''}`}
      aria-labelledby={headingId}
      tabIndex={-1}
    >
      <header className="entry-card__header">
        <PlaceholderImage src={entry.logo} name={entry.company} alt={`${entry.company} logo`} shape="logo" />
        <div className="entry-card__titles">
          <h2 className="entry-card__role" id={headingId}>
            {entry.role}
            {entry.incoming && <span className="badge">{site.ui.incoming}</span>}
          </h2>
          <p className="entry-card__meta">
            {entry.website ? (
              <a className="entry-card__company" href={entry.website} target="_blank" rel="noopener">
                {entry.company}
                <span className="visually-hidden"> {site.ui.opensInNewTab}</span>
              </a>
            ) : (
              <span className="entry-card__company">{entry.company}</span>
            )}
            {meta.map((item) => (
              <span key={item} className="entry-card__meta-item">
                {item}
              </span>
            ))}
          </p>
        </div>
      </header>
      {entry.summary && <p className="entry-card__summary">{entry.summary}</p>}
      <TagList tags={entry.tags} label={site.ui.tagsLabel} />
      {entry.bullets.length > 0 && (
        <ul className="entry-card__bullets">
          {entry.bullets.map((bullet) => (
            <li key={bullet}>
              <RichText text={bullet} />
            </li>
          ))}
        </ul>
      )}
      {entry.links && entry.links.length > 0 && (
        <div className="entry-card__links">
          {entry.links.map((link) => (
            <a key={link.href} className="button button--outline" href={link.href} target="_blank" rel="noopener">
              {link.label}
              <span className="visually-hidden">
                : {entry.company} {site.ui.opensInNewTab}
              </span>
              <Icon name="external" />
            </a>
          ))}
        </div>
      )}
      {entry.photos && entry.photos.length > 0 && <PhotoGallery photos={entry.photos} label={`${entry.company} ${site.ui.photosLabel}`} />}
    </Card>
  )
}

export default EntryCard

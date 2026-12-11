import type { Entry } from '../../content/types'
import { site } from '../../content/site'
import Card from './Card'
import PlaceholderImage from './PlaceholderImage'
import RichText from './RichText'
import TagList from './TagList'
import PhotoGallery from './PhotoGallery'
import Icon from './Icon'
import PlayIcon from './PlayIcon'

/** One role: logo, title, company (linked to its website), team, dates, summary, tags, bullets, and optional sections, topics, links, photos and a thumbnail on the right (a video or a link). */
function EntryCard({ entry, highlighted = false }: { entry: Entry; highlighted?: boolean }) {
  const headingId = `${entry.id}-title`
  const meta = [entry.team, entry.dates].filter(Boolean)
  const feature = entry.feature
  const body = (
    <>
      <header className="entry-card__header">
        <PlaceholderImage src={entry.logo} name={entry.company} alt={`${entry.company} logo`} shape="logo" fill={entry.logoFill} />
        <div className="entry-card__titles">
          <h2 className="entry-card__role" id={headingId}>
            {entry.role}
            {entry.incoming && <span className="badge">{site.ui.incoming}</span>}
          </h2>
          <p className="entry-card__meta">
            {entry.website ? (
              <a className="entry-card__company" href={entry.website} target="_blank" rel="noopener">
                {entry.company}
                <Icon name="external" />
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
      {entry.sections?.map((section, index) => (
        <section key={section.title} className="entry-card__section" aria-labelledby={`${entry.id}-section-${index}`}>
          <h3 className="entry-card__section-title" id={`${entry.id}-section-${index}`}>
            {section.title}
          </h3>
          {section.dates && <p className="entry-card__meta">{section.dates}</p>}
          <TagList tags={section.tags} label={site.ui.tagsLabel} />
          <ul className="entry-card__bullets">
            {section.bullets.map((bullet) => (
              <li key={bullet}>
                <RichText text={bullet} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      {entry.quotes && (
        <section className="entry-card__quotes" aria-labelledby={`${entry.id}-quotes`}>
          <h3 className="entry-card__topics-title" id={`${entry.id}-quotes`}>
            {entry.quotes.title}
          </h3>
          <div className="quote-list">
            {entry.quotes.items.map((quote) => (
              <figure key={quote} className="quote-card">
                <blockquote className="quote-card__text">{quote}</blockquote>
                <figcaption className="quote-card__label">{entry.quotes?.label}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
      {entry.topics && (
        <section className="entry-card__topics" aria-labelledby={`${entry.id}-topics`}>
          <h3 className="entry-card__topics-title" id={`${entry.id}-topics`}>
            {entry.topics.title}
          </h3>
          <ul className="tag-list tag-list--soft">
            {entry.topics.items.map(({ emoji, label }) => (
              <li key={label} className="tag tag--emoji">
                <span aria-hidden="true">{emoji}</span>
                {label}
              </li>
            ))}
          </ul>
        </section>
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
      {entry.photos && entry.photos.length > 0 && <PhotoGallery photos={entry.photos} label={`${entry.company} ${site.ui.photosLabel}`} size="medium" />}
    </>
  )
  return (
    <Card
      as="article"
      id={entry.id}
      className={`entry-card${feature ? ' entry-card--with-feature' : ''}${highlighted ? ' entry-card--highlighted' : ''}`}
      aria-labelledby={headingId}
      tabIndex={-1}
    >
      {feature ? (
        <>
          <div className="entry-card__body">{body}</div>
          <a className={`entry-card__feature entry-card__feature--${feature.kind}`} href={feature.href} target="_blank" rel="noopener">
            <img src={feature.thumbnail} alt="" loading="lazy" />
            {feature.kind === 'video' ? (
              <>
                <span className="play-button entry-card__play" aria-hidden="true">
                  <PlayIcon />
                </span>
                <span className="visually-hidden">
                  {site.ui.watchVideo}: {feature.title} {site.ui.opensInNewTab}
                </span>
              </>
            ) : (
              <span className="entry-card__feature-label">
                {feature.label ?? feature.title}
                <Icon name="external" />
                <span className="visually-hidden">
                  : {feature.title} {site.ui.opensInNewTab}
                </span>
              </span>
            )}
          </a>
        </>
      ) : (
        body
      )}
    </Card>
  )
}

export default EntryCard

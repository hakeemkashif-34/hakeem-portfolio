import type { Entry } from '../../content/types'
import { site } from '../../content/site'
import Card from './Card'
import PlaceholderImage from './PlaceholderImage'
import RichText from './RichText'
import TagList from './TagList'

/** One role: logo, title, company, dates, summary, tags and bullets. Used on Experience and Leadership. */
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
            <span className="entry-card__company">{entry.company}</span>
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
    </Card>
  )
}

export default EntryCard

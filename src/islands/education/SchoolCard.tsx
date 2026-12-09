import type { School } from '../../content/types'
import { educationPage } from '../../content/education'
import HeadingIcon from './HeadingIcon'
import { site } from '../../content/site'
import Card from '../../components/ui/Card'
import DocButton from '../../components/ui/DocButton'
import PlaceholderImage from '../../components/ui/PlaceholderImage'
import TagList from '../../components/ui/TagList'

/** One school: header, stat tiles and coursework. */
function SchoolCard({ school }: { school: School }) {
  const headingId = `${school.id}-title`
  const degree = [school.degree, school.stream].filter(Boolean).join(', ')
  return (
    <Card as="article" className="school-card" aria-labelledby={headingId}>
      <header className="school-card__header">
        <PlaceholderImage src={school.logo} name={school.name} alt={`${school.name} logo`} shape="logo" />
        <div className="school-card__titles">
          <h2 className="school-card__name" id={headingId}>
            {school.name}
          </h2>
          <p className="school-card__degree">{degree}</p>
          <p className="entry-card__meta">
            <span className="entry-card__meta-item">{school.dates}</span>
            <span className="entry-card__meta-item">{school.location}</span>
          </p>
        </div>
        {school.transcript && <DocButton doc="transcript" label={site.ui.viewTranscript} className="school-card__transcript" />}
      </header>

      {school.stats.length > 0 && (
        <dl className="stat-tiles">
          {school.stats.map((stat) => (
            <div key={stat.label} className="stat-tile">
              <dt className="stat-tile__label">{stat.label}</dt>
              <dd className="stat-tile__value">{stat.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {school.coursework.length > 0 && (
        <section className="coursework">
          <h3 className="section-title">
            <HeadingIcon icon={educationPage.courseworkIcon} />
            {educationPage.courseworkTitle}
          </h3>
          {school.coursework.map((group) => (
            <div key={group.category} className="coursework__group">
              <h4 className="coursework__category">{group.category}</h4>
              <TagList tags={group.courses} variant="soft" label={group.category} />
            </div>
          ))}
        </section>
      )}
    </Card>
  )
}

export default SchoolCard

import { certifications, educationPage, schools } from '../../content/education'
import { usePageTitle } from '../../navigation/usePageTitle'
import HeadingIcon from './HeadingIcon'
import Card from '../../components/ui/Card'
import PageHeader from '../../components/ui/PageHeader'
import SchoolCard from './SchoolCard'

/** Education: one card per school, then courses and certifications. */
function EducationPage() {
  usePageTitle(educationPage.title)
  return (
    <div className="narrow-column">
      <PageHeader title={educationPage.title} />
      <div className="entry-stack">
        {schools.map((school) => (
          <SchoolCard key={school.id} school={school} />
        ))}
        {certifications.length > 0 && (
          <Card className="certifications" aria-labelledby="certifications-title">
            <h2 className="section-title" id="certifications-title">
              <HeadingIcon icon={educationPage.certificationsIcon} />
              {educationPage.certificationsTitle}
            </h2>
            <ul className="cert-list">
              {certifications.map((cert) => (
                <li key={cert.name} className="cert">
                  <span className="cert__name">{cert.name}</span>
                  <span className="cert__issuer">{cert.issuer}</span>
                  {cert.status && <span className="badge badge--soft">{cert.status}</span>}
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>
    </div>
  )
}

export default EducationPage

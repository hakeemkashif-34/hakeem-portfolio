import { Link } from 'react-router'
import { site } from '../content/site'
import { usePageTitle } from '../navigation/usePageTitle'
import Card from '../components/ui/Card'

/** Shown for any address that isn't a page, and for unknown projects. */
function NotFoundPage() {
  usePageTitle(site.notFound.title)
  return (
    <div className="narrow-column">
      <Card className="not-found">
        <h1 className="page-title">{site.notFound.title}</h1>
        <p className="page-subtitle">{site.notFound.text}</p>
        <Link to="/" className="button button--primary">
          {site.notFound.action}
        </Link>
      </Card>
    </div>
  )
}

export default NotFoundPage

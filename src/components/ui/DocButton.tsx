import { site } from '../../content/site'
import Icon from './Icon'

type DocKey = keyof typeof site.documents

/** Opens a document link (site.documents) in a new tab. Hidden when the link is empty. */
function DocButton({ doc, label, className = '' }: { doc: DocKey; label: string; className?: string }) {
  if (!site.documents[doc]) return null
  const classes = `button button--primary ${className}`.trim()
  return (
    <a className={classes} href={site.documents[doc]} target="_blank" rel="noopener">
      <Icon name="document" />
      <span>{label}</span>
      <span className="visually-hidden"> {site.ui.opensInNewTab}</span>
    </a>
  )
}

export default DocButton

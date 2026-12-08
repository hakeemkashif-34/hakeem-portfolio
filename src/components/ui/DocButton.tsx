import { site } from '../../content/site'
import Icon from './Icon'

type DocKey = keyof typeof site.documents

/**
 * Opens a PDF from public/docs/ in a new tab.
 * If the file is not there at build time, the button is not shown.
 */
function DocButton({ doc, label, className = '' }: { doc: DocKey; label: string; className?: string }) {
  if (!__DOCS_AVAILABLE__[doc]) return null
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

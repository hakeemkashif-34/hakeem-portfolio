import { site } from '../../content/site'
import Icon from './Icon'

type DocKey = keyof typeof site.documents

/**
 * Opens a PDF from public/docs/ in a new tab.
 * Until the file is added, it shows as a disabled button with "Coming soon".
 */
function DocButton({ doc, label, className = '' }: { doc: DocKey; label: string; className?: string }) {
  const classes = `button button--primary ${className}`.trim()
  if (!__DOCS_AVAILABLE__[doc]) {
    return (
      <button type="button" className={classes} disabled title={site.ui.comingSoon}>
        <Icon name="document" />
        <span>{label}</span>
        <span className="button__note">{site.ui.comingSoon}</span>
      </button>
    )
  }
  return (
    <a className={classes} href={site.documents[doc]} target="_blank" rel="noopener">
      <Icon name="document" />
      <span>{label}</span>
      <span className="visually-hidden"> {site.ui.opensInNewTab}</span>
    </a>
  )
}

export default DocButton

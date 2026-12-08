import { contact } from '../../content/contact'
import { site } from '../../content/site'
import Card from '../../components/ui/Card'
import DocButton from '../../components/ui/DocButton'
import Icon from '../../components/ui/Icon'

/** Email, LinkedIn and GitHub links, then the resume and transcript buttons. */
function ConnectCard() {
  return (
    <Card className="connect-card" aria-labelledby="connect-title">
      <h2 className="section-title" id="connect-title">
        {contact.connectTitle}
      </h2>
      <ul className="connect-list">
        {contact.links.map((link) => {
          const external = link.kind !== 'email'
          return (
            <li key={link.kind}>
              <a
                className="connect-link"
                href={link.href}
                {...(external ? { target: '_blank', rel: 'noopener' } : {})}
              >
                <span className="connect-link__icon">
                  <Icon name={link.kind} />
                </span>
                <span className="connect-link__text">
                  <span className="connect-link__label">{link.label}</span>
                  <span className="connect-link__value">{link.value}</span>
                </span>
                {external && <span className="visually-hidden"> {site.ui.opensInNewTab}</span>}
              </a>
            </li>
          )
        })}
      </ul>
      {(__DOCS_AVAILABLE__.resume || __DOCS_AVAILABLE__.transcript) && (
        <>
          <h3 className="connect-card__docs-title">{contact.documentsTitle}</h3>
          <div className="doc-row">
            <DocButton doc="resume" label={site.ui.viewResume} />
            <DocButton doc="transcript" label={site.ui.viewTranscript} />
          </div>
        </>
      )}
    </Card>
  )
}

export default ConnectCard

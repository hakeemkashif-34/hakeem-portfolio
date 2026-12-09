import { contact } from '../../content/contact'

/** Current availability, with when it was last updated. */
function StatusBox() {
  return (
    <div className="status-box">
      <span className="status-box__label">
        <span className="status-box__dot" aria-hidden="true" />
        {contact.status.label}
      </span>
      <div>
        <p className="status-box__text">{contact.status.text}</p>
        <p className="status-box__updated">{contact.status.updated}</p>
      </div>
    </div>
  )
}

export default StatusBox

import { contact } from '../../content/contact'
import { usePageTitle } from '../../navigation/usePageTitle'
import PageHeader from '../../components/ui/PageHeader'
import StatusBox from './StatusBox'
import ConnectCard from './ConnectCard'
import MessageForm from './MessageForm'

/** Contact: title, intro, status, then direct links beside the message form. */
function ContactPage() {
  usePageTitle(contact.title)
  return (
    <div className="contact-page">
      <PageHeader title={contact.title} subtitle={contact.intro} />
      <StatusBox />
      <div className="contact-grid">
        <ConnectCard />
        <MessageForm />
      </div>
    </div>
  )
}

export default ContactPage

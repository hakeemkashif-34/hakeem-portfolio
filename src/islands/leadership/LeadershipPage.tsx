import { leadership, leadershipPage } from '../../content/leadership'
import { usePageTitle } from '../../navigation/usePageTitle'
import EntryCard from '../../components/ui/EntryCard'
import PageHeader from '../../components/ui/PageHeader'

/** Leadership: the same cards as Experience, in one column, without tabs. */
function LeadershipPage() {
  usePageTitle(leadershipPage.title)
  return (
    <div className="narrow-column">
      <PageHeader title={leadershipPage.title} />
      <div className="entry-stack">
        {leadership.map((entry) => (
          <EntryCard key={entry.id} entry={entry} />
        ))}
      </div>
    </div>
  )
}

export default LeadershipPage

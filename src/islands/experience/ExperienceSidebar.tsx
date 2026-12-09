import { site } from '../../content/site'
import { experiencePage } from '../../content/experience'
import type { ExperienceEntry } from '../../content/types'
import Tabs, { type TabItem } from '../../components/ui/Tabs'
import DocButton from '../../components/ui/DocButton'

type SidebarProps = {
  tabs: TabItem[]
  activeTab: string
  onTabChange: (id: string) => void
  entries: ExperienceEntry[]
  activeEntry: string | null
  onEntryClick: (id: string) => void
}

/** Left side of the Experience page: tabs, the roles in the active tab, and the resume button. */
function ExperienceSidebar({ tabs, activeTab, onTabChange, entries, activeEntry, onEntryClick }: SidebarProps) {
  return (
    <aside className="experience-sidebar">
      {tabs.length > 1 && (
        <Tabs items={tabs} active={activeTab} onChange={onTabChange} label={experiencePage.title} idPrefix="experience" className="tabs--full" />
      )}
      <nav aria-label={experiencePage.listLabel}>
        <ul className="entry-list">
          {entries.map((entry) => (
            <li key={entry.id}>
              <button
                type="button"
                className={`entry-list__item${entry.id === activeEntry ? ' entry-list__item--active' : ''}`}
                aria-current={entry.id === activeEntry ? 'true' : undefined}
                onClick={() => onEntryClick(entry.id)}
              >
                <span className="entry-list__company">{entry.company}</span>
                <span className="entry-list__role">{entry.role}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <DocButton doc="resume" label={site.ui.viewFullResume} className="button--block" />
    </aside>
  )
}

export default ExperienceSidebar

import { useMemo, useState } from 'react'
import { experience, experiencePage } from '../../content/experience'
import type { ExperienceCategory } from '../../content/types'
import { usePageTitle } from '../../navigation/usePageTitle'
import EntryCard from '../../components/ui/EntryCard'
import ExperienceSidebar from './ExperienceSidebar'
import { useActiveEntry } from './useActiveEntry'

const CATEGORIES = Object.keys(experiencePage.tabs) as ExperienceCategory[]

/** Experience: sidebar with tabs and roles on the left, one card per role on the right. */
function ExperiencePage() {
  usePageTitle(experiencePage.title)
  // A tab only shows if it has entries.
  const tabs = useMemo(
    () => CATEGORIES.filter((c) => experience.some((e) => e.category === c)).map((c) => ({ id: c, label: experiencePage.tabs[c] })),
    [],
  )
  const [tab, setTab] = useState<string>(tabs[0]?.id ?? 'industry')
  const entries = useMemo(() => experience.filter((e) => e.category === tab), [tab])
  const { active, setActive, jumpTo } = useActiveEntry(entries.map((e) => e.id))

  const changeTab = (id: string) => {
    setTab(id)
    setActive(experience.find((e) => e.category === id)?.id ?? null)
  }

  return (
    <>
      <h1 className="visually-hidden">{experiencePage.title}</h1>
      <div className="experience-layout">
        <ExperienceSidebar
          tabs={tabs}
          activeTab={tab}
          onTabChange={changeTab}
          entries={entries}
          activeEntry={active}
          onEntryClick={jumpTo}
        />
        <div
          className="entry-stack"
          id="experience-panel"
          role={tabs.length > 1 ? 'tabpanel' : undefined}
          aria-labelledby={tabs.length > 1 ? `experience-tab-${tab}` : undefined}
        >
          {entries.map((entry) => (
            <EntryCard key={entry.id} entry={entry} highlighted={entry.id === active} />
          ))}
        </div>
      </div>
    </>
  )
}

export default ExperiencePage

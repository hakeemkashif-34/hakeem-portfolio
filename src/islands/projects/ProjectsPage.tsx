import { useMemo, useState } from 'react'
import { projects, projectsPage } from '../../content/projects'
import { usePageTitle } from '../../navigation/usePageTitle'
import PageHeader from '../../components/ui/PageHeader'
import Tabs from '../../components/ui/Tabs'
import ProjectCard from './ProjectCard'

const ALL = 'all'

/** Projects: title, filter tabs (All plus each category in the data), and the cards, stacked top to bottom. */
function ProjectsPage() {
  usePageTitle(projectsPage.title)
  const tabs = useMemo(() => {
    const categories = [...new Set(projects.map((p) => p.category))]
    return [
      { id: ALL, label: `${projectsPage.allLabel} (${projects.length})` },
      ...categories.map((c) => ({ id: c, label: `${c} (${projects.filter((p) => p.category === c).length})` })),
    ]
  }, [])
  const [filter, setFilter] = useState(ALL)
  const shown = filter === ALL ? projects : projects.filter((p) => p.category === filter)

  return (
    <>
      <PageHeader title={projectsPage.title} subtitle={projectsPage.subtitle} />
      <Tabs items={tabs} active={filter} onChange={setFilter} label={projectsPage.filterLabel} idPrefix="projects" className="tabs--centred" />
      <div className="project-list" id="projects-panel" role="tabpanel" aria-labelledby={`projects-tab-${filter}`}>
        {shown.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </>
  )
}

export default ProjectsPage

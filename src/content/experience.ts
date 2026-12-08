import type { ExperienceCategory, ExperienceEntry } from './types'

export const experiencePage = {
  title: 'Experience',
  /** Tab names. A tab only shows if it has entries. */
  tabs: {
    industry: 'Industry',
    research: 'Research',
    teaching: 'Teaching',
  } satisfies Record<ExperienceCategory, string>,
  listLabel: 'Roles',
}

export const experience: ExperienceEntry[] = [
  {
    id: 'shopify',
    category: 'industry',
    company: 'Shopify',
    role: 'Software Engineer Intern',
    team: 'Metafields and Metaobjects',
    dates: 'August 2025 to September 2026',
    summary: 'Placeholder: one line on what the team does and what you focused on.',
    tags: ['React', 'TypeScript', 'Polaris', 'GraphQL', 'Playwright', 'Buildkite'],
    bullets: [
      'Placeholder: a feature you shipped, with **key words** in bold.',
      'Placeholder: a result you can measure, such as **time saved** or **bugs fixed**.',
      'Placeholder: how you tested or released your work.',
    ],
  },
  {
    id: 'fullscript',
    category: 'industry',
    company: 'Fullscript',
    role: 'Software Engineer Intern',
    incoming: true,
    tags: [],
    bullets: [],
  },
  {
    id: 'kma-tri-star',
    category: 'industry',
    company: 'KMA Tri-Star Academy',
    role: 'Course Instructor',
    dates: 'August 2024',
    tags: ['Java', 'AI', 'Scratch'],
    bullets: ['Taught a 2-week **Java, AI and Scratch** bootcamp to **40+ students** ages 7 to 16.'],
  },
  {
    id: 'coder-sports',
    category: 'industry',
    company: 'Coder Sports Academy',
    role: 'Co-op Game Developer',
    dates: 'September 2023 to January 2024',
    tags: ['Unity', 'C#', 'Python', 'Scratch'],
    bullets: ['Built games in **Unity** and **C#**.', 'Taught **Python** and **Scratch** lessons.'],
  },
]

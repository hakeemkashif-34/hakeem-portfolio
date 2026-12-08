import type { ExperienceCategory, ExperienceEntry } from './types'

export const experiencePage = {
  title: 'Work Experience',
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
    website: 'https://www.shopify.com',
    role: 'Software Engineer Intern',
    team: 'Metafields and Metaobjects',
    dates: 'August 2025 to September 2026',
    tags: ['React', 'TypeScript', 'Polaris', 'GraphQL', 'Playwright', 'Buildkite'],
    bullets: [
      'Rebuilt metafield and metaobject settings tables on **shared React components**, fixing long-name truncation and small-screen actions.',
      'Migrated **14 deprecated Polaris text instances** across **11 React components**, keeping accessible headings, layouts and typography.',
      'Expanded **Playwright** end-to-end coverage across **4 custom-data areas**, restored **3 skipped metaobject tests** in CI, and stabilized flaky tests with precise selectors and **GraphQL**-based setup and cleanup.',
    ],
  },
  {
    id: 'fullscript',
    category: 'industry',
    company: 'Fullscript',
    website: 'https://fullscript.com',
    role: 'Software Engineer Intern',
    incoming: true,
    dates: 'Placeholder: dates',
    tags: [],
    bullets: ['Placeholder: what you will work on.'],
  },
  {
    id: 'kma-tri-star',
    category: 'industry',
    company: 'KMA Tri-Star Academy',
    role: 'Course Instructor',
    dates: 'August 2024',
    tags: ['Java', 'AI', 'Scratch'],
    bullets: ['Designed and taught a 2-week **Java, AI and Scratch** bootcamp to **40+ students** ages 7 to 16.'],
    // Add photos like this once they are in public/media/experience/:
    // photos: [{ src: '/media/experience/kma-1.webp', alt: 'Teaching a Java lesson to students' }],
  },
  {
    id: 'coder-sports',
    category: 'industry',
    company: 'Coder Sports Academy',
    role: 'Co-op Game Developer',
    dates: 'September 2023 to January 2024',
    tags: ['Unity', 'C#', 'Python', 'Scratch'],
    bullets: ['Programmed **Unity** game projects in **C#**.', 'Created **Python** and **Scratch** coding lessons for youth learners.'],
  },
]

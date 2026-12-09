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
    id: 'fullscript',
    category: 'industry',
    company: 'Fullscript',
    website: 'https://fullscript.com',
    role: 'Software Engineer Intern',
    incoming: true,
    dates: 'January 2027 to April 2027',
    tags: ['Ruby on Rails'],
    bullets: ['Incoming full-stack developer intern working with **Ruby on Rails**.'],
    logo: '/media/experience/fullscript-logo.webp',
  },
  {
    id: 'shopify',
    category: 'industry',
    company: 'Shopify',
    website: 'https://shopify.com',
    role: 'Software Engineer Intern',
    team: 'Metafields and Metaobjects',
    dates: 'August 2025 to September 2026',
    tags: ['React', 'TypeScript', 'Polaris', 'GraphQL', 'Playwright', 'Buildkite'],
    bullets: [
      "Selected as **1 of 21 from 8,000+ applicants (top 0.3%)** for Shopify's Dev Degree, a paid work-study program with tuition fully funded.",
      'Modernized custom-data features in the Shopify Admin, used by **6M+ merchants**, rebuilding settings tables on shared **React** components and migrating **14 deprecated Polaris text instances** across **11 components**.',
      'Expanded **Playwright** end-to-end coverage across **4 custom-data areas**, and rebuilt global Admin tests required to merge in **Buildkite** CI, raising their pass rate to **89%**.',
      'Built **45+ projects** in 8 months of training with **TypeScript, React, React Native, GraphQL, Ruby on Rails and SQL**, including a **React Native** running app with live races, built by a team of 6.',
    ],
    logo: '/media/experience/shopify-logo.webp',
  },
  {
    id: 'kma-tri-star',
    category: 'industry',
    company: 'KMA Tri-Star Academy',
    website: 'https://kanatamuslims.ca/education/tri-star-academy/',
    role: 'Course Instructor',
    dates: 'August 2024',
    tags: ['Java', 'AI', 'Scratch'],
    bullets: [
      'Designed and taught a 2-week **Java, AI and Scratch** bootcamp to **40+ students**, ages 7 to 16.',
      'Created all course content, including slideshows, code examples, coding problems and a test.',
    ],
    logo: '/media/experience/kma-logo.webp',
    photos: [
      { src: '/media/experience/kma-1.webp', alt: 'Hakeem teaching a coding lesson in front of a whiteboard and screen' },
      { src: '/media/experience/kma-2.webp', alt: 'Hakeem helping students at their laptops while one raises a hand' },
      { src: '/media/experience/kma-3.webp', alt: 'Hakeem presenting a lesson on data types to a class' },
    ],
  },
  {
    id: 'coder-sports',
    category: 'industry',
    company: 'Coder Sports Academy',
    website: 'https://codersports.com/',
    role: 'Co-op Game Developer',
    dates: 'September 2023 to January 2024',
    tags: ['Unity', 'C#', 'Python', 'Scratch'],
    bullets: ['Programmed **Unity** game projects in **C#**.', 'Created **Python** and **Scratch** coding lessons for youth learners.'],
    logo: '/media/experience/coder-logo.webp',
    photos: [
      { src: '/media/experience/coder-1.webp', alt: 'Hakeem working on a game in Unity at a desk with 2 screens and a laptop' },
      { src: '/media/experience/coder-2.webp', alt: 'Hakeem pointing at code on a monitor while helping a student' },
      { src: '/media/experience/coder-3.webp', alt: 'Hakeem building a Scratch game at a desk with 2 screens' },
    ],
  },
]

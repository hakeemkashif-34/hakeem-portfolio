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
    bullets: ['Full-stack role working with **Ruby on Rails**.'],
    logo: '/media/experience/fullscript-logo.webp',
  },
  {
    id: 'shopify',
    category: 'industry',
    company: 'Shopify',
    website: 'https://shopify.com',
    role: 'Software Engineer Intern',
    dates: 'August 2025 to September 2026',
    tags: [],
    bullets: [],
    sections: [
      {
        title: 'Production: Metafields and Metaobjects team',
        dates: 'May 2026 to September 2026',
        tags: ['React', 'TypeScript', 'GraphQL', 'Polaris', 'Playwright'],
        bullets: [
          'Modernized merchant-facing custom-data features in Shopify Admin on a platform serving **6M+ merchants**, rebuilding metafield and metaobject interfaces in **React, TypeScript, and Polaris** for better usability, responsiveness, and accessibility.',
          'Raised the pass rate of global Admin end-to-end tests required to merge in **Buildkite** CI from **32% to 89%**, stabilizing flaky tests with more reliable UI selectors, redirect handling, and **GraphQL**-based test setup and cleanup.',
          'Added **5** **Playwright** tests covering **5** core workflows across **4** custom-data areas (metafield definitions, blog posts, customers, metaobjects), and restored **4** skipped tests that run in CI merge gates and production monitoring.',
          'Designed a **3-phase** cleanup system that runs before, during, and after synthetic tests, removing **250+** stale records every **48 hours**.',
          'Migrated **14** deprecated **Polaris** text components across **11** React files, separating typography from layout and keeping headings accessible.',
          'Refactored **2** Admin settings tables onto shared **React** components, removing **1,200+** lines of duplicate code and fixing text truncation.',
        ],
      },
      {
        title: 'Dev Degree training',
        dates: 'August 2025 to April 2026',
        tags: ['TypeScript', 'React', 'React Native', 'GraphQL', 'Ruby on Rails', 'SQL'],
        bullets: [
          "Selected as **1 of 21 from 8,000+ applicants (top 0.3%)** for Shopify's Dev Degree, a paid work-study program with tuition fully funded.",
          'Built **45+ projects** in 8 months covering object-oriented design, **React** state, **GraphQL** APIs, **React Native** apps, and **Rails** databases.',
          'Co-built a live running race app with a **6-person team** in **3 weeks**, building its login with **bcrypt** password hashing.',
        ],
      },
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
    tags: ['Java', 'AI'],
    bullets: [
      'Taught a 2-week **Java and AI** bootcamp for **40+ students**, ages 7 to 16, covering loops, conditionals, and input validation.',
      'Created all course content, including slideshows, code examples, coding problems, and tests.',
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
    tags: ['Unity', 'C#', 'Python'],
    bullets: ['Developed **Unity** games in **C#** and designed structured **Python** and **Scratch** courses for young coders.'],
    logo: '/media/experience/coder-logo.webp',
    photos: [
      { src: '/media/experience/coder-1.webp', alt: 'Hakeem working on a game in Unity at a desk with 2 screens and a laptop' },
      { src: '/media/experience/coder-2.webp', alt: 'Hakeem pointing at code on a monitor while helping a student' },
      { src: '/media/experience/coder-3.webp', alt: 'Hakeem building a Scratch game at a desk with 2 screens' },
    ],
  },
]

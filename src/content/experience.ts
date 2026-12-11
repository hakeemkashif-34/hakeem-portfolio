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
        tags: ['React', 'TypeScript', 'Polaris', 'GraphQL', 'Playwright', 'Buildkite'],
        bullets: [
          "Modernized Shopify Admin's metafield and metaobject interfaces on a platform serving **6M+ merchants**, using **React, TypeScript, and Polaris** to improve usability, responsiveness, and accessibility.",
          'Raised the pass rate of Admin tests required before every merge to **89%** by rewriting them with more reliable UI selectors.',
          'Restored **4** skipped **Playwright** tests and added coverage for **5** workflows across **4** custom-data areas, using **GraphQL** test data.',
          'Replaced **14** deprecated **Polaris** text components across **11** React files by separating text styling from page layout.',
          'Refactored **2** Admin settings tables using shared **React** components, reducing duplicate code and fixing text overflow.',
        ],
      },
      {
        title: 'Dev Degree training',
        dates: 'August 2025 to April 2026',
        tags: ['TypeScript', 'React', 'React Native', 'Ruby on Rails', 'SQL'],
        bullets: [
          "Selected as **1 of 21 from 8,000+ applicants (top 0.3%)** for Shopify's Dev Degree, a paid work-study program with tuition fully funded.",
          'Built **45+ projects** in 8 months, covering object-oriented design, **React** state management, and **Rails** database models.',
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
    tags: ['Java', 'AI', 'Scratch'],
    bullets: [
      'Ran a 2-week **Java, AI, and Scratch** bootcamp for **40+ students**, ages 7 to 16, using an **8-day** curriculum I designed.',
      'Taught **Java** to beginners, including loops, nested conditionals, and input validation, using self-made lessons and tests.',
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
    bullets: ['Developed **Unity** games in **C#** and designed **Python** and **Scratch** coding lessons for young learners.'],
    logo: '/media/experience/coder-logo.webp',
    photos: [
      { src: '/media/experience/coder-1.webp', alt: 'Hakeem working on a game in Unity at a desk with 2 screens and a laptop' },
      { src: '/media/experience/coder-2.webp', alt: 'Hakeem pointing at code on a monitor while helping a student' },
      { src: '/media/experience/coder-3.webp', alt: 'Hakeem building a Scratch game at a desk with 2 screens' },
    ],
  },
]

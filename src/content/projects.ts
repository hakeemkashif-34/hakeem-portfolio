import type { Project } from './types'

export const projectsPage = {
  title: 'Projects',
  subtitle: 'Things I have built, from full-stack apps to AI tools.',
  allLabel: 'All Projects',
  filterLabel: 'Filter projects',
  explore: 'Explore Project',
  playVideo: 'Play video',
  previewLabel: 'preview',
}

export const projects: Project[] = [
  {
    slug: 'prayerfit',
    name: 'PrayerFit',
    subtitle: 'Full-Stack Web App',
    category: 'Full-Stack',
    description:
      'Full-stack web app serving **70+ users** that syncs their **5** daily prayers to Google Calendar and reschedules each one into the earliest free gap around classes and meetings. Built on a **22-endpoint** FastAPI and PostgreSQL backend with a solar-position prayer engine written from scratch, OAuth 2.0 with PKCE, **970+** automated tests, and **5** Docker services on Azure.',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Docker', 'Azure'],
    repo: 'https://github.com/hakeemkashif-34/PrayerFit',
    video: '/media/projects/prayerfit.mp4',
    image: '/media/projects/prayerfit.webp',
  },
  {
    slug: 'spotr',
    name: 'spotr',
    subtitle: 'Best Marketing Hack, cuHacking 7',
    category: 'AI',
    description:
      "AI gym spotter built in **2 days** by a team of **4** at cuHacking 7, winning Best Marketing Hack. A Raspberry Pi camera running QNX tracks bar speed, flags failing reps using rolling z-scores against each lifter's median baseline, and turns Gemini severity reports into spoken ElevenLabs alerts that escalate to staff after **6 seconds**.",
    tags: ['Raspberry Pi', 'QNX', 'Python', 'Gemini API', 'ElevenLabs API', 'JavaScript'],
    repo: 'https://github.com/hakeemkashif-34/cuhacking-spotter',
    image: '/media/projects/spotr-cover.webp',
    photos: [
      { src: '/media/projects/spotr-1.webp', alt: 'The spotr team testing the camera feed on a monitor beside laptops and the Raspberry Pi' },
      { src: '/media/projects/spotr-2.webp', alt: 'The spotr team standing together on stage at cuHacking 7' },
      { src: '/media/projects/spotr-3.webp', alt: 'The spotr team smiling at a desk with their laptops' },
      { src: '/media/projects/spotr-4.webp', alt: 'The spotr team coding side by side on laptops during the hackathon' },
    ],
  },
  {
    slug: 'grading-api',
    name: 'Grading API',
    subtitle: 'AI Test Grading Web API',
    category: 'AI',
    description:
      'Java servlet web API that automates grade entry from a photo of a marked test with **92% accuracy**. It sends Base64-encoded images to GPT-4o vision, returns **4** structured fields (name, grade, course code and topic), and converts **12** Ontario level grades to percentages. Hardened with input validation, a **10 MB** upload limit and XSS-safe output.',
    tags: ['Java', 'Servlets', 'JSP', 'Maven', 'OpenAI API'],
    repo: 'https://github.com/hakeemkashif-34/grading-api',
    youtube: 'https://www.youtube.com/watch?v=dd3trAH_h2Q',
    image: '/media/projects/grading-api.webp',
  },
]

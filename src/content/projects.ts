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
    description: "Syncs your 5 daily prayers to Google Calendar using your masjid's real times, and moves them around your classes and meetings. Live at prayerfit.me with **70+ users**.",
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
    description: 'An AI gym spotter built by a team of 4. A Raspberry Pi camera tracks the bar, flags failing reps, and sends spoken alerts to gym staff.',
    tags: ['Raspberry Pi', 'QNX', 'Python', 'Gemini API', 'ElevenLabs API', 'JavaScript'],
    repo: 'https://github.com/hakeemkashif-34/cuhacking-spotter',
    image: '/media/projects/spotr-cover.webp',
    photos: [{ src: '/media/projects/spotr-1.webp', alt: 'The spotr team testing the camera feed on a monitor beside laptops and the Raspberry Pi' }],
  },
  {
    slug: 'grading-api',
    name: 'Grading API',
    subtitle: 'Java Web API',
    category: 'AI',
    description: "Reads photos of marked tests with GPT-4o vision and returns the student's name, grade, course code and topic. My Grade 11 final project (**98%**).",
    tags: ['Java', 'Servlets', 'JSP', 'Maven', 'OpenAI API'],
    repo: 'https://github.com/hakeemkashif-34/grading-api',
    youtube: 'dd3trAH_h2Q',
    image: '/media/projects/grading-api.webp',
  },
]

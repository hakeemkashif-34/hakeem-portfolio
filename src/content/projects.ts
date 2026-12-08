import type { Project } from './types'

export const projectsPage = {
  title: 'Projects',
  subtitle: 'Things I have built, from full-stack apps to AI tools.',
  allLabel: 'All Projects',
  filterLabel: 'Filter projects',
  explore: 'Explore Project',
  playWithSound: 'Play with sound',
  previewLabel: 'preview',
}

export const projects: Project[] = [
  {
    slug: 'prayerfit',
    name: 'PrayerFit',
    subtitle: 'Full-Stack Web App',
    category: 'Full-Stack',
    description: "A full-stack web app that keeps users' prayer times in Google Calendar, planned around their schedule.",
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Docker', 'Azure'],
    repo: 'https://github.com/hakeemkashif-34/PrayerFit',
    // Once uploaded and compressed (npm run media):
    // video: '/media/projects/prayerfit.mp4',
    // image: '/media/projects/prayerfit.webp',
  },
  {
    slug: 'spotr',
    name: 'spotr',
    subtitle: 'Best Marketing Hack, cuHacking 7',
    category: 'AI',
    description: 'An AI gym safety system.',
    tags: ['Raspberry Pi', 'QNX', 'Python', 'Gemini API', 'ElevenLabs API', 'JavaScript'],
    repo: 'https://github.com/hakeemkashif-34/cuhacking-spotter',
  },
  {
    slug: 'grading-api',
    name: 'Grading API',
    subtitle: 'Java Web API',
    category: 'AI',
    description: 'A Java web API that reads photos of marked tests with GPT-4o vision.',
    tags: ['Java', 'Servlets', 'JSP', 'Maven', 'OpenAI API'],
    repo: 'https://github.com/hakeemkashif-34/grading-api',
  },
]

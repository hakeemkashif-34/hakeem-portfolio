import type { Project } from './types'

export const projectsPage = {
  title: 'Projects',
  subtitle: 'Things I have built, from full-stack apps to AI tools.',
  allLabel: 'All Projects',
  filterLabel: 'Filter projects',
  explore: 'Explore Project',
  back: 'All projects',
  linkLabels: { code: 'Code', demo: 'Demo', video: 'Video' },
  sections: {
    overview: 'Overview',
    built: 'What I Built',
    howItWorks: 'How It Works',
    challenges: 'Challenges',
    tools: 'Tools',
  },
}

export const projects: Project[] = [
  {
    slug: 'prayerfit',
    name: 'PrayerFit',
    subtitle: 'Full-Stack Web App',
    category: 'Full-Stack',
    description: "A full-stack web app that keeps users' prayer times in Google Calendar, planned around their schedule.",
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Docker', 'Azure'],
    overview: ["A full-stack web app that keeps users' prayer times in Google Calendar, planned around their schedule."],
    tools: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Docker', 'Azure'],
  },
  {
    slug: 'spotr',
    name: 'spotr',
    subtitle: 'Best Marketing Hack, cuHacking 7',
    category: 'AI',
    description: 'An AI gym safety system.',
    tags: ['Raspberry Pi', 'QNX', 'Python', 'Gemini API', 'ElevenLabs API', 'JavaScript'],
    overview: ['An AI gym safety system. Won Best Marketing Hack at cuHacking 7.'],
    tools: ['Raspberry Pi', 'QNX', 'Python', 'Gemini API', 'ElevenLabs API', 'JavaScript'],
  },
  {
    slug: 'grading-api',
    name: 'Grading API',
    subtitle: 'Java Web API',
    category: 'AI',
    description: 'A Java web API that reads photos of marked tests with GPT-4o vision.',
    tags: ['Java', 'Servlets', 'JSP', 'Maven', 'OpenAI API'],
    overview: ['A Java web API that reads photos of marked tests with GPT-4o vision.'],
    tools: ['Java', 'Servlets', 'JSP', 'Maven', 'OpenAI API'],
  },
]

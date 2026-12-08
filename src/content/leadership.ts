import type { Entry } from './types'

export const leadershipPage = {
  title: 'Leadership',
}

export const leadership: Entry[] = [
  {
    id: 'a-clear-path',
    company: 'A Clear Path',
    role: 'Founder',
    dates: 'July 2026 to present',
    tags: [],
    bullets: [
      'Founded a one-on-one mentorship program for boys ages 10 to 20.',
      'Mentoring 5 boys across 100+ sessions.',
      'Covers leadership, public speaking, discipline, goal-setting, healthy living and academic support.',
    ],
    links: [{ label: 'Testimonials', href: 'https://a-clear-path.hakeemkashif34.workers.dev/testimonials/' }],
    photos: [{ src: '/media/leadership/a-clear-path-1.webp', alt: 'A Clear Path poster: a mentor and a boy looking at a map on a path toward a mosque' }],
  },
  {
    id: 'hakeem-productions',
    company: 'Hakeem Productions',
    role: 'Content Creator',
    dates: 'August 2024 to present',
    tags: [],
    bullets: ['Motivational YouTube videos on self-improvement, discipline and student life, with 43,000+ views.'],
    links: [{ label: 'Featured video', href: 'https://www.youtube.com/watch?v=wWQGASe8gv8' }],
  },
]

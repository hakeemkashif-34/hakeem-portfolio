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
    bullets: ['Founded a 1-on-1 youth mentorship program, mentoring **5 boys** across **100+ sessions**, with excellent parent testimonials.'],
    topics: {
      title: 'What we cover',
      items: ['Leadership', 'Initiative', 'Public speaking', 'Discipline', 'Confidence', 'Goal-setting', 'Healthy living', 'Academic support'],
    },
    links: [{ label: 'Testimonials', href: 'https://a-clear-path.hakeemkashif34.workers.dev/testimonials/' }],
    photos: [{ src: '/media/leadership/a-clear-path-1.webp', alt: 'A Clear Path poster: a mentor and a boy looking at a map on a path toward a mosque' }],
  },
  {
    id: 'hakeem-productions',
    company: 'Hakeem Productions',
    role: 'Content Creator',
    dates: 'August 2024 to present',
    tags: [],
    bullets: [
      'Creating motivational videos on self-improvement, discipline and health.',
      'Reached **43,000+ views** and **300+ positive comments**.',
    ],
    video: {
      href: 'https://www.youtube.com/watch?v=wWQGASe8gv8',
      thumbnail: '/media/leadership/hakeem-productions-video.webp',
      title: 'The Summer Grind',
    },
  },
]

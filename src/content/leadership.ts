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
      'Founded a 1-on-1 youth mentorship program, mentoring **5 boys** across **100+ sessions**, with excellent parent testimonials.',
      "Tailor each mentee's plan to their own goals and needs.",
    ],
    logo: '/media/leadership/a-clear-path-founder.webp',
    logoFill: true,
    topics: {
      title: 'What we cover',
      items: [
        { emoji: '🧭', label: 'Leadership' },
        { emoji: '🚀', label: 'Initiative' },
        { emoji: '🎤', label: 'Public speaking' },
        { emoji: '⏰', label: 'Discipline' },
        { emoji: '💪', label: 'Confidence' },
        { emoji: '🎯', label: 'Goal-setting' },
        { emoji: '🥗', label: 'Healthy living' },
        { emoji: '📚', label: 'Academic support' },
      ],
    },
    feature: {
      kind: 'link',
      href: 'https://a-clear-path.hakeemkashif34.workers.dev/testimonials/',
      thumbnail: '/media/leadership/a-clear-path-testimonials.webp',
      title: 'A Clear Path testimonials',
      label: 'View testimonials',
    },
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
    logo: '/media/leadership/youtube-logo.webp',
    quotes: {
      title: 'What viewers say',
      label: 'Viewer comment',
      items: [
        "I don't think you know how much this lowkey helped me change my routine. Like because of you, I wake up early and get my stuff done, because I followed basically all the things you did (writing notes, etc).",
        'My son loved this video of yours. Such a great inspiration to all youth.',
      ],
    },
    feature: {
      kind: 'video',
      href: 'https://www.youtube.com/watch?v=wWQGASe8gv8',
      thumbnail: '/media/leadership/hakeem-productions-video.webp',
      title: 'The Summer Grind',
    },
  },
]

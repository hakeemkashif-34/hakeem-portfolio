import type { Project } from './types'

export const projectsPage = {
  title: 'Projects',
  subtitle: 'Things I have built, from full-stack apps to AI tools.',
  explore: 'Explore Project',
  liveSite: 'Live site',
  viewPhotos: 'View photos',
  playVideo: 'Play video',
  previewLabel: 'preview',
}

export const projects: Project[] = [
  {
    slug: 'badminton-score-tracker',
    name: 'Badminton Score Tracker',
    subtitle: 'Computer Vision and Microservices',
    description: 'Tracks a singles badminton game through an iPhone camera, calls each landing IN or OUT, and speaks the score.',
    points: [
      'Agreed with the umpire on **92% of 200 calls**, placing landings within **2.3 cm** on average.',
      'Raised shuttle detection recall from **0.90 to 0.99**, with the model pre-labelling **683 of 816** training photos (83%).',
      'Built **5** **Python** and **Go** services that send each call to phones in about **1 second**.',
      'Scored **20+ matches** with **0** regressions across **2** major rebuilds.',
    ],
    tags: ['Python', 'Go', 'PyTorch', 'YOLO', 'OpenCV', 'Redis', 'gRPC', 'AWS', 'Kubernetes'],
    repo: 'https://github.com/hakeemkashif-34/badminton-score-tracker',
    // No photo yet: the card shows a drawn court. Add one with: image: '/media/projects/badminton.webp',
  },
  {
    slug: 'prayerfit',
    name: 'PrayerFit',
    subtitle: 'Full-Stack Web App',
    description: "Puts a user's **5 daily prayers** into Google Calendar, using their mosque's real prayer times.",
    points: [
      "Wrote a scheduling algorithm that fits each prayer around the user's events, scheduling **21,000+ prayers** for **70+ users**.",
      'Pulled times from **10 mosques**, with a calculated fallback within **2 minutes** of published times.',
      'Syncs calendar changes within **5 minutes**, with no duplicate events.',
      'Backed by **1,100+** backend and **330+** end-to-end tests.',
    ],
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Docker', 'Azure', 'OAuth 2.0'],
    repo: 'https://github.com/hakeemkashif-34/PrayerFit',
    video: '/media/projects/prayerfit.mp4',
    image: '/media/projects/prayerfit.webp',
    liveSite: 'https://prayerfit.me',
  },
  {
    slug: 'spotr',
    name: 'spotr',
    subtitle: 'Best Marketing Hack, cuHacking 7',
    description: 'AI gym spotter built by a team of **4** in **2 days**.',
    points: [
      "Detected failing reps in real time using rolling z-scores against each lifter's baseline.",
      'Escalated stalled lifts to staff after **6 seconds** with spoken AI severity alerts.',
    ],
    tags: ['Python', 'Raspberry Pi', 'QNX', 'Gemini API', 'ElevenLabs API'],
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
    description: 'Java web API that automates grade entry from photos of marked tests.',
    points: [
      'Reads marked tests with **GPT-4o** vision at an **85% success rate**.',
      'Returns **4** structured fields and converts **12** Ontario level grades to percentages.',
      'Validates uploads with a **10 MB** limit and XSS-safe output.',
    ],
    tags: ['Java', 'Servlets', 'Maven', 'Tomcat', 'OpenAI API'],
    repo: 'https://github.com/hakeemkashif-34/grading-api',
    youtube: 'https://www.youtube.com/watch?v=dd3trAH_h2Q',
    image: '/media/projects/grading-api.webp',
  },
]

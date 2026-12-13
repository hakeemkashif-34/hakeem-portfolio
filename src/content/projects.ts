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
    subtitle: 'AI Computer Vision App',
    description: 'AI score tracker that watches a singles badminton game through an iPhone, calls each rally IN or OUT and speaks the score.',
    points: [
      'Fine-tuned a YOLO model to find the shuttle, tested on **1,000+** photos, and called all **10 of 10** landing spots correctly in a live game.',
      'Mapped each landing to the correct half and IN or OUT using a homography from **4** clicked court corners.',
      'Built a rules engine test-first with **387** tests that tracks the score and serving side and announces each call out loud.',
    ],
    tags: ['Python', 'PyTorch', 'YOLO', 'OpenCV', 'Go', 'Redis', 'AWS', 'pytest'],
    repo: 'https://github.com/hakeemkashif-34/badminton-score-tracker',
    // No photo yet: the card shows a drawn court. Add one with: image: '/media/projects/badminton.webp',
  },
  {
    slug: 'prayerfit',
    name: 'PrayerFit',
    subtitle: 'Full-Stack Web App',
    description:
      "Full-stack web app that syncs **70+ users'** daily prayers to Google Calendar around their classes and meetings.",
    points: [
      'Cut calendar updates for a typical settings change by **97% (70 to 2)** by sending only changed events.',
      'Prevented duplicate events and race conditions using fixed IDs and **PostgreSQL** advisory locks.',
      'Built a prayer time engine from scratch using solar position calculations, on a **22-endpoint FastAPI** backend.',
    ],
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Docker', 'Azure', 'Google Calendar API', 'OAuth 2.0', 'pytest', 'Playwright', 'GitHub Actions'],
    repo: 'https://github.com/hakeemkashif-34/PrayerFit',
    video: '/media/projects/prayerfit.mp4',
    image: '/media/projects/prayerfit.webp',
    liveSite: 'https://prayerfit.me',
  },
  {
    slug: 'spotr',
    name: 'spotr',
    subtitle: 'Best Marketing Hack, cuHacking 7',
    description:
      'AI gym spotter built by a team of **4** in **2 days**, winning **Best Marketing Hack** at cuHacking 7.',
    points: [
      "Detected failing reps in real time on a **Raspberry Pi** camera using rolling z-scores against each lifter's baseline.",
      'Built a **4-state** alert system that escalates a stalled lift to staff after **6 seconds**.',
      'Turned **Gemini** severity reports into spoken alerts with **ElevenLabs**.',
    ],
    tags: ['Raspberry Pi', 'QNX', 'Python', 'Gemini API', 'ElevenLabs API', 'JavaScript', 'HTML', 'CSS'],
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
    description:
      'Java web API that automates grade entry from a photo of a marked test.',
    points: [
      'Reads marked tests with **GPT-4o** vision, with an **85% success rate**.',
      'Returns **4** structured fields (name, grade, course code and topic) and converts **12** Ontario level grades to percentages.',
      'Secured with input validation, a **10 MB** upload limit and XSS-safe output.',
    ],
    tags: ['Java', 'Servlets', 'JSP', 'Maven', 'OpenAI API', 'Tomcat', 'Tailwind CSS', 'Postman'],
    repo: 'https://github.com/hakeemkashif-34/grading-api',
    youtube: 'https://www.youtube.com/watch?v=dd3trAH_h2Q',
    image: '/media/projects/grading-api.webp',
  },
]

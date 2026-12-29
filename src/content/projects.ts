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
    description: 'Score tracker that watches a singles badminton game through an iPhone camera, calls each landing IN or OUT, and keeps and speaks the score.',
    points: [
      'Agreed with the umpire on **92% of 200 calls**, including close calls near the lines, placing each landing within **2.3 cm** of its true spot on average.',
      "Raised a **YOLO** model's recall from **0.90 to 0.99** by fixing labels and adding data, and had it pre-label **683 of 816** training photos (83%).",
      'Split the app into **5** **Python** and **Go** services linked by **Redis** streams and **gRPC**, pushing each call to phones over **WebSockets** in about **1 second**.',
      'Scored **20+ matches** with **0** regressions across **2** major rebuilds, with GPU training on **AWS** set up through **Terraform**.',
    ],
    tags: ['Python', 'Go', 'PyTorch', 'YOLO', 'OpenCV', 'Redis', 'gRPC', 'AWS', 'Kubernetes'],
    repo: 'https://github.com/hakeemkashif-34/badminton-score-tracker',
    // No photo yet: the card shows a drawn court. Add one with: image: '/media/projects/badminton.webp',
  },
  {
    slug: 'prayerfit',
    name: 'PrayerFit',
    subtitle: 'Full-Stack Web App',
    description:
      "Free web app that puts a person's **5 daily prayers** into Google Calendar, using their mosque's real prayer times, and moves each prayer around their classes and meetings.",
    points: [
      "Wrote a scheduling algorithm that fits each prayer into a free gap in the user's Google Calendar, scheduling **21,000+ prayers** for **70+ users** in Ottawa.",
      'Pulled prayer times from **10 mosques**, falling back to calculated times within **2 minutes** of published times when a source fails.',
      'Built a background worker that syncs calendar changes within **5 minutes**, using a stable ID per job so retries never duplicate events.',
      'Tested with **1,100+ pytest** and **330+ Playwright** tests in **GitHub Actions**, and deployed **5** **Docker** services on **Azure**.',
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
    description:
      'AI gym spotter built by a team of **4** in **2 days**, winning **Best Marketing Hack** at cuHacking 7.',
    points: [
      "Detected failing reps in real time on a **Raspberry Pi** camera using rolling z-scores against each lifter's baseline.",
      'Built a **4-state** alert system that escalates a stalled lift to staff after **6 seconds**.',
      'Turned **Gemini** severity reports into spoken alerts with **ElevenLabs**.',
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
    description:
      'Java web API that automates grade entry from a photo of a marked test.',
    points: [
      'Reads marked tests with **GPT-4o** vision, with an **85% success rate**.',
      'Returns **4** structured fields (name, grade, course code and topic) and converts **12** Ontario level grades to percentages.',
      'Secured with input validation, a **10 MB** upload limit and XSS-safe output.',
    ],
    tags: ['Java', 'Servlets', 'Maven', 'Tomcat', 'OpenAI API'],
    repo: 'https://github.com/hakeemkashif-34/grading-api',
    youtube: 'https://www.youtube.com/watch?v=dd3trAH_h2Q',
    image: '/media/projects/grading-api.webp',
  },
]

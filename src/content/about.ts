import type { Photo } from './types'

/** A link inside the intro paragraph. `tone` picks its colour; `logo` shows a small logo before the name. */
export type AboutLink = {
  text: string
  href: string
  tone: 'fullscript' | 'shopify' | 'kma' | 'clear-path' | 'youtube' | 'woba' | 'home'
  logo?: string
  /** A page on this site: opens in the same tab. */
  internal?: boolean
}

export const about = {
  title: 'About Me',
  /** Terminal card headings. */
  prompt: 'hakeem',
  aboutCommand: 'cat abouthakeem',
  aboutFolder: 'abouthakeem (main)',
  /** The intro: 4 paragraphs, each plain text and links, in order. */
  intro: [
    [
      "Hi, I'm Hakeem! I love building software that solves real problems for real people. Incoming Software Engineer Intern at ",
      { text: 'Fullscript', href: 'https://fullscript.com', tone: 'fullscript', logo: '/media/experience/fullscript-logo.webp' },
      ' and previously Software Engineer Intern at ',
      { text: 'Shopify', href: 'https://shopify.com', tone: 'shopify', logo: '/media/experience/shopify-logo.webp' },
      ' through Dev Degree.',
    ],
    [
      "I'm also passionate about teaching, whether that's running a Java bootcamp at my local community centre with ",
      { text: 'KMA Tri-Star Academy', href: 'https://kanatamuslims.ca/education/tri-star-academy/', tone: 'kma', logo: '/media/experience/kma-logo.webp' },
      ', mentoring boys one-on-one through ',
      { text: 'A Clear Path', href: 'https://a-clear-path.hakeemkashif34.workers.dev/', tone: 'clear-path', logo: '/media/leadership/a-clear-path-founder.webp' },
      ', or helping others become better versions of themselves on my YouTube channel, ',
      { text: 'Hakeem Productions', href: 'https://www.youtube.com/@HakeemProductions', tone: 'youtube', logo: '/media/leadership/youtube-logo.webp' },
      '.',
    ],
    [
      'Outside of coding, I love staying active, from competitive AAA basketball with the ',
      { text: 'West Ottawa Basketball Association', href: 'https://westottawabasketball.com/wobasketball/', tone: 'woba', logo: '/media/about/woba-logo.webp' },
      ' to badminton, testing my thinking with escape rooms and riddles, and a good plate of pasta.',
    ],
    ['Feel free to reach out, and thanks for visiting ', { text: "Hakeem's World", href: '/', tone: 'home', internal: true }, '!'],
  ] as (string | AboutLink)[][],
  photoAlt: 'Hakeem Kashif smiling in a graduation cap and gown',
  /** Path to a photo in public/media/about/. Without one, a placeholder with initials shows. */
  photo: '/media/about/profile.webp' as string | undefined,
  /** Photos under the main one, as a 2-column collage (`wide` spans both columns). Each opens larger on click. */
  photos: [
    { src: '/media/about/basketball.webp', alt: 'A competitive basketball game in a school gym, with a player shooting' },
    { src: '/media/about/pasta.webp', alt: 'A plate of penne pasta in a tomato cream sauce' },
    { src: '/media/about/kma-teaching-1.webp', alt: 'Hakeem teaching a lesson on data types to students at KMA Tri-Star Academy', wide: true },
    { src: '/media/about/kma-teaching-2.webp', alt: 'Hakeem pointing at the whiteboard during a coding class at KMA Tri-Star Academy', wide: true },
  ] as Photo[],
  photosLabel: 'Photos of basketball, pasta and teaching',
  /** The skills and tools card: its commands ([folder, command]) and the lists it prints. */
  skills: {
    label: 'Skills and tools',
    commands: [
      ['hakeem', 'cd skills/tools'],
      ['skills/tools (main)', 'ls'],
    ] as [string, string][],
    groups: [
      { group: 'Languages', items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C', 'Ruby', 'SQL', 'Bash'] },
      { group: 'Tools', items: ['React / Node', 'Linux', 'Docker', 'Git', 'PostgreSQL'] },
    ],
  },
  /** The hobbies card: its commands and the list it prints, each with an emoji. */
  hobbies: {
    label: 'Hobbies and interests',
    commands: [
      ['hakeem', 'cd hobbies/interests'],
      ['hobbies/interests (main)', 'ls'],
    ] as [string, string][],
    items: [
      { emoji: '🏀', label: 'basketball' },
      { emoji: '🏸', label: 'badminton' },
      { emoji: '🔐', label: 'escape rooms' },
      { emoji: '🧩', label: 'riddles' },
      { emoji: '🍝', label: 'pasta' },
    ],
  },
}

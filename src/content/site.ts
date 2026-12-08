import type { Accent } from '../styles/theme'

/** Site-wide text: name, nav, documents and shared button labels. */
export const site = {
  name: 'Hakeem Kashif',
  initials: 'HK',
  /** The top-left name, written as an HTML tag: <HakeemKashif /> */
  nameTag: 'HakeemKashif',
  /** Shown after each page title in the browser tab. */
  titleSuffix: 'Hakeem Kashif',
  homeTitle: 'Hakeem Kashif | Portfolio',

  nav: [
    { label: 'Home', path: '/', accent: 'home' },
    { label: 'Work Experience', path: '/experience', accent: 'work' },
    { label: 'Projects', path: '/projects', accent: 'projects' },
    { label: 'About Me', path: '/about', accent: 'about' },
    { label: 'Leadership', path: '/leadership', accent: 'leadership' },
    { label: 'Education', path: '/education', accent: 'education' },
  ] satisfies { label: string; path: string; accent: Accent }[],

  /** The Contact page has its own button on the right of the top bar, not a spot in the nav. */
  contact: { label: 'Contact', path: '/contact' },

  /** PDFs live in public/docs/. A button is hidden until its file is there. */
  documents: {
    resume: '/docs/resume.pdf',
    transcript: '/docs/transcript.pdf',
  },

  ui: {
    skipToContent: 'Skip to content',
    menu: 'Menu',
    closeMenu: 'Close menu',
    mainNav: 'Main',
    viewResume: 'View Resume',
    viewFullResume: 'View Full Resume',
    viewTranscript: 'View Transcript',
    getInTouch: 'Get in touch',
    incoming: 'Incoming',
    opensInNewTab: '(opens in a new tab)',
    tagsLabel: 'Languages and tools',
    photosLabel: 'Photos',
    openPhoto: 'Open photo',
    closePhoto: 'Close',
    previousPhoto: 'Previous photo',
    nextPhoto: 'Next photo',
    photoCount: (n: number, total: number) => `${n} of ${total}`,
  },

  notFound: {
    title: "This memory doesn't exist",
    text: "The page you're looking for isn't on any island.",
    action: 'Back to the islands',
  },
}

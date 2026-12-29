// Shapes of the page content. Edit the content files, not these types, to change text.

/** Plain text where **word** shows in bold. */
export type RichText = string

/** A photo in /public/media/. `alt` describes it for screen readers. */
export type Photo = {
  src: string
  alt: string
  /** In a collage, the photo spans the full width. */
  wide?: boolean
}

/** Up to 4 bullets per role. Keeps each card short. */
export type Bullets = [] | [RichText] | [RichText, RichText] | [RichText, RichText, RichText] | [RichText, RichText, RichText, RichText]

/** One role, used on the Experience and Leadership pages. */
export type Entry = {
  /** Unique, lowercase, no spaces. Used for links within the page. */
  id: string
  company: string
  /** Company website. The company name links here. */
  website?: string
  role: string
  team?: string
  dates?: string
  /** Shows an INCOMING badge. */
  incoming?: boolean
  /** One line, shown in italics. */
  summary?: string
  /** Languages and tools. */
  tags: string[]
  bullets: Bullets
  /** Optional parts of one role (for example, 2 teams at one company), each with its own title, dates, tags and bullets. Shown under the main bullets. */
  sections?: EntrySection[]
  /** Path to a logo in /public. Without one, a coloured block with the first letter shows. */
  logo?: string
  /** The logo is a photo: it fills the tile, cropped, instead of sitting whole on white. */
  logoFill?: boolean
  /** Optional photo gallery under the bullets. Hidden when empty. */
  photos?: Photo[]
  /** Optional links under the bullets (each opens in a new tab). */
  links?: { label: string; href: string }[]
  /** Optional heading with small pill blocks under the bullets ("What we cover"). Each pill has an emoji before its word. */
  topics?: { title: string; items: { emoji: string; label: string }[] }
  /** Optional quote cards under the bullets ("What viewers say"), each with a small label and no names. */
  quotes?: { title: string; label: string; items: string[] }
  /**
   * Optional thumbnail on the right of the card. Opens `href` in a new tab.
   * kind 'video': a play button in the middle. kind 'link': a label with an external-link icon over the image.
   */
  feature?: { kind: 'video' | 'link'; href: string; thumbnail: string; title: string; label?: string }
}

/** One part of a role, shown under its own heading. */
export type EntrySection = {
  title: string
  dates?: string
  tags: string[]
  bullets: RichText[]
}

export type ExperienceCategory = 'industry' | 'research' | 'teaching'

export type ExperienceEntry = Entry & { category: ExperienceCategory }

export type Project = {
  /** Unique id. Lowercase, no spaces. */
  slug: string
  name: string
  /** Short line under the name, in the accent colour. */
  subtitle: string
  /** Short description for the card. **word** shows in bold. */
  description: RichText
  /** Optional bullets under the description. **word** shows in bold. */
  points?: RichText[]
  tags: string[]
  /** Still image in /public/media/projects/. Also used as the video's poster. Without one (and no video), a drawn placeholder shows. */
  image?: string
  /** Shows the whole image over a blurred copy, like a video's still frame, instead of cropping it to fill the card. */
  showWholeImage?: boolean
  /** H.264 MP4 in /public/media/projects/. Shows its still frame (image) with a play button; plays with sound on click. */
  video?: string
  /** YouTube video link. Shows the thumbnail (image) with a play button; clicking opens the video on YouTube in a new tab. */
  youtube?: string
  /** Optional photos. A "View photos" button opens them in the enlarged view. */
  photos?: Photo[]
  /** GitHub repo. "Explore Project" opens it in a new tab. */
  repo: string
  /** Live website. A "Live site" button opens it in a new tab. */
  liveSite?: string
}

export type Stat = { label: string; value: string }

export type CourseGroup = { category: string; courses: string[] }

export type School = {
  id: string
  name: string
  degree: string
  stream?: string
  dates: string
  location: string
  logo?: string
  /** Shows a "View Transcript" button. */
  transcript?: boolean
  stats: Stat[]
  coursework: CourseGroup[]
}

export type Certification = { name: string; issuer: string; status?: string }

export type ContactLinkKind = 'email' | 'linkedin' | 'github'

export type ContactLink = { kind: ContactLinkKind; label: string; value: string; href: string }

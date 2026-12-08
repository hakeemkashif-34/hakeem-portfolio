// Shapes of the page content. Edit the content files, not these types, to change text.

/** Plain text where **word** shows in bold. */
export type RichText = string

/** One role, used on the Experience and Leadership pages. */
export type Entry = {
  /** Unique, lowercase, no spaces. Used for links within the page. */
  id: string
  company: string
  role: string
  team?: string
  dates?: string
  /** Shows an INCOMING badge. */
  incoming?: boolean
  /** One line, shown in italics. */
  summary?: string
  tags: string[]
  bullets: RichText[]
  /** Path to a logo in /public. Without one, a coloured block with the first letter shows. */
  logo?: string
}

export type ExperienceCategory = 'industry' | 'research' | 'teaching'

export type ExperienceEntry = Entry & { category: ExperienceCategory }

export type ProjectLinks = { code?: string; demo?: string; video?: string }

export type Project = {
  /** The URL part: /projects/<slug>. Lowercase, no spaces. */
  slug: string
  name: string
  /** Short line under the name, in the accent colour. */
  subtitle: string
  /** Filter tab this project shows under. */
  category: string
  /** Short description for the card. */
  description: string
  tags: string[]
  /** Path to a preview image in /public. Without one, a coloured block with the first letter shows. */
  image?: string
  links?: ProjectLinks
  // Detail page sections. Empty or missing sections are hidden.
  overview?: string[]
  built?: RichText[]
  howItWorks?: string[]
  challenges?: RichText[]
  tools?: string[]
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
  honours: string[]
  activities: string[]
}

export type Certification = { name: string; issuer: string; status?: string }

export type ContactLinkKind = 'email' | 'linkedin' | 'github'

export type ContactLink = { kind: ContactLinkKind; label: string; value: string; href: string }

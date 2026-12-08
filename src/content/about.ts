export const about = {
  title: 'About Me',
  /** Terminal card headings. */
  prompt: 'hakeem',
  aboutCommand: 'cat about',
  skillsCommand: 'cd skills',
  skillsFolder: 'skills',
  listCommand: 'ls',
  photoAlt: 'Hakeem Kashif smiling in a graduation cap and gown',
  /** Path to a photo in public/media/about/. Without one, a placeholder with initials shows. */
  photo: '/media/about/profile.webp' as string | undefined,
  paragraphs: [
    "I'm a 2nd-year Computer Science student at Carleton University in the AI and Machine Learning stream, based in Ottawa.",
    'I love staying active through sports. I played competitive AAA basketball with the West Ottawa Basketball Association in 2025, and I love playing badminton. I also love challenges that test my thinking, like escape rooms and riddles.',
  ],
  skills: [{ group: 'Languages', items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C', 'SQL'] }],
}

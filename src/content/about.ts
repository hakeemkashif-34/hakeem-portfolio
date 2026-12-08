export const about = {
  title: 'About Me',
  /** Terminal card headings. */
  prompt: 'hakeem',
  aboutCommand: 'cat about',
  skillsCommand: 'cd skills',
  skillsFolder: 'skills',
  listCommand: 'ls',
  photoAlt: 'Photo of Hakeem Kashif',
  /** Path to a photo in /public. Without one, a placeholder with initials shows. */
  photo: undefined as string | undefined,
  intro:
    "Placeholder: Hi, I'm Hakeem. Write a few sentences about who you are, what you're studying, where you've worked, and what you enjoy outside of coding.",
  skills: [
    { group: 'Languages', items: ['Python', 'Java', 'TypeScript', 'JavaScript', 'C#'] },
    { group: 'Frameworks', items: ['React', 'FastAPI', 'Unity'] },
    { group: 'Tools', items: ['Git', 'Docker', 'PostgreSQL', 'Azure', 'Playwright'] },
  ],
}

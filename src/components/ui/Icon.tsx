/** Small line icons, drawn in code. Decorative: the text next to each one says what it is. */
export type IconName = 'email' | 'linkedin' | 'github' | 'document' | 'send' | 'menu' | 'close' | 'arrow' | 'external' | 'back' | 'code' | 'demo' | 'video'

const PATHS: Record<IconName, string> = {
  email: 'M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5zM3.5 6.5l8.5 6 8.5-6',
  linkedin: 'M4 4h16v16H4zM8 10.5V16M8 7.6v.1M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.3-2.6s2.2.9 2.2 2.6V16',
  github:
    'M9 19c-4 1.3-4-2-5.5-2.5M14.5 21v-3.2c0-1 .1-1.5-.5-2.1 2.6-.3 5.3-1.3 5.3-5.8a4.5 4.5 0 0 0-1.2-3.1 4.2 4.2 0 0 0-.1-3.1s-1-.3-3.3 1.2a11.3 11.3 0 0 0-6 0C6.4 3.4 5.4 3.7 5.4 3.7a4.2 4.2 0 0 0-.1 3.1A4.5 4.5 0 0 0 4 9.9c0 4.5 2.7 5.5 5.3 5.8-.6.6-.6 1.2-.5 2.1V21',
  document: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',
  send: 'M21 3 10 14M21 3l-7 18-4-7-7-4z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  external: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
  back: 'M19 12H5M11 6l-6 6 6 6',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5',
  demo: 'M3 5h18v12H3zM8 21h8M12 17v4',
  video: 'M4 6h11v12H4zM15 10l5-3v10l-5-3',
}

function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  return (
    <svg
      className={`icon ${className}`.trim()}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={PATHS[name]} />
    </svg>
  )
}

export default Icon

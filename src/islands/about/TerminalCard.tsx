import type { ReactNode } from 'react'

/** A line in the terminal: "<folder> $ <command>". */
export function TerminalLine({ folder, command }: { folder: string; command: string }) {
  return (
    <p className="terminal__line">
      <span className="terminal__prompt">{folder} $</span> <span className="terminal__command">{command}</span>
    </p>
  )
}

/** A card styled like a terminal window, with 3 dots in its title bar. */
function TerminalCard({ label, children, className = '' }: { label: string; children: ReactNode; className?: string }) {
  return (
    <section className={`terminal ${className}`.trim()} aria-label={label}>
      <div className="terminal__bar" aria-hidden="true">
        <span className="terminal__dot terminal__dot--red" />
        <span className="terminal__dot terminal__dot--gold" />
        <span className="terminal__dot terminal__dot--green" />
      </div>
      <div className="terminal__body">{children}</div>
    </section>
  )
}

export default TerminalCard

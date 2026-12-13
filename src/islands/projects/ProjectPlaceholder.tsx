/**
 * Stand-in media for a project without a photo yet: a badminton court seen from above, with a shuttle about to land.
 * Drawn in code, in the page's colours. Adding `image` to the project replaces it.
 */
function ProjectPlaceholder() {
  return (
    <div className="project-placeholder" aria-hidden="true">
      <svg viewBox="0 0 320 180" focusable="false">
        {/* Court: outer lines, net, centre and service lines */}
        <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" opacity="0.75">
          <path d="M60 32 H260 L290 150 H30 Z" />
          <path d="M53 58 H267 M37 124 H283" opacity="0.6" />
          <path d="M160 32 V150" opacity="0.6" />
        </g>
        {/* Net across the middle */}
        <path d="M43 86 H277" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" />
        <path d="M43 80 H277" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 4" opacity="0.7" />
        {/* Landing marker */}
        <ellipse cx="212" cy="122" rx="16" ry="6" fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeDasharray="4 3" />
        {/* Shuttle: feathered skirt and cork */}
        <g transform="translate(206 98) rotate(28)">
          <path d="M-11 -24 L11 -24 L4 0 L-4 0 Z" fill="#f4f1ff" />
          <path d="M-5.5 -24 L-2 0 M0 -24 V0 M5.5 -24 L2 0" stroke="var(--card-edge)" strokeWidth="1.2" />
          <ellipse cx="0" cy="3" rx="5" ry="4.5" fill="var(--accent)" />
        </g>
        {/* Flight path */}
        <path d="M96 60 Q150 18 196 80" fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 7" opacity="0.8" />
      </svg>
    </div>
  )
}

export default ProjectPlaceholder

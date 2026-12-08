/** Small pills, for tech tags and courses. Renders nothing when empty. */
function TagList({ tags, label, variant = 'code' }: { tags: string[]; label?: string; variant?: 'code' | 'soft' }) {
  if (!tags.length) return null
  return (
    <ul className={`tag-list tag-list--${variant}`} aria-label={label}>
      {tags.map((tag) => (
        <li key={tag} className="tag">
          {tag}
        </li>
      ))}
    </ul>
  )
}

export default TagList

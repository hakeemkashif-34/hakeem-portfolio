import { useRef, type KeyboardEvent } from 'react'

export type TabItem = { id: string; label: string }

/**
 * A row of tabs (ARIA tabs pattern). Arrow keys, Home and End move between tabs.
 * Each tab controls the panel with id `${idPrefix}-panel`.
 */
function Tabs({
  items,
  active,
  onChange,
  label,
  idPrefix,
  className = '',
}: {
  items: TabItem[]
  active: string
  onChange: (id: string) => void
  label: string
  idPrefix: string
  className?: string
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const last = items.length - 1
    const next =
      e.key === 'ArrowRight' || e.key === 'ArrowDown'
        ? index === last ? 0 : index + 1
        : e.key === 'ArrowLeft' || e.key === 'ArrowUp'
          ? index === 0 ? last : index - 1
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? last
              : null
    if (next === null) return
    e.preventDefault()
    onChange(items[next].id)
    refs.current[next]?.focus()
  }

  return (
    <div className={`tabs ${className}`.trim()} role="tablist" aria-label={label}>
      {items.map((item, i) => {
        const selected = item.id === active
        return (
          <button
            key={item.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`${idPrefix}-tab-${item.id}`}
            aria-selected={selected}
            aria-controls={`${idPrefix}-panel`}
            tabIndex={selected ? 0 : -1}
            className={`tab${selected ? ' tab--active' : ''}`}
            onClick={() => onChange(item.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}

export default Tabs

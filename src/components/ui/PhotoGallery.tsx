import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import type { Photo } from '../../content/types'
import { site } from '../../content/site'
import Icon from './Icon'

/**
 * A set of thumbnails: small, medium (bigger, cropped), strip (a row under a cover) or collage (2 columns, edge to edge). Clicking one opens it larger in a dialog.
 * Arrow keys move between photos, Escape closes, and focus returns to the thumbnail.
 */
function PhotoGallery({ photos, label, size = 'small' }: { photos: Photo[]; label: string; size?: 'small' | 'medium' | 'strip' | 'collage' }) {
  const [open, setOpen] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([])
  const lastOpened = useRef(0)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open !== null && !dialog.open) dialog.showModal()
    if (open === null && dialog.open) dialog.close()
  }, [open])

  const show = (i: number) => {
    lastOpened.current = i
    setOpen(i)
  }
  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + photos.length) % photos.length))

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') step(1)
    else if (e.key === 'ArrowLeft') step(-1)
    else return
    e.preventDefault()
  }

  const current = open === null ? null : photos[open]
  const many = photos.length > 1

  return (
    <>
      <ul className={`gallery gallery--${size}`} aria-label={label}>
        {photos.map((photo, i) => (
          <li key={photo.src} className={photo.wide ? 'gallery__item--wide' : undefined}>
            <button
              type="button"
              className="gallery__thumb"
              ref={(el) => {
                thumbRefs.current[i] = el
              }}
              onClick={() => show(i)}
              aria-label={`${site.ui.openPhoto}: ${photo.alt}`}
            >
              <img src={photo.src} alt="" loading="lazy" decoding="async" />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialogRef}
        className="gallery-dialog"
        aria-label={label}
        onKeyDown={onKeyDown}
        // Escape and the close button both end here; focus goes back to the thumbnail that opened it.
        onClose={() => {
          setOpen(null)
          thumbRefs.current[lastOpened.current]?.focus()
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(null)
        }}
      >
        {current && (
          <figure className="gallery-dialog__figure">
            <img src={current.src} alt={current.alt} />
            {/* No visible caption: the alt text describes the photo for screen readers. */}
            {many && open !== null && <p className="gallery-dialog__count">{site.ui.photoCount(open + 1, photos.length)}</p>}
          </figure>
        )}
        <div className="gallery-dialog__controls">
          {many && (
            <button type="button" className="gallery-dialog__button" onClick={() => step(-1)} aria-label={site.ui.previousPhoto}>
              <Icon name="back" />
            </button>
          )}
          <button type="button" className="gallery-dialog__button" onClick={() => setOpen(null)} aria-label={site.ui.closePhoto}>
            <Icon name="close" />
          </button>
          {many && (
            <button type="button" className="gallery-dialog__button" onClick={() => step(1)} aria-label={site.ui.nextPhoto}>
              <Icon name="arrow" />
            </button>
          )}
        </div>
      </dialog>
    </>
  )
}

export default PhotoGallery

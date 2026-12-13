import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import type { Photo } from '../../content/types'
import { site } from '../../content/site'
import Icon from './Icon'

/** How far a finger has to move sideways, in px, to count as a swipe to the next or previous photo. */
const SWIPE_DISTANCE = 40

type PhotoGalleryProps = {
  photos: Photo[]
  label: string
  size?: 'small' | 'medium' | 'strip' | 'collage'
  /** Show a single button with this text instead of thumbnails. It opens the first photo. */
  trigger?: string
}

/**
 * A set of thumbnails: small, medium (bigger, cropped), strip (a row under a cover) or collage (2 columns, edge to edge),
 * or one button (`trigger`). Clicking opens a photo larger in a dialog.
 * Arrow keys or a sideways swipe move between photos, Escape closes, and focus returns to what opened it.
 */
function PhotoGallery({ photos, label, size = 'small', trigger }: PhotoGalleryProps) {
  const [open, setOpen] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([])
  const lastOpened = useRef(0)
  const swipeStart = useRef<{ x: number; y: number } | null>(null)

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

  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') swipeStart.current = { x: e.clientX, y: e.clientY }
  }
  const onPointerUp = (e: PointerEvent) => {
    const start = swipeStart.current
    swipeStart.current = null
    if (!start) return
    const dx = e.clientX - start.x
    const dy = e.clientY - start.y
    if (Math.abs(dx) >= SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1)
  }

  const current = open === null ? null : photos[open]
  const many = photos.length > 1

  return (
    <>
      {trigger ? (
        <button
          type="button"
          className="button button--outline gallery-trigger"
          ref={(el) => {
            thumbRefs.current[0] = el
          }}
          onClick={() => show(0)}
        >
          {trigger}
          <span className="visually-hidden">: {label}</span>
        </button>
      ) : (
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
      )}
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
          <figure className="gallery-dialog__figure" onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => (swipeStart.current = null)}>
            <img src={current.src} alt={current.alt} draggable={false} />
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

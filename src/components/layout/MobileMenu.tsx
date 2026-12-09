import { useEffect, useId, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { site } from '../../content/site'
import Icon from '../ui/Icon'
import MainNav from './MainNav'

/** On narrow screens the nav folds into a "Menu" button with a dropdown. Escape or a click outside closes it. */
function MobileMenu() {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const panelId = useId()
  const { pathname } = useLocation()

  // Close when the page changes.
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      buttonRef.current?.focus()
    }
    const onPointer = (e: PointerEvent) => {
      const target = e.target as Node
      if (!panelRef.current?.contains(target) && !buttonRef.current?.contains(target)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  return (
    <div className="mobile-menu">
      <button
        ref={buttonRef}
        type="button"
        className="mobile-menu__button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <Icon name={open ? 'close' : 'menu'} />
        <span>{open ? site.ui.closeMenu : site.ui.menu}</span>
      </button>
      <div ref={panelRef} id={panelId} className="mobile-menu__panel" hidden={!open}>
        <MainNav className="main-nav--stacked" onNavigate={() => setOpen(false)} />
      </div>
    </div>
  )
}

export default MobileMenu

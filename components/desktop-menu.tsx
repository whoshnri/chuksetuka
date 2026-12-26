'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { List, X } from './phosphor-icons'

type DesktopMenuProps = {
  children: ReactNode
}

export function DesktopMenu({ children }: DesktopMenuProps) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previousOverflow }
  }, [open])

  return (
    <div className="desktop-menu">
      <button
        ref={triggerRef}
        type="button"
        className="desktop-menu__trigger"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={open}
        aria-controls="desktop-site-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={25} aria-hidden="true" /> : <List size={25} aria-hidden="true" />}
      </button>
      {open && (
        <div className="desktop-menu__panel desktop-menu__panel--open" id="desktop-site-navigation">
          <div className="desktop-menu__inner" onClick={(event) => {
            if ((event.target as HTMLElement).closest('a')) setOpen(false)
          }}>
            {children}
          </div>
        </div>
      )}
    </div>
  )
}

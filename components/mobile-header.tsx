'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { Menu, X } from 'lucide-react'

type MobileHeaderProps = {
  logoSrc: string
  children: ReactNode
}

export function MobileHeader({ logoSrc, children }: MobileHeaderProps) {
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

  function handleNavClick(event: MouseEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest('a')) setOpen(false)
  }

  return (
    <header className="mobile-header">
      <Link aria-label="Chuks Etuka Consulting home" className="mobile-brand" href="/">
        <Image alt="Chuks Etuka Consulting" height={64} src={logoSrc} width={129} />
      </Link>
      <button
        ref={triggerRef}
        type="button"
        className="mobile-menu__trigger"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={open}
        aria-controls="mobile-site-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={28} aria-hidden="true" /> : <Menu size={30} aria-hidden="true" />}
      </button>
      {open && (
        <div
          id="mobile-site-navigation"
          className="mobile-menu__panel mobile-menu__panel--open"
          onClick={handleNavClick}

        >
          <div className="mobile-menu__inner">
            {children}
          </div>
        </div>
      )}
    </header>
  )
}

"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { CONTACT, NAV } from '@/lib/site-content'

export function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  // Close the menu after navigating.
  useEffect(() => {
    const id = setTimeout(() => setOpen(false), 0)
    return () => clearTimeout(id)
  }, [pathname])

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="ap" style={{ position: 'sticky', top: 0, zIndex: 50, borderBottom: '2px solid var(--ap-k)' }}>
      <div className="ap-wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, paddingTop: 12, paddingBottom: 12 }}>
        <Link href="/" aria-label="Artistic Printing Company, home" style={{ display: 'flex', alignItems: 'center', flex: 'none' }}>
          <Image src="/logo-badge.png" alt="Artistic Printing Company" width={78} height={70} priority style={{ width: 78, height: 'auto' }} />
        </Link>

        <nav className="ap-nav ap-hide-md" aria-label="Main" style={{ display: 'flex', gap: 30 }}>
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <a href={CONTACT.phoneHref} className="ap-hide-sm" style={{ font: '700 16px/1 var(--font-body)', textDecoration: 'none', marginRight: 8 }}>
            {CONTACT.phone}
          </a>
          <Link href="/#accounts" className="ap-btn ap-btn-o ap-hide-md">Reorder a form</Link>
          <Link href="/#quote" className="ap-btn ap-btn-k ap-hide-sm">Get a quote</Link>
          <button
            type="button"
            className="ap-btn ap-menu-btn"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="ap-mobile-menu"
            style={{ minHeight: 44, padding: '0 16px' }}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="ap-mobile-menu"
          style={{ position: 'absolute', top: '100%', left: 0, right: 0, height: 'calc(100dvh - 96px)', background: 'var(--ap-paper)', borderTop: '2px solid var(--ap-k)', overflowY: 'auto', zIndex: 49 }}
        >
          <nav aria-label="Mobile" className="ap-wrap" style={{ paddingTop: 8, paddingBottom: 40 }}>
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="ap-d"
                style={{ display: 'block', fontSize: 44, padding: '14px 0', borderBottom: '2px solid var(--ap-k)', textDecoration: 'none' }}
              >
                {item.label}
              </Link>
            ))}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 28 }}>
              <Link href="/#quote" onClick={() => setOpen(false)} className="ap-btn ap-btn-k">Get a quote</Link>
              <Link href="/#accounts" onClick={() => setOpen(false)} className="ap-btn ap-btn-o">Reorder a form</Link>
              <a href={CONTACT.phoneHref} className="ap-btn ap-btn-o">Call {CONTACT.phone}</a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

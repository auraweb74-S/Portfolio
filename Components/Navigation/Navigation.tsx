'use client'

import { useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { navigation } from '@/data/profile'
import styles from './Navigation.module.css'

export default function Navigation({ name }: { name: string }) {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  function closeMenu() {
    setIsOpen(false)
  }

  return (
    <header className={styles.header}>
      <nav
        className={`container ${styles.nav}`}
        aria-label="Navigation principale"
        onKeyDown={(event) => {
          if (isOpen && event.key === 'Escape') {
            menuButton.current?.focus()
            closeMenu()
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) closeMenu()
        }}
      >
        <Link className={styles.brand} href="/" prefetch={false} onClick={closeMenu}>
          <span className="brand-signature">{name}<span aria-hidden="true">.</span></span>
        </Link>

        <button
          type="button"
          className={styles.menuButton}
          ref={menuButton}
          aria-expanded={isOpen}
          aria-controls="navigation-menu"
          onClick={() => setIsOpen((open) => !open)}
        >
          Menu <span className={styles.menuIcon} aria-hidden="true" />
        </button>

        <ul id="navigation-menu" className={`${styles.menu} ${isOpen ? styles.open : ''}`}>
          {navigation.map(({ href, label }) => {
            const isCurrent = pathname === href
            const isInSection = isCurrent || pathname.startsWith(`${href}/`)
            const isContact = href === '/contact'

            return (
              <li key={href} className={isContact ? styles.contactItem : undefined}>
                <Link
                  href={href}
                  prefetch={false}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`${styles.link} ${isInSection ? styles.active : ''} ${isContact ? styles.contact : ''}`}
                  onClick={closeMenu}
                >
                  {label}
                  {isContact && <span aria-hidden="true">↗</span>}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}

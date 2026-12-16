'use client'

import { useRef, useState, useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import Icon from '@/Components/Portfolio/Icon'
import { navigation } from '@/data/profile'
import { changeTheme, isDarkTheme, subscribeToTheme } from '@/lib/theme'
import styles from './Navigation.module.css'

export default function Navigation({ name }: { name: string }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const dark = useSyncExternalStore(subscribeToTheme, isDarkTheme, () => false)
  const night = pathname === '/' || pathname === '/developer-lab'

  function closeMenu() { setOpen(false) }

  return (
    <header id="haut" tabIndex={-1} className={`${styles.siteHeader}${night ? ' on-night' : ''}`}>
      <nav className={`wrap ${styles.headerInner}`} aria-label="Navigation principale" onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu()
      }} onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          menuButton.current?.focus()
          closeMenu()
        }
      }}>
        <Link prefetch={false} className={styles.brand} href="/" onClick={closeMenu}>{name}<span aria-hidden="true">.</span></Link>
        <button ref={menuButton} className={`icon-button ${styles.menuButton}`} type="button" aria-controls="navigation-menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          Menu <Icon name={open ? 'close' : 'menu'} />
        </button>
        <div className={styles.siteNav} id="navigation-menu">
          {navigation.map(({ href, label }) => {
            const contact = href === '/contact'
            const current = pathname === href
            const section = pathname.startsWith(`${href}/`)
            return (
              <Link prefetch={false} key={href} href={href} className={contact ? styles.navContact : undefined} aria-current={current ? 'page' : section ? 'location' : undefined} onClick={closeMenu}>
                {label}{contact && <Icon name="diagonal" />}
              </Link>
            )
          })}
        </div>
        <button className={`icon-button ${styles.themeButton}`} type="button" aria-label="Thème sombre" aria-pressed={dark} onClick={() => changeTheme(isDarkTheme() ? 'light' : 'dark')}>
          <Icon name="theme" />
        </button>
      </nav>
      <noscript>
        <nav className={`wrap ${styles.fallbackNav}`} aria-label="Pages du portfolio">
          {navigation.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
        </nav>
      </noscript>
    </header>
  )
}

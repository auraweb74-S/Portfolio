'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Icon from './Icon'
import styles from './PageEffects.module.css'

export default function PageEffects() {
  const pathname = usePathname()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function update() { setVisible(window.scrollY > 560) }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) {
          target.setAttribute('data-revealed', '')
          observer.unobserve(target)
        }
      }
    }, { rootMargin: '0px 0px -24px 0px' })
    document.querySelectorAll('main [data-reveal]:not([data-revealed])').forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [pathname])

  return (
    <a className={styles.backTop} href="#haut" hidden={!visible} onClick={(event) => {
      event.preventDefault()
      document.getElementById('haut')?.focus({ preventScroll: true })
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' })
    }} aria-label="Revenir en haut de page">
      <Icon name="up" />
    </a>
  )
}

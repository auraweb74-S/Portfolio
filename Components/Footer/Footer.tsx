import Link from 'next/link'
import { profile } from '@/data/profile'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.siteFooter}>
      <div className={`wrap ${styles.footerInner}`}>
        <div><Link prefetch={false} className={styles.signature} href="/">{profile.name}<span aria-hidden="true">.</span></Link><p>Développeur fullstack · {profile.location}</p></div>
        <nav className={styles.footerLinks} aria-label="Liens de pied de page">
          <a href={profile.github}>GitHub <span aria-hidden="true">↗</span></a>
          <a href={profile.linkedIn}>LinkedIn <span aria-hidden="true">↗</span></a>
          <Link prefetch={false} href="/contact">Contact <span aria-hidden="true">→</span></Link>
        </nav>
      </div>
    </footer>
  )
}

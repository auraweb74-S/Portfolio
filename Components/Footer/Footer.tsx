import Link from 'next/link'
import { profile } from '@/data/profile'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <Link className={styles.identity} href="/" prefetch={false}>
          <span className="brand-signature">{profile.name}<span aria-hidden="true">.</span></span>
        </Link>
        <p>{profile.location}</p>
        <ul className={styles.links}>
          <li><a href={profile.github}>GitHub <span aria-hidden="true">↗</span></a></li>
          <li><a href={profile.linkedIn}>LinkedIn <span aria-hidden="true">↗</span></a></li>
          <li><Link href="/contact" prefetch={false}>Contact <span aria-hidden="true">→</span></Link></li>
        </ul>
      </div>
    </footer>
  )
}

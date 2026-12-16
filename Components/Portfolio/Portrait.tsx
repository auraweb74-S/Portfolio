import Image from 'next/image'
import { profile } from '@/data/profile'
import Icon from './Icon'
import styles from './Portrait.module.css'

export default function Portrait() {
  return (
    <figure className={styles.portrait} data-portrait>
      <Image {...profile.portrait} alt={profile.portrait.alt} sizes="(max-width: 480px) 90vw, (max-width: 720px) 384px, 432px" fetchPriority="high" loading="eager" />
      <figcaption>
        <div><strong>{profile.name}<span aria-hidden="true">.</span></strong><span>Développeur fullstack</span></div>
        <span className={styles.portraitPlace}><Icon name="pin" />{profile.location}</span>
      </figcaption>
    </figure>
  )
}

import Icon from '@/Components/Portfolio/Icon'
import { profile } from '@/data/profile'
import { contactEnabled } from '@/lib/contact-delivery'
import { pageMetadata } from '@/lib/seo'
import ContactForm from './ContactForm'
import styles from './page.module.css'

export const metadata = pageMetadata(
  'Contact',
  'Contacter Steve Saunier par email, LinkedIn ou GitHub. Stage conventionné à partir de fin janvier 2027, secteur Annecy et Genève.',
  '/contact',
)

export default function ContactPage() {
  return (
    <section className={styles.contactSection}>
      <div className={`wrap ${styles.contactGrid}`} data-reveal data-reveal-group>
        <div className={styles.contactCopy}>
          <p className="eyebrow">{profile.location}</p>
          <h1>Parlons de<br /> votre projet<span className="accent-dot" aria-hidden="true">.</span></h1>
          <p>Je recherche un stage conventionné pour contribuer au développement d’applications métier ou de produits SaaS.</p>
          <div className={`on-night ${styles.contactAvailability}`}>
            <p className="eyebrow">Disponibilité</p><strong>{profile.availability}</strong><p>{profile.availabilityDetail}</p>
          </div>
          <div className={styles.contactLinks}>
            <a href={`mailto:${profile.email}`}>{profile.email} <Icon name="diagonal" /></a>
            <a href={profile.linkedIn}>LinkedIn <Icon name="diagonal" /></a>
            <a href={profile.github}>GitHub <Icon name="diagonal" /></a>
          </div>
        </div>
        <ContactForm email={profile.email} enabled={contactEnabled()} />
      </div>
    </section>
  )
}

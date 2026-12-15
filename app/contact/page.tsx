import { profile } from '@/data/profile'
import { pageMetadata } from '@/lib/seo'
import styles from './page.module.css'

export const metadata = pageMetadata(
  'Contact',
  'Contacter Steve Saunier par email, LinkedIn ou GitHub. Stage conventionné à partir de fin janvier 2027, secteur Annecy et Genève.',
  '/contact',
)

export default function ContactPage() {
  return (
    <div className="container">
      <header className="page-intro">
        <h1>Contact</h1>
        <p className="page-lead">
          Je cherche une équipe technique au sein de laquelle contribuer au développement
          d’applications métier ou de produits SaaS.
        </p>
      </header>

      <div className={styles.layout}>
        <section aria-labelledby="coordonnees">
          <h2 className={styles.contactsHeading} id="coordonnees">Coordonnées</h2>
          <dl className={styles.contacts}>
            <div>
              <dt>Email</dt>
              <dd><a href={`mailto:${profile.email}`}>{profile.email} <span aria-hidden="true">↗</span></a></dd>
            </div>
            <div>
              <dt>LinkedIn</dt>
              <dd><a href={profile.linkedIn}>Mon profil LinkedIn <span aria-hidden="true">↗</span></a></dd>
            </div>
            <div>
              <dt>GitHub</dt>
              <dd><a href={profile.github}>auraweb74-S sur GitHub <span aria-hidden="true">↗</span></a></dd>
            </div>
          </dl>
        </section>

        <section className={`dark-surface ${styles.availability}`} aria-labelledby="disponibilite">
          <h2 id="disponibilite" className="eyebrow">Disponibilité</h2>
          <p className={styles.date}>{profile.availability}</p>
          <p>{profile.availabilityDetail}</p>
          <p className={styles.zone}>{profile.location}</p>
        </section>
      </div>
    </div>
  )
}

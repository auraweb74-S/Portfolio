import { career, certifications } from '@/data/career'
import CvDownload from '@/Components/CvDownload/CvDownload'
import { pageMetadata } from '@/lib/seo'
import styles from './page.module.css'

export const metadata = pageMetadata(
  'Parcours',
  'Formation en développement fullstack, expérience web freelance et management industriel chez Lactalis.',
  '/parcours',
)

export default function CareerPage() {
  return (
    <div className="container">
      <header className="page-intro">
        <h1>Parcours</h1>
        <p className="page-lead">
          De la relation client au management industriel et au développement web, j’ai appris à comprendre
          les besoins, à organiser le travail et à suivre une activité dans la durée.
        </p>
        <CvDownload className={`button ${styles.cv}`} />
      </header>

      <div className={styles.layout}>
        <section aria-labelledby="chronologie">
          <h2 id="chronologie" className={styles.heading}>Expériences et formations</h2>
          <ol className={styles.timeline} role="list">
            {career.map(({ id, period, organization, role, description, details, status }) => (
              <li className={styles.entry} id={id} key={id}>
                <p className="eyebrow">{period}</p>
                <div>
                  <h3>{role}</h3>
                  <p className={styles.organization}>{organization}</p>
                  {status && <p className={styles.status}>{status}</p>}
                  <p className={styles.description}>{description}</p>
                  {details && (
                    <ul className="prose-list">
                      {details.map((detail) => <li key={detail}>{detail}</li>)}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.certifications} aria-labelledby="certifications">
          <h2 id="certifications" className={styles.heading}>Certifications</h2>
          <dl>
            {certifications.map(({ name, detail }) => (
              <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  )
}

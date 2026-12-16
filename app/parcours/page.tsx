import Link from 'next/link'
import CvDownload from '@/Components/CvDownload/CvDownload'
import Icon from '@/Components/Portfolio/Icon'
import { career, certifications, technicalMilestones } from '@/data/career'
import { findProject } from '@/data/projects'
import { pageMetadata } from '@/lib/seo'
import styles from './page.module.css'

export const metadata = pageMetadata(
  'Parcours',
  'Formation en développement fullstack, expérience web freelance et management industriel chez Lactalis.',
  '/parcours',
)

const current = career.find(({ id }) => id === 'openclassrooms')!
const highlights = ['lactalis', 'aura-web', 'oclock']
const featured = highlights.map((key) => career.find(({ id }) => id === key)!)
const other = career.filter(({ id }) => id !== current.id && !highlights.includes(id))

function Experience({ entry }: { entry: (typeof career)[number] }) {
  const { id, period, organization, role, highlight, status, description, details } = entry
  const Heading = id === 'openclassrooms' ? 'h2' : 'h3'
  return (
    <article id={id} className={`${styles.experience} ${id === 'openclassrooms' ? `on-night ${styles.currentStudy}` : id === 'aura-web' ? styles.warmCard : styles.surfaceCard}`}>
      <p className="eyebrow">{period} · {organization}</p>
      <Heading>{role}</Heading>
      {highlight && <p className={styles.highlight}>{highlight}</p>}
      {status && <p className={styles.status}>{status}</p>}
      <p>{description}</p>
      {details && (
        <details>
          <summary>{id === 'oclock' || id === 'openclassrooms' ? 'Programme et compétences' : 'Missions et responsabilités'}</summary>
          <ul className="prose-list">{details.map((item) => <li key={item}>{item}</li>)}</ul>
        </details>
      )}
      {id === 'aura-web' && <p className={styles.asideNote}>Un prototype WordPress a été interrompu avant livraison pour des raisons budgétaires. Cette expérience a nourri mon approche du périmètre et des engagements.</p>}
    </article>
  )
}

export default function CareerPage() {
  return (
    <>
      <header className={`subhero ${styles.careerHero}`}>
        <div className="wrap" data-reveal>
          <p className="eyebrow">Parcours professionnel et formation</p><h1>Parcours<span className="accent-dot" aria-hidden="true">.</span></h1>
          <p>Je me spécialise en développement fullstack chez OpenClassrooms. Mon expérience du développement web, de la relation client et du management industriel nourrit mon approche des applications métier.</p>
          <div className="action-row">
            <Link prefetch={false} className="button primary" href="/a-propos#competences">Explorer les compétences <Icon name="arrow" /></Link>
            <CvDownload className="button" />
          </div>
        </div>
      </header>
      <div className={`wrap section ${styles.careerLayout}`}>
        <Experience entry={current} />
        <section className={styles.careerTimeline} aria-labelledby="chronologie" data-reveal>
          <p className="eyebrow">Formation et pratique</p><h2 id="chronologie">La progression technique</h2>
          <ol className={styles.timeline} role="list">
            {technicalMilestones.map(({ period, title, text, projects }) => (
              <li key={title}>
                <span className={styles.timelineTime}>{period}</span>
                <div>
                  <h3>{title}</h3><p>{text}</p>
                  <div className={styles.timelineLinks}>
                    {projects.map(findProject).filter((project) => project !== undefined).map(({ slug, title }) => (
                      <Link prefetch={false} key={slug} className="small-link" href={`/projets/${slug}`}>{title} <Icon name="diagonal" /></Link>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <section className={styles.certifications} aria-labelledby="certifications">
            <h2 id="certifications">Certifications</h2>
            <dl>{certifications.map(({ name, detail }) => <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>)}</dl>
          </section>
        </section>

        <aside className={styles.careerAside} aria-label="Expériences et diplôme web" data-reveal>
          {featured.map((entry) => <Experience key={entry.id} entry={entry} />)}
        </aside>
      </div>
      <section className={styles.other} aria-labelledby="formation-experience">
        <div className="wrap section" data-reveal>
          <h2 id="formation-experience">Formations et expériences complémentaires</h2>
          <div className={styles.otherGrid}>
            {other.map((entry) => <Experience key={entry.id} entry={entry} />)}
          </div>
        </div>
      </section>
    </>
  )
}

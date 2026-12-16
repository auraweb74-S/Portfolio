import Image from 'next/image'
import Link from 'next/link'
import CvDownload from '@/Components/CvDownload/CvDownload'
import ProjectCard from '@/Components/ProjectCard/ProjectCard'
import { career } from '@/data/career'
import { primaryTechnologies, profile } from '@/data/profile'
import { publishedProjects } from '@/data/projects'
import { productionUrl } from '@/lib/seo'
import styles from './page.module.css'

const featuredProjects = publishedProjects.filter((project) => project.featured)
const careerHighlights = career.slice(0, 3)

export default function Home() {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.title,
    url: productionUrl?.href,
    sameAs: [profile.linkedIn, profile.github],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }}
      />
      <section className={styles.hero} aria-labelledby="identite">
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroContent}>
            <p className={`eyebrow ${styles.availability}`}>{profile.availability}</p>
            <h1 id="identite">{profile.name}<span aria-hidden="true">.</span></h1>
            <p className={styles.role}>
              Développeur Fullstack <span>JavaScript / TypeScript</span>
            </p>
            <p className={styles.lead}>
              Développeur web diplômé depuis 2022, formé à PHP et Symfony, je poursuis aujourd’hui
              ma spécialisation fullstack JavaScript et TypeScript. Mon parcours entrepreneurial et
              mon expérience du management industriel nourrissent mon approche du développement
              d’applications métier et de produits SaaS.
            </p>
            <div className="actions">
              <Link className="button button-primary" href="/projets" prefetch={false}>
                Voir mes réalisations <span aria-hidden="true">↗</span>
              </Link>
              <Link className="button" href="/contact" prefetch={false}>
                Me contacter <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className={styles.secondaryLinks}>
              <a href={profile.github}>GitHub <span aria-hidden="true">↗</span></a>
              <a href={profile.linkedIn}>LinkedIn <span aria-hidden="true">↗</span></a>
              <CvDownload className={styles.cvLink} />
            </div>
          </div>

          <figure className={`dark-surface ${styles.identityPanel}`}>
            <Image
              {...profile.portrait}
              alt={profile.portrait.alt}
              className={styles.portrait}
              sizes="(max-width: 400px) 90vw, (max-width: 760px) 352px, (max-width: 1230px) 29vw, 368px"
              loading="eager"
              fetchPriority="high"
            />
            <figcaption className={styles.location}>
              <span>{profile.location}</span>
              <span lang="en">{profile.internationalTitle}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.stack} aria-labelledby="technologies">
        <div className={`container ${styles.stackInner}`}>
          <h2 className="eyebrow" id="technologies">Technologies principales</h2>
          <ul role="list">
            {primaryTechnologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        </div>
      </section>

      <section className={styles.projects} aria-labelledby="selection">
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className="section-title" id="selection">Réalisations choisies</h2>
            <Link className="text-link" href="/projets">Toutes les réalisations <span aria-hidden="true">↗</span></Link>
          </div>
          <div className={styles.projectGrid}>
            {featuredProjects.map((project) => <ProjectCard key={project.slug} project={project} showCategory />)}
          </div>
        </div>
      </section>

      <section className={`dark-surface ${styles.career}`} aria-labelledby="apercu-parcours">
        <div className={`container ${styles.careerGrid}`}>
          <div>
            <h2 id="apercu-parcours" className="section-title">Mon parcours</h2>
            <p>Du management industriel au développement web, en passant par le freelance et la relation client.</p>
            <Link className="text-link" href="/parcours">Voir le parcours <span aria-hidden="true">↗</span></Link>
          </div>
          <ul className={styles.careerList} role="list">
            {careerHighlights.map(({ id, period, organization, role, highlight }) => (
              <li key={id}>
                <span>{period}</span>
                <div><strong>{highlight ?? role}</strong><p>{organization}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

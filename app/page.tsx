import Link from 'next/link'
import CvDownload from '@/Components/CvDownload/CvDownload'
import Icon from '@/Components/Portfolio/Icon'
import Portrait from '@/Components/Portfolio/Portrait'
import Visual from '@/Components/Portfolio/Visual'
import ProjectCard from '@/Components/ProjectCard/ProjectCard'
import { profile } from '@/data/profile'
import { featuredProjects } from '@/data/projects'
import { productionUrl } from '@/lib/seo'
import styles from './page.module.css'

const capabilities = [
  { href: '/a-propos?competence=symfony#competences', title: 'PHP et Symfony', detail: 'Modèle, API et règles métier', icon: 'layers' },
  { href: '/a-propos?competence=typescript#competences', title: 'JavaScript et TypeScript', detail: 'Interfaces et architecture', icon: 'terminal' },
  { href: '/parcours', title: 'Entreprise et management', detail: 'Prospection, cadrage et équipe', icon: 'people' },
] as const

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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }} />
      <section className={`${styles.hero} ${styles.heroAtelier} on-night`}>
        <div className={`wrap ${styles.heroGrid}`} data-reveal data-reveal-group>
          <div className={styles.heroCopy}>
            <div className={styles.heroTools}><p className={styles.availability}><i aria-hidden="true" />{profile.availability}</p></div>
            <h1>Développeur<br /> fullstack<span className="accent-dot" aria-hidden="true">.</span></h1>
            <p className={styles.heroSpecialties}><span>PHP / Symfony</span><span>JavaScript / TypeScript</span></p>
            <p className={styles.heroLead}>Développeur web diplômé depuis 2022, je poursuis ma spécialisation fullstack JavaScript et TypeScript. Mon parcours entrepreneurial et mon expérience du management industriel nourrissent mon approche des applications métier.</p>
            <div className="action-row">
              <Link prefetch={false} className="button primary" href="/projets">Explorer mes réalisations <Icon name="arrow" /></Link>
              <Link prefetch={false} className="button" href="/parcours">Mon parcours</Link>
              <CvDownload className="button" />
            </div>
          </div>
          <Portrait />
        </div>
      </section>
      <div className={styles.homeFacts}>
        <div className={`wrap ${styles.factGrid}`}>
          {capabilities.map(({ href, title, detail, icon }) => (
            <Link prefetch={false} key={href} href={href}><span className={styles.factIcon}><Icon name={icon} /></span><span><strong>{title}</strong><small>{detail}</small></span><Icon name="diagonal" /></Link>
          ))}
        </div>
      </div>
      <section className="wrap section" data-reveal>
        <header className="section-head">
          <div><p className="eyebrow">Portfolio</p><h2>Réalisations choisies</h2></div>
          <Link prefetch={false} className="text-link" href="/projets">Tout le catalogue <Icon name="arrow" /></Link>
        </header>
        <div className={styles.featuredGrid} data-reveal data-reveal-group>
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} compact={index > 0}
              sizes={index === 0 ? '(max-width: 720px) 90vw, (max-width: 1380px) 55vw, 752px' : undefined} />
          ))}
        </div>
      </section>
      <section className={`on-night ${styles.homeLab}`}>
        <div className={`wrap ${styles.homeLabGrid}`} data-reveal>
          <div>
            <p className="eyebrow">Systèmes et expérimentation</p><h2>Le Developer Lab</h2>
            <p>Un espace pour documenter mon poste de développement, des essais réseau et mes méthodes de vérification.</p>
            <Link prefetch={false} href="/developer-lab" className="button">Explorer le Lab <Icon name="arrow" /></Link>
          </div>
          <Visual artwork="circuit" title="Environnement Linux" />
        </div>
      </section>
    </>
  )
}

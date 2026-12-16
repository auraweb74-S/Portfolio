import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Icon from '@/Components/Portfolio/Icon'
import ProjectCard from '@/Components/ProjectCard/ProjectCard'
import Visual from '@/Components/Portfolio/Visual'
import { categories, findProject, projectTechnology, publishedProjects, statuses } from '@/data/projects'
import { pageMetadata } from '@/lib/seo'
import CaseFlow from './CaseFlow'
import RecipeDemo from './RecipeDemo'
import styles from './page.module.css'

type ProjectPageProps = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return publishedProjects.map(({ slug }) => ({ slug }))
}

function getProject(slug: string) {
  const project = findProject(slug)
  if (!project) notFound()
  return project
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  return pageMetadata(project.title, project.summary, `/projets/${slug}`)
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = getProject(slug)
  const { title, headline, summary, category, status, period, artwork, caption, coverImage, demo, github, flow, additionalFlow, evidence, architecture, limits, screenshots, projectPhases, designComparison } = project
  const related = project.related?.map(findProject).filter((entry) => entry !== undefined)
  const stack = project.technologies?.map(projectTechnology)
  const hasScreenshots = Boolean(screenshots?.length)
  const coverStyle = coverImage
    ? { '--cover-aspect-ratio': `${coverImage.width} / ${coverImage.height}` } as CSSProperties
    : undefined

  return (
    <article>
      <header className={styles.caseHero}>
        <div className={`wrap ${styles.caseGrid}${coverImage ? ` ${styles.caseGridWithCover}` : ''}`} style={coverStyle} data-reveal data-reveal-group>
          <div>
            <Link prefetch={false} className={`text-link ${styles.backLink}`} href="/projets"><Icon name="back" /> Toutes les réalisations</Link>
            <p className="eyebrow">{categories[category]} · {period ?? statuses[status]}{status === 'archive' && ' · Archive'}</p>
            <h1>{title}<span className="accent-dot" aria-hidden="true">.</span></h1>
            <p className={styles.caseLead}>{headline}</p><p>{summary}</p>
            {(demo || github || hasScreenshots) && (
              <div className={styles.caseActions}>
                {demo && <a className="button primary" href={demo}>Voir le site public <Icon name="diagonal" /></a>}
                {github && <a className="button primary" href={github}>Consulter le dépôt public <Icon name="diagonal" /></a>}
                {hasScreenshots && <a className="text-link" href="#captures">Voir les captures du projet <span aria-hidden="true">↓</span></a>}
              </div>
            )}
          </div>
          <Visual artwork={artwork} title={title} image={coverImage}
            caption={coverImage?.caption ?? caption} credit={coverImage?.credit}
            detail={Boolean(coverImage)} loading={coverImage ? 'eager' : undefined}
            sizes={coverImage ? '(max-width: 880px) 90vw, (max-width: 1380px) 51vw, 692px' : undefined} />
        </div>
      </header>

      {flow && (
        <section className={`wrap section ${styles.flowSection}`} data-reveal>
          <header className="section-head"><div><p className="eyebrow">Choix techniques et métier</p><h2>{flow.title}</h2></div></header>
          <p className="section-intro">{flow.intro}</p>
          <CaseFlow title={flow.title} nodes={flow.nodes} steps={flow.steps} />
          {additionalFlow && (
            <section className={styles.additionalFlow}>
              <h3>{additionalFlow.title}</h3>
              <p className="section-intro">{additionalFlow.intro}</p>
              <CaseFlow title={additionalFlow.title} nodes={additionalFlow.nodes} />
            </section>
          )}
        </section>
      )}

      {projectPhases && (
        <section className={`wrap section ${styles.projectPhases}`} data-reveal>
          <p className="eyebrow">Conception et suivi</p>
          <h2>Du besoin à la mise en ligne</h2>
          <ol className={styles.phaseList}>
            {projectPhases.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
          </ol>
        </section>
      )}

      {designComparison && (
        <section className="wrap section" data-reveal>
          <h2>Du wireframe au site développé</h2>
          <div className={styles.designComparison}>
            {([
              ['Wireframe original', designComparison.wireframe],
              ['Maquette Figma haute fidélité', designComparison.mockup],
              ['Interface développée', designComparison.final],
            ] as const).map(([label, image]) => (
              <div key={label}>
                <h3>{label}</h3>
                <Visual artwork={artwork} image={image} title={label} caption={image.caption} credit={image.credit} detail />
              </div>
            ))}
          </div>
        </section>
      )}

      {slug === 'les-petits-plats' && <RecipeDemo />}

      {(evidence || architecture || limits) && (
        <section className={styles.caseEvidence}>
          <div className={`wrap section ${styles.caseEvidenceGrid}`} data-reveal>
            {evidence && (
              <div>
                <p className="eyebrow">Conception et mise en œuvre</p><h2>{category === 'collectif' ? 'Mes contributions back-end' : 'Travail et décisions'}</h2>
                <ul className={styles.evidenceList} role="list">
                  {evidence.map(({ title, text, reference }) => (
                    <li key={title}><strong>{title}</strong><p>{text}</p>{reference && <small className={styles.reference}>{reference}</small>}</li>
                  ))}
                </ul>
              </div>
            )}
            <aside className={styles.evidenceAside} aria-label="Architecture et périmètre">
              <h2>{architecture ? 'Architecture' : 'Périmètre'}</h2>
              {architecture && <p>{architecture}</p>}
              {stack && <ul className="tags" role="list" aria-label="Technologies du projet">
                {stack.map(({ id, label, individual }) => <li key={id}>{label}{!individual && ' · Équipe'}</li>)}
              </ul>}
              {limits && <>{architecture && <h3>Périmètre et vérifications</h3>}<p>{limits}</p></>}
            </aside>
          </div>
        </section>
      )}

      {hasScreenshots && (
        <section className="wrap section" id="captures" aria-labelledby="titre-captures" data-reveal>
          <h2 id="titre-captures">Captures du projet</h2>
          {screenshots?.map(({ title, images }) => (
            <div className={styles.galleryGroup} key={title}>
              <h3>{title}</h3>
              <div className={styles.gallery}>
                {images.map((image) => (
                  <Visual key={image.src} artwork={artwork} image={image} title={image.caption}
                    caption={image.caption} credit={image.credit} detail
                    sizes="(max-width: 800px) 90vw, (max-width: 1380px) 44vw, 612px" />
                ))}
              </div>
            </div>
          ))}
        </section>
      )}

      {!!related?.length && (
        <section className={`wrap section ${styles.related}`} data-reveal>
          <h2>Deux autres problèmes techniques</h2>
          <div className={styles.catalogueGrid}>{related.map((entry) => <ProjectCard key={entry.slug} project={entry} compact />)}</div>
        </section>
      )}
    </article>
  )
}

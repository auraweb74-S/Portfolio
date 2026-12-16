import type { Metadata } from 'next'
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
  const { title, headline, summary, category, status, period, artwork, caption, demo, github, flow, additionalFlow, evidence, architecture, limits, screenshots } = project
  const related = project.related?.map(findProject).filter((entry) => entry !== undefined)
  const stack = project.technologies?.map(projectTechnology)

  return (
    <article>
      <header className={styles.caseHero}>
        <div className={`wrap ${styles.caseGrid}`} data-reveal data-reveal-group>
          <div>
            <Link prefetch={false} className={`text-link ${styles.backLink}`} href="/projets"><Icon name="back" /> Toutes les réalisations</Link>
            <p className="eyebrow">{categories[category]} · {period ?? statuses[status]}{status === 'archive' && ' · Archive'}</p>
            <h1>{title}<span className="accent-dot" aria-hidden="true">.</span></h1>
            <p className={styles.caseLead}>{headline}</p><p>{summary}</p>
            {demo && <a className="button primary" href={demo}>Voir le site public <Icon name="diagonal" /></a>}
            {github && <a className="button primary" href={github}>Consulter le dépôt public <Icon name="diagonal" /></a>}
          </div>
          <Visual artwork={artwork} title={title} caption={caption} />
        </div>
      </header>

      {flow && (
        <section className={`wrap section ${styles.flowSection}`} data-reveal>
          <header className="section-head"><div><p className="eyebrow">Choix techniques et métier</p><h2>{flow.title}</h2></div></header>
          <p className="section-intro">{flow.intro}</p>
          <CaseFlow nodes={flow.nodes} steps={flow.steps} />
          {additionalFlow && (
            <section className={styles.additionalFlow}>
              <h3>{additionalFlow.title}</h3>
              <p className="section-intro">{additionalFlow.intro}</p>
              <CaseFlow nodes={additionalFlow.nodes} />
            </section>
          )}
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

      {!!screenshots?.length && (
        <section className="wrap section" data-reveal>
          <h2>Captures du projet</h2>
          <div className={styles.gallery}>
            {screenshots.map((image) => (
              <Visual key={image.src} artwork={artwork} image={image} title={title} caption={image.credit ? `${image.caption} · ${image.credit}` : image.caption} />
            ))}
          </div>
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

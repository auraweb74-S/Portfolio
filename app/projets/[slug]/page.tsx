import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Tag from '@/Components/Tag/Tag'
import { categories, publishedProjects, statusLabels } from '@/data/projects'
import { pageMetadata } from '@/lib/seo'
import styles from './page.module.css'

type ProjectPageProps = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return publishedProjects.map(({ slug }) => ({ slug }))
}

function getProject(slug: string) {
  const project = publishedProjects.find((entry) => entry.slug === slug)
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
  const category = categories.find(({ id }) => id === project.category)

  const sections = [
    { title: 'Contexte', content: project.context },
    { title: 'Problématique', content: project.problem },
    { title: 'Objectifs', content: project.objectives },
    { title: 'Fonctionnalités', content: project.features },
    { title: 'Architecture', content: project.architecture },
    { title: 'Ma contribution', content: project.contribution },
    { title: 'Difficultés rencontrées', content: project.difficulties },
    { title: 'Solutions apportées', content: project.solutions },
    { title: 'Apprentissages', content: project.learnings },
    { title: 'Périmètre du projet', content: project.limitations },
    { title: 'Perspectives', content: project.nextSteps },
  ]

  return (
    <article className={styles.project}>
      <header className={`dark-surface ${styles.banner}`}>
        <div className="container">
          <Link className="text-link" href="/projets" prefetch={false}><span aria-hidden="true">←</span> Toutes les réalisations</Link>
          <div className={styles.projectMeta}>
            {category && <span className="eyebrow" lang="en">{category.label}</span>}
            <span className={styles.status}>{statusLabels[project.status]}</span>
            {project.period && <span>{project.period}</span>}
          </div>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
        </div>
      </header>

      <div className={`container ${styles.body}`}>
        <div className={styles.story}>
          {sections.map(({ title, content }) => {
            if (!content?.length) return null

            return (
              <section key={title}>
                <h2>{title}</h2>
                {typeof content === 'string' ? <p>{content}</p> : (
                  <ul className="prose-list">
                    {content.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
              </section>
            )
          })}
        </div>

        {(Boolean(project.technologies?.length) || project.demo || project.github) && (
          <aside className={styles.sidebar} aria-label="Technologies et liens du projet">
            {Boolean(project.technologies?.length) && (
              <section>
                <h2>Technologies</h2>
                <ul className="tags" role="list">
                  {project.technologies?.map((technology) => (
                    <li key={technology}><Tag>{technology}</Tag></li>
                  ))}
                </ul>
              </section>
            )}
            {(project.demo || project.github) && (
              <div className="actions">
                {project.demo && <a className="button button-primary" href={project.demo}>Visiter le site <span aria-hidden="true">↗</span></a>}
                {project.github && <a className="button" href={project.github}>Voir le dépôt GitHub <span aria-hidden="true">↗</span></a>}
              </div>
            )}
          </aside>
        )}

        {Boolean(project.screenshots?.length) && (
          <section className={styles.gallery}>
            <h2>Captures du projet</h2>
            {project.screenshots?.map(({ src, alt, width, height, caption, credit }) => (
              <figure key={src}>
                <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 850px) 90vw, 768px" />
                {(caption || credit) && (
                  <figcaption>
                    {caption && <span>{caption}</span>}
                    {credit && (
                      <span>
                        {credit.href ? <a href={credit.href}>{credit.text}</a> : credit.text}
                      </span>
                    )}
                  </figcaption>
                )}
              </figure>
            ))}
          </section>
        )}
      </div>
    </article>
  )
}

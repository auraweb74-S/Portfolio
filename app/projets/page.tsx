import Link from 'next/link'
import Icon from '@/Components/Portfolio/Icon'
import { ArtworkImage } from '@/Components/Portfolio/Visual'
import ProjectCard from '@/Components/ProjectCard/ProjectCard'
import { categories, projectTechnology, publishedProjects, statuses } from '@/data/projects'
import { normalizeSearch, technologies } from '@/data/technologies'
import { criteriaSearch, readCriteria } from '@/lib/catalogue'
import { pageMetadata } from '@/lib/seo'
import Catalogue from './Catalogue'
import styles from './page.module.css'

export const metadata = pageMetadata(
  'Réalisations',
  'Projets clients, applications collectives et projets de formation de Steve Saunier, avec études de cas et archives documentées.',
  '/projets',
)

const entries = publishedProjects.map((project) => {
  const tech = project.technologies?.map(projectTechnology) ?? []
  return {
    slug: project.slug,
    category: project.category,
    status: project.status,
    technologies: tech.map(({ id, individual }) => ({ id, individual })),
    corpus: normalizeSearch([project.title, project.headline, project.summary, project.architecture,
      ...tech.flatMap(({ id, label }) => [label, technologies[id]]),
      ...project.evidence?.flatMap(({ title, text }) => [title, text]) ?? [],
    ].join(' ')),
  }
})
const available = new Set(entries.flatMap(({ technologies }) => technologies.map(({ id }) => id)))
const techOptions = Object.entries(technologies)
  .filter(([id]) => available.has(id as keyof typeof technologies))
  .map(([value, label]) => ({ value, label }))
  .sort((a, b) => a.label.localeCompare(b.label, 'fr'))

function options(values: Record<string, string>) {
  return Object.entries(values).map(([value, label]) => ({ value, label }))
}

export default async function Projects({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const raw = await searchParams
  const query = new URLSearchParams()
  for (const [key, value] of Object.entries(raw)) {
    if (typeof value === 'string') query.set(key, value)
    else if (value?.length) query.set(key, value[0])
  }
  const criteria = readCriteria(query)
  const tech = criteria.tech
  const optionsWithRequestedTech = tech && !available.has(tech)
    ? [...techOptions, { value: tech, label: technologies[tech] }]
    : techOptions

  return (
    <>
      <header className={`subhero ${styles.catalogueHero}`}>
        <div className={`wrap ${styles.subheroGrid}`} data-reveal data-reveal-group>
          <div id="engineering">
            <p className="eyebrow">Projets clients, collectifs et formation</p><h1>Réalisations<span className="accent-dot" aria-hidden="true">.</span></h1>
            <p>Explorez les applications et leurs décisions techniques. Les projets historiques sont regroupés par contexte.</p>
          </div>
          <div className={styles.catalogueMotif}><ArtworkImage artwork="recipes" /></div>
        </div>
      </header>
      <Catalogue initialSearch={criteriaSearch(criteria)} tech={optionsWithRequestedTech} categories={options(categories)} statuses={options(statuses)}
        entries={entries.map((entry, index) => ({ ...entry, card: <ProjectCard project={publishedProjects[index]} /> }))}
      />
      <div id="lab" className={`wrap ${styles.labLink}`}>
        <Link prefetch={false} className="text-link" href="/developer-lab">Explorer le Developer Lab <Icon name="arrow" /></Link>
      </div>
    </>
  )
}

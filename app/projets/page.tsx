import ProjectCard from '@/Components/ProjectCard/ProjectCard'
import { categories, publishedProjects } from '@/data/projects'
import { pageMetadata } from '@/lib/seo'
import styles from './page.module.css'

export const metadata = pageMetadata(
  'Réalisations',
  'Projets clients, applications web et expérimentations sur Linux, les réseaux et l’automatisation.',
  '/projets',
)

export default function Projects() {
  return (
    <div className="container">
      <header className="page-intro">
        <h1>Réalisations</h1>
        <p className="page-lead">Sites livrés, applications de formation et expérimentations techniques.</p>
        <nav className={styles.categoryNav} aria-label="Univers des réalisations">
          <ul role="list">
            {categories.map(({ id, label }) => (
              <li key={id}><a href={`#${id}`} lang="en">{label} <span aria-hidden="true">↓</span></a></li>
            ))}
          </ul>
        </nav>
      </header>

      <div className={styles.categories}>
        {categories.map(({ id, label, description }) => {
          const projects = publishedProjects.filter((project) => project.category === id)

          return (
            <section className={styles.category} key={id} id={id} aria-labelledby={`${id}-heading`}>
              <div className={styles.sectionHeader}>
                <h2 className="section-title" id={`${id}-heading`} lang="en">{label}</h2>
                <p>{description}</p>
              </div>
              <div className={styles.grid}>
                {projects.map((project) => (
                  <ProjectCard key={project.slug} project={project} horizontal={projects.length === 1} />
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}

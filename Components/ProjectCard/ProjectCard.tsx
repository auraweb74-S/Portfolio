import Link from 'next/link'
import Icon from '@/Components/Portfolio/Icon'
import Visual from '@/Components/Portfolio/Visual'
import { categories, projectTechnology, statuses, type PublishedProject } from '@/data/projects'
import styles from './ProjectCard.module.css'

export default function ProjectCard({ project, compact = false }: { project: PublishedProject; compact?: boolean }) {
  const screenshot = project.screenshots?.[0]
  return (
    <article className={`${styles.projectCard}${compact ? ` ${styles.compact}` : ''}`}>
      <Visual artwork={project.artwork} image={screenshot} title={project.title} caption={screenshot?.caption} />
      <div className={styles.projectCopy}>
        <div className={styles.projectMeta}>
          <span>{categories[project.category]} · {project.year ?? statuses[project.status]}</span>
          {project.status === 'archive' && <span className={styles.archiveLabel}>{statuses.archive}</span>}
        </div>
        <h3><Link className={styles.cardTitle} href={`/projets/${project.slug}`} prefetch={false}>{project.title}<Icon name="diagonal" /></Link></h3>
        <p>{compact ? project.headline : project.summary}</p>
        {!!project.technologies?.length && (
          <ul className="tags" role="list" aria-label="Technologies du projet">
            {project.technologies.slice(0, 3).map(projectTechnology).map(({ id, label }) => <li key={id}>{label}</li>)}
          </ul>
        )}
      </div>
    </article>
  )
}

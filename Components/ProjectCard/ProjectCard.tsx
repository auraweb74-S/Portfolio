import Image from 'next/image'
import Link from 'next/link'
import Tag from '@/Components/Tag/Tag'
import { categories, statusLabels, type PublishedProject } from '@/data/projects'
import ProjectIllustration from './ProjectIllustration'
import styles from './ProjectCard.module.css'

export default function ProjectCard({
  project,
  showCategory = false,
  horizontal = false,
}: {
  project: PublishedProject
  showCategory?: boolean
  horizontal?: boolean
}) {
  const screenshot = project.screenshots?.[0]
  const thumbnail = screenshot?.thumbnail ?? screenshot
  const imageSizes = horizontal
    ? '(max-width: 760px) 90vw, (max-width: 1475px) 42vw, 615px'
    : showCategory
      ? '(max-width: 540px) 90vw, (max-width: 760px) 45vw, (max-width: 1475px) 31vw, 432px'
      : '(max-width: 1020px) 90vw, (max-width: 1475px) 45vw, 655px'
  const category = categories.find(({ id }) => id === project.category)

  return (
    <article className={`${styles.card} ${horizontal && (screenshot || project.artwork) ? styles.horizontal : ''}`}>
      {screenshot && thumbnail ? (
        <Image
          src={thumbnail.src}
          alt={screenshot.alt}
          width={thumbnail.width}
          height={thumbnail.height}
          className={`${styles.cover} ${styles.screenshot}`}
          sizes={imageSizes}
        />
      ) : project.artwork && (
        <ProjectIllustration artwork={project.artwork} />
      )}
      <div className={styles.content}>
        <p className={styles.label}>
          {showCategory && category
            ? <span lang="en">{category.label}</span>
            : statusLabels[project.status]}
        </p>
        <h3><Link href={`/projets/${project.slug}`} prefetch={false}>{project.title}</Link></h3>
        <p className={styles.summary}>{project.summary}</p>
        {Boolean(project.technologies?.length) && (
          <ul className="tags" role="list" aria-label="Technologies">
            {project.technologies?.slice(0, 3).map((technology) => (
              <li key={technology}><Tag>{technology}</Tag></li>
            ))}
          </ul>
        )}
        <span className={styles.arrow} aria-hidden="true">↗</span>
      </div>
    </article>
  )
}

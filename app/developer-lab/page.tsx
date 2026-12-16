import Link from 'next/link'
import Icon from '@/Components/Portfolio/Icon'
import Visual, { ArtworkImage } from '@/Components/Portfolio/Visual'
import { labNotes } from '@/data/lab'
import { pageMetadata } from '@/lib/seo'
import styles from './page.module.css'

export const metadata = pageMetadata(
  'Developer Lab',
  'Notes de terrain sur Linux, Raspberry Pi, Tailscale, le dépannage et le développement assisté par IA.',
  '/developer-lab',
)

export default function DeveloperLab() {
  return (
    <>
      <header className={`on-night ${styles.labHero}`}>
        <div className={`wrap ${styles.labHeroGrid}`} data-reveal data-reveal-group>
          <div>
            <p className="eyebrow">Systèmes, réseau et expérimentation</p>
            <h1>Developer<br /> Lab<span className="accent-dot" aria-hidden="true">.</span></h1>
            <p>Un carnet de pratique pour garder la trace d’un essai, d’une observation et de ce qu’il reste à vérifier.</p>
          </div>
          <figure className={styles.labBanner}><ArtworkImage artwork="network" /><figcaption>Illustration réseau</figcaption></figure>
        </div>
      </header>
      <section className={`on-night ${styles.labBody}`} aria-label="Notes du laboratoire">
        <div className={`wrap section ${styles.labGrid}`}>
          {labNotes.map(({ slug, artwork, area, status, title, summary, observations, perspective, image, commands, project }, index) => (
            <article id={slug} tabIndex={-1} data-reveal key={slug} className={`${styles.labCard}${index === 0 ? ` ${styles.labFeature}` : ''}`}>
              <Visual artwork={artwork} image={image} title={title} caption={image?.caption} />
              <div className={styles.labCopy}>
                <p className={styles.labMeta}>{area} <span>·</span> {status}</p>
                <h2>{title}</h2><p>{summary}</p>
                {commands && <div className={styles.commandBlock}><p>Commandes de relevé</p><pre><code>{commands}</code></pre></div>}
                <details>
                  <summary>Observations et perspectives</summary>
                  <p>{observations}</p><p className={styles.labNeed}><strong>À approfondir.</strong> {perspective}</p>
                </details>
                {project && <Link prefetch={false} className="small-link" href={`/projets/${project.slug}`}>{project.label} <Icon name="arrow" /></Link>}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

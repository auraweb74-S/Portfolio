'use client'

import Link from 'next/link'
import { useState } from 'react'
import Icon from '@/Components/Portfolio/Icon'
import type { Artwork } from '@/data/projects'
import type { TechnologyId } from '@/data/technologies'
import { catalogueFromSkill } from '@/lib/catalogue'
import styles from './page.module.css'

type Skill = {
  id: TechnologyId
  label: string
  summary: string
  projects: { slug: string; title: string; headline: string; artwork: Artwork }[]
}

const swatches: Partial<Record<Artwork, string>> = {
  mohair: styles.swatchMohair, ochre: styles.swatchOchre, iris: styles.swatchIris,
  recipes: styles.swatchRecipes, violet: styles.swatchViolet, sage: styles.swatchSage,
}

export default function SkillExplorer({ groups, initialSkill }: {
  groups: { title: string; skills: Skill[] }[]
  initialSkill: TechnologyId | ''
}) {
  const skills = groups.flatMap(({ skills }) => skills)
  const [selected, setSelected] = useState(initialSkill)
  const active = skills.find(({ id }) => id === selected) ?? skills[0]

  return (
    <>
      <div className={styles.skillControls}>
        {groups.map(({ title, skills }) => (
          <fieldset className={styles.skillGroup} key={title}>
            <legend>{title}</legend>
            <div className={styles.skillButtons}>
              {skills.map(({ id, label }) => (
                <button type="button" className={styles.skillButton} key={id} aria-controls="realisations-associees" aria-pressed={id === active.id} onClick={() => setSelected(id)}>{label}</button>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <section className={styles.skillEvidence} id="realisations-associees" aria-label="Compétence sélectionnée">
        <p className="eyebrow">{active.projects.length ? 'Applications concrètes' : 'Pratique antérieure'}</p>
        <h3 aria-live="polite">{active.label}</h3>
        <p>{active.summary}</p>
        {active.projects.length > 0 && (
          <>
            <ul className={styles.skillProjects} role="list">
              {active.projects.map(({ slug, title, headline, artwork }) => (
                <li key={slug}>
                  <Link prefetch={false} className={styles.skillProjectButton} href={`/projets/${slug}`}>
                    <span className={`${styles.projectSwatch} ${swatches[artwork] ?? ''}`} aria-hidden="true" />
                    <span><strong>{title}</strong><small>{headline}</small></span><Icon name="diagonal" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link prefetch={false} className="text-link" href={catalogueFromSkill(active.id)}>Voir les projets associés dans le catalogue <Icon name="arrow" /></Link>
          </>
        )}
      </section>
      <noscript>
        <ul className="prose-list">
          {skills.map(({ id, label, projects }) => <li key={id}>{projects.length ? <a href={catalogueFromSkill(id)}>{label} dans le catalogue</a> : <span>{label} · pratique antérieure</span>}</li>)}
        </ul>
      </noscript>
    </>
  )
}

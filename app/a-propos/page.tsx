import Link from 'next/link'
import Tag from '@/Components/Tag/Tag'
import { languages, primaryTechnologies, skillGroups } from '@/data/profile'
import { pageMetadata } from '@/lib/seo'
import styles from './page.module.css'

export const metadata = pageMetadata(
  'À propos',
  'Compétences, langues et engagements de Steve Saunier, développeur web à Annecy et Genève.',
  '/a-propos',
)

export default function AboutPage() {
  return (
    <div className="container">
      <header className="page-intro">
        <h1>À propos</h1>
        <p className="page-lead">Développeur web, avec un parcours de freelance et de management industriel.</p>
      </header>

      <div className={styles.layout}>
        <section className={styles.bio} aria-labelledby="travail">
          <h2 id="travail">Comment je travaille</h2>
          <p>
            Le management en production m’a appris à comprendre les contraintes d’un métier et à tenir compte du quotidien
            des équipes. Mon activité indépendante m’a permis d’explorer la prospection, l’analyse des besoins,
            le cadrage des prestations et les contraintes économiques d’un projet.
            C’est ce lien entre les usages, les besoins métier et la technique qui m’intéresse dans le développement logiciel.
          </p>
          <p>
            Ma curiosité pour les sciences et la logique m’a amené à explorer les systèmes et les réseaux. J’aime comprendre
            les outils que j’utilise, du poste Linux à la persistance des données, et confronter ce que j’apprends à la pratique.
          </p>
          <Link className="text-link" href="/projets#lab">Explorer le Developer Lab <span aria-hidden="true">↗</span></Link>
        </section>

        <aside className={styles.languages} aria-labelledby="langues">
          <h2 id="langues">Langues</h2>
          <dl>
            {languages.map(({ name, level }) => (
              <div key={name}><dt>{name}</dt><dd>{level}</dd></div>
            ))}
          </dl>
        </aside>

        <section className={styles.skills} aria-labelledby="competences">
          <h2 id="competences">Compétences</h2>
          <p className={styles.primary}>Stack principale <strong>{primaryTechnologies.join(' · ')}</strong></p>
          <div className={styles.skillGrid}>
            {skillGroups.map(({ title, skills }) => (
              <div className={styles.skillGroup} key={title}>
                <h3>{title}</h3>
                <ul className="tags" role="list">
                  {skills.map((skill) => <li key={skill}><Tag>{skill}</Tag></li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.personal} aria-labelledby="engagements">
          <h2 id="engagements">Engagements citoyens</h2>
          <p>Conseiller syndical de copropriété et délégué des parents d’élèves.</p>
        </section>
        <section className={styles.personal} aria-labelledby="interets">
          <h2 id="interets">Centres d’intérêt</h2>
          <p>Badminton, tai-chi, sciences, informatique et culture japonaise.</p>
        </section>
      </div>
    </div>
  )
}

import Link from 'next/link'
import Icon from '@/Components/Portfolio/Icon'
import Portrait from '@/Components/Portfolio/Portrait'
import { languages } from '@/data/profile'
import { projectTechnology, publishedProjects } from '@/data/projects'
import { relatedTools, skillGroups } from '@/data/skills'
import { technologies, technologyId } from '@/data/technologies'
import { pageMetadata } from '@/lib/seo'
import SkillExplorer from './SkillExplorer'
import styles from './page.module.css'

export const metadata = pageMetadata(
  'À propos',
  'Compétences, langues et engagements de Steve Saunier, développeur web à Annecy et Genève.',
  '/a-propos',
)

const groups = skillGroups.map(({ title, skills }) => ({
  title,
  skills: skills.map((skill) => ({
    ...skill,
    projects: publishedProjects
      .filter(({ technologies }) => technologies?.map(projectTechnology).some(({ id, individual }) => id === skill.id && individual))
      .map(({ slug, title, headline, artwork }) => ({ slug, title, headline, artwork })),
  })),
}))

export default async function AboutPage({ searchParams }: {
  searchParams: Promise<{ competence?: string | string[] }>
}) {
  const { competence } = await searchParams
  const initialSkill = technologyId(typeof competence === 'string' ? competence : null)
  return (
    <>
      <header className={styles.aboutEdition}>
        <div className={`wrap ${styles.aboutEditionGrid}`} data-reveal data-reveal-group>
          <div className={styles.aboutEditionCopy}>
            <p className="eyebrow">Profil professionnel</p>
            <h1>À propos<span className="accent-dot" aria-hidden="true">.</span></h1>
            <p className={styles.editorialLine}>Comprendre les usages,<br /> puis construire la solution.</p>
            <p>Développeur web diplômé depuis 2022, je poursuis ma spécialisation fullstack JavaScript et TypeScript. Le management industriel et la relation client ont aiguisé mon intérêt pour les applications métier.</p>
            <p className={styles.aboutLang}>Français langue maternelle · Anglais C1</p>
          </div>
          <Portrait />
        </div>
      </header>

      <section className={`wrap section ${styles.skillsEdition}`} id="competences" data-reveal>
        <header className="section-head">
          <div><p className="eyebrow">Technique et usages</p><h2>Des compétences aux projets</h2><p className="section-intro">Choisissez une compétence pour retrouver les décisions et les réalisations associées.</p></div>
        </header>
        <SkillExplorer key={initialSkill} groups={groups} initialSkill={initialSkill} />
        <p className={styles.tools}>Autres outils et pratiques abordés dans mon parcours</p>
        <ul className="tags" role="list">{relatedTools.map((id) => <li key={id}>{technologies[id]}</li>)}</ul>
      </section>

      <section className={styles.aboutMethod}>
        <div className={`wrap section ${styles.methodGrid}`} data-reveal>
          <div><p className="eyebrow">Ma manière de travailler</p><h2>Partir des contraintes du métier</h2></div>
          <div>
            <p>Le management en production m’a appris à comprendre les contraintes d’un métier et à tenir compte du quotidien des équipes. Chez Aura Web, j’ai abordé la prospection, l’analyse des besoins, le cadrage des prestations et les contraintes économiques d’un projet.</p>
            <p>En développement, je m’attache à justifier les choix et à vérifier le résultat. Cette méthode guide autant mes projets que mes expérimentations, du poste Linux à la persistance des données.</p>
            <Link prefetch={false} className="text-link" href="/developer-lab">Voir mes méthodes dans le Lab <Icon name="arrow" /></Link>
          </div>
        </div>
      </section>

      <div className={`wrap section ${styles.moreAbout}`} data-reveal>
        <section>
          <h2>Langues</h2>
          <dl>{languages.map(({ name, level }) => <div key={name}><dt>{name}</dt><dd>{level}</dd></div>)}</dl>
        </section>
        <section><h2>Engagements citoyens</h2><p>Conseiller syndical de copropriété et délégué des parents d’élèves.</p></section>
        <section><h2>Centres d’intérêt</h2><p>Badminton, tai-chi, sciences, informatique et culture japonaise.</p></section>
      </div>
    </>
  )
}

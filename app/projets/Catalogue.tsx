'use client'

import Link from 'next/link'
import { useRef, useSyncExternalStore, type MouseEvent, type ReactNode } from 'react'
import Icon from '@/Components/Portfolio/Icon'
import { criteriaSearch, matchesCriteria, readCriteria, type CatalogueEntry, type Criteria } from '@/lib/catalogue'
import { normalizeSearch } from '@/data/technologies'
import styles from './page.module.css'

type Option = { value: string; label: string }
type Entry = CatalogueEntry & { slug: string; card: ReactNode }
const catalogueEvent = 'portfolio-catalogue-change'

function subscribe(update: () => void) {
  const events = ['popstate', catalogueEvent]
  events.forEach((name) => window.addEventListener(name, update))
  return () => events.forEach((name) => window.removeEventListener(name, update))
}

function readLocation() { return window.location.search }

export default function Catalogue({ initialSearch, entries, tech, categories, statuses }: {
  initialSearch: string
  entries: Entry[]
  tech: Option[]
  categories: Option[]
  statuses: Option[]
}) {
  const search = useSyncExternalStore(subscribe, readLocation, () => initialSearch)
  const criteria = readCriteria(new URLSearchParams(search))
  const editingQuery = useRef(false)
  const searchInput = useRef<HTMLInputElement>(null)
  const terms = normalizeSearch(criteria.query).split(/\s+/).filter(Boolean)
  const projects = entries.filter((entry) => matchesCriteria(entry, criteria, terms))

  // Une session de saisie occupe une entrée d’historique, chaque choix de filtre en crée une nouvelle.
  function update(patch: Partial<Criteria>, replace = false) {
    const current = readLocation()
    const next = criteriaSearch({ ...readCriteria(new URLSearchParams(current)), ...patch })
    if (next === current) return
    const href = `/projets${next}`
    if (replace) window.history.replaceState(null, '', href)
    else window.history.pushState(null, '', href)
    window.dispatchEvent(new Event(catalogueEvent))
  }

  function reset(event: MouseEvent<HTMLAnchorElement>) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    editingQuery.current = false
    update({ query: '', tech: '', categorie: '', statut: '', apport: '' })
    searchInput.current?.focus()
  }

  const fields = [
    { name: 'tech', label: 'Technologie', all: 'Toutes les technologies', choices: tech },
    { name: 'categorie', label: 'Catégorie', all: 'Toutes les catégories', choices: categories },
    { name: 'statut', label: 'Statut', all: 'Tous les statuts', choices: statuses },
  ] as const

  return (
    <section className={`wrap ${styles.catalogueSection}`} id="professional" aria-label="Catalogue et filtres">
      <form className={styles.filters} action="/projets" method="get" role="search" aria-label="Rechercher dans les réalisations" onSubmit={(event) => {
        event.preventDefault()
        editingQuery.current = false
      }}>
        <div className={`${styles.filterField} ${styles.search}`}>
          <label htmlFor="project-query">Recherche</label>
          <div className={styles.searchInput}>
            <button type="submit" className={styles.searchSubmit} aria-label="Appliquer la recherche"><Icon name="search" /></button>
            <input id="project-query" ref={searchInput} type="search" name="query" maxLength={120} value={criteria.query} placeholder="Projet, technologie ou sujet…" onChange={(event) => {
              update({ query: event.target.value }, editingQuery.current)
              editingQuery.current = true
            }} onBlur={() => { editingQuery.current = false }} />
          </div>
        </div>
        {fields.map(({ name, label, all, choices }) => (
          <label className={styles.filterField} key={name}>{label}
            <select name={name} value={criteria[name]} onChange={(event) => {
              editingQuery.current = false
              update({ [name]: event.target.value })
            }}>
              <option value="">{all}</option>
              {choices.map(({ value, label: option }) => <option key={value} value={value}>{option}</option>)}
            </select>
          </label>
        ))}
        {criteria.apport && <input type="hidden" name="apport" value={criteria.apport} />}
        <Link prefetch={false} className={`button ${styles.resetFilters}`} href="/projets" onClick={reset}>Réinitialiser</Link>
      </form>
      <div className={styles.resultHead}>
        <h2>Projets</h2>
        <p role="status">{projects.length} {projects.length === 1 ? 'projet affiché' : 'projets affichés'}</p>
      </div>
      {criteria.apport && <p className={styles.scope}>Filtre actif · Contributions personnelles liées à la compétence</p>}
      <div className={styles.catalogueGrid}>
        {projects.map(({ slug, card }) => <div className={styles.resultCard} key={slug}>{card}</div>)}
        {!projects.length && (
          <div className={styles.emptyState}>
            <h3>Aucun projet trouvé</h3>
            <p>Modifiez votre recherche ou retirez un filtre.</p>
            <Link prefetch={false} className="button primary" href="/projets" onClick={reset}>Réinitialiser la recherche</Link>
          </div>
        )}
      </div>
    </section>
  )
}

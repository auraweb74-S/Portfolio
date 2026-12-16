import { categories, statuses, type Category, type Status } from '@/data/catalogue-options'
import { normalizeSearch, technologies, technologyId, type TechnologyId } from '@/data/technologies'

export type Criteria = {
  query: string
  tech: TechnologyId | ''
  categorie: Category | ''
  statut: Status | ''
  apport: 'personnel' | ''
}

export type CatalogueEntry = {
  corpus: string
  category: Category
  status: Status
  technologies: { id: TechnologyId; individual: boolean }[]
}

export function readCriteria(params: URLSearchParams): Criteria {
  const category = normalizeSearch(params.get('categorie') ?? '')
  const status = normalizeSearch(params.get('statut') ?? '')
  return {
    query: (params.get('query') ?? '').slice(0, 120),
    tech: technologyId(params.get('tech')),
    categorie: Object.hasOwn(categories, category) ? category as Category : '',
    statut: Object.hasOwn(statuses, status) ? status as Status : '',
    apport: params.get('apport') === 'personnel' ? 'personnel' : '',
  }
}

export function criteriaSearch(criteria: Criteria) {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(criteria)) {
    if (value) params.set(key, value)
  }
  return params.size ? `?${params}` : ''
}

export function catalogueFromSkill(tech: TechnologyId) {
  const params = new URLSearchParams({ tech, apport: 'personnel' })
  return `/projets?${params}`
}

export function matchesCriteria(entry: CatalogueEntry, criteria: Criteria, terms: string[]) {
  const scope = criteria.apport ? entry.technologies.filter(({ individual }) => individual) : entry.technologies
  const corpus = criteria.apport
    ? `${entry.corpus} ${scope.map(({ id }) => normalizeSearch(technologies[id])).join(' ')}`
    : entry.corpus
  return (!criteria.categorie || entry.category === criteria.categorie)
    && (!criteria.statut || entry.status === criteria.statut)
    && (!criteria.tech || scope.some(({ id }) => id === criteria.tech))
    && terms.every((term) => corpus.includes(term))
}

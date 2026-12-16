import { normalizeSearch } from '@/data/technologies'

export const filterLabels = { ingredient: 'Ingrédient', appliance: 'Appareil', utensil: 'Ustensile' } as const
export type Filter = keyof typeof filterLabels
export type RecipeTag = { filter: Filter; value: string }

type Recipe = {
  title: string
  description: string
  ingredient: string[]
  appliance: string[]
  utensil: string[]
}

const recipes: Recipe[] = [
  { title: 'Velouté de courge', description: 'Un velouté doux au cumin.', ingredient: ['Courge', 'Crème', 'Cumin'], appliance: ['Mixeur'], utensil: ['Casserole', 'Louche'] },
  { title: 'Tarte fine aux pommes', description: 'Une tarte chaude au miel de fleurs.', ingredient: ['Pomme', 'Miel', 'Pâte feuilletée'], appliance: ['Four'], utensil: ['Plaque', 'Couteau'] },
  { title: 'Crème de pommes', description: 'Une compote à la cannelle, mixée avec de la crème.', ingredient: ['Pomme', 'Crème', 'Cannelle'], appliance: ['Mixeur'], utensil: ['Casserole', 'Cuillère'] },
  { title: 'Pois chiches aux herbes', description: 'Une salade froide au citron.', ingredient: ['Pois chiches', 'Citron', 'Persil'], appliance: ['Plaque de cuisson'], utensil: ['Casserole', 'Saladier'] },
  { title: 'Courge rôtie', description: 'Des quartiers de courge fondants avec du cumin.', ingredient: ['Courge', 'Cumin', 'Citron'], appliance: ['Four'], utensil: ['Plaque', 'Couteau'] },
  { title: 'Smoothie pomme et citron', description: 'Une boisson fraîche aux fruits.', ingredient: ['Pomme', 'Citron', 'Miel'], appliance: ['Mixeur'], utensil: ['Couteau', 'Verre'] },
]

const filterKeys = Object.keys(filterLabels) as Filter[]

/** Dérive résultats et suggestions du même ensemble, sans état intermédiaire. */
export function exploreRecipes(query: string, tags: RecipeTag[]) {
  const text = normalizeSearch(query).replace(/\s+/g, ' ')
  const results = recipes.filter((recipe) => {
    const corpus = normalizeSearch([recipe.title, recipe.description, ...recipe.ingredient].join(' '))
    return (text.length < 3 || corpus.includes(text))
      && tags.every(({ filter, value }) => recipe[filter].includes(value))
  })
  const suggestions = filterKeys.map((filter) => ({
    filter,
    values: [...new Set(results.flatMap((recipe) => recipe[filter]))]
      .filter((value) => !tags.some((tag) => tag.filter === filter && tag.value === value))
      .sort((a, b) => a.localeCompare(b, 'fr')),
  }))
  return { results, suggestions }
}

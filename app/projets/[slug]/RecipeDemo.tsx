'use client'

import { useState } from 'react'
import Icon from '@/Components/Portfolio/Icon'
import { exploreRecipes, filterLabels, type RecipeTag } from './recipes'
import styles from './page.module.css'

export default function RecipeDemo() {
  const [text, setText] = useState('')
  const [tags, setTags] = useState<RecipeTag[]>([])
  const { results, suggestions } = exploreRecipes(text, tags)

  return (
    <section className={`wrap section ${styles.recipeDemo}`} aria-labelledby="demo-recettes" data-reveal>
      <p className="eyebrow">Démonstration · Recettes fictives</p>
      <h2 id="demo-recettes">Essayer les filtres de recettes</h2>
      <p className="section-intro" id="recipe-help">La recherche s’active à trois caractères. Ajoutez plusieurs tags et observez les suggestions recalculées à partir des recettes restantes.</p>
      <div className={styles.recipeControls}>
        <label>Rechercher une recette<input type="search" value={text} onChange={(event) => setText(event.target.value)} aria-describedby="recipe-help" placeholder="Exemple · pomme" /></label>
        {suggestions.map(({ filter, values }) => (
          <label key={filter}>{filterLabels[filter]}
            <select value="" onChange={(event) => {
              if (event.target.value) setTags([...tags, { filter, value: event.target.value }])
            }}>
              <option value="">{values.length ? 'Ajouter un tag' : 'Aucune suggestion'}</option>
              {values.map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
          </label>
        ))}
      </div>
      {tags.length > 0 && (
        <ul className={styles.recipeTags} role="list" aria-label="Critères actifs">
          {tags.map(({ filter, value }, position) => (
            <li key={`${filter}-${value}`}>
              <button type="button" className="button" aria-label={`Retirer ${value}, ${filterLabels[filter]}`} onClick={(event) => {
                const controls = event.currentTarget.closest('section')?.querySelector('input')
                setTags(tags.filter((_, index) => index !== position))
                controls?.focus()
              }}>{value} <Icon name="close" /></button>
            </li>
          ))}
        </ul>
      )}
      <div className={styles.recipeSummary}>
        <p role="status">{results.length} {results.length === 1 ? 'recette' : 'recettes'}</p>
        <button type="button" className="button" onClick={() => { setText(''); setTags([]) }}>Réinitialiser la démo</button>
      </div>
      {results.length ? (
        <ul className={styles.recipeGrid} role="list">
          {results.map(({ title, description, ingredient }) => <li key={title}><h3>{title}</h3><p>{description}</p><small>{ingredient.join(' · ')}</small></li>)}
        </ul>
      ) : <p>Aucune recette ne correspond à ces critères.</p>}
    </section>
  )
}

import type { MetadataRoute } from 'next'
import { navigation } from '@/data/profile'
import { publishedProjects } from '@/data/projects'
import { indexable, productionUrl } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable || !productionUrl) return []

  const paths = [
    ...navigation.map(({ href }) => href),
    ...publishedProjects.map(({ slug }) => `/projets/${slug}`),
  ]

  return paths.map((path) => ({ url: new URL(path, productionUrl).href }))
}

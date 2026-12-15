import type { Metadata } from 'next'
import { profile } from '@/data/profile'

function readProductionUrl(value: string | undefined) {
  if (!value) return undefined

  try {
    const url = new URL(value)
    if (url.protocol === 'https:' && url.pathname === '/' && !url.search && !url.hash && !url.username && !url.password) {
      return url
    }
  } catch {
    // Une URL mal formée garde la prévisualisation hors index.
  }
}

export const productionUrl = readProductionUrl(process.env.PORTFOLIO_URL)
export const indexable = Boolean(productionUrl && process.env.PORTFOLIO_INDEXABLE === 'true')

export const siteDescription = 'Steve Saunier, développeur fullstack JavaScript / TypeScript à Annecy et Genève. Réalisations, parcours et recherche de stage conventionné.'

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = productionUrl ? new URL(path, productionUrl) : undefined
  const image = productionUrl
    ? {
        url: new URL('/carte-sociale', productionUrl),
        width: 1200,
        height: 630,
        alt: `${profile.name} — ${profile.title}`,
      }
    : undefined

  return {
    title,
    description,
    alternates: indexable && url ? { canonical: url } : undefined,
    openGraph: {
      title,
      description,
      siteName: profile.name,
      type: 'website',
      locale: 'fr_FR',
      url,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: image ? [{ url: image.url, alt: image.alt }] : undefined,
    },
  }
}

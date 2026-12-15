import type { MetadataRoute } from 'next'
import { indexable, productionUrl } from '@/lib/seo'

export default function robots(): MetadataRoute.Robots {
  if (!indexable || !productionUrl) {
    return { rules: { userAgent: '*', disallow: '/' } }
  }

  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', productionUrl).href,
  }
}

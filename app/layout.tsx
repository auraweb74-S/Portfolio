import type { Metadata } from 'next'
import localFont from 'next/font/local'
import type { ReactNode } from 'react'
import Navigation from '@/Components/Navigation/Navigation'
import Footer from '@/Components/Footer/Footer'
import { profile } from '@/data/profile'
import { indexable, pageMetadata, productionUrl, siteDescription } from '@/lib/seo'
import PageEffects from '@/Components/Portfolio/PageEffects'
import { themeScript } from '@/lib/theme'
import './globals.css'

const inter = localFont({
  src: './fonts/inter-latin.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  ...pageMetadata(`${profile.name} — ${profile.title}`, siteDescription, '/'),
  title: {
    default: `${profile.name} — ${profile.title}`,
    template: `%s | ${profile.name}`,
  },
  metadataBase: productionUrl,
  robots: { index: indexable, follow: indexable },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={inter.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a className="skip" href="#contenu">Aller au contenu</a>
        <Navigation name={profile.name} />
        <main id="contenu" tabIndex={-1}>
          {children}
          <PageEffects />
        </main>
        <Footer />
      </body>
    </html>
  )
}

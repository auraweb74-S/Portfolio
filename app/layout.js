import { Inter, Poppins } from 'next/font/google'
import "./globals.css"
import Navigation from '../Components/Navigation/Navigation'
import Footer from '../Components/Footer/Footer'

// Configurer Inter pour le texte courant
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

// Configurer Poppins pour les titres
const poppins = Poppins({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
})
export const metadata = {
  title: {
    default: "Aura Web | Développeur web",
    template: "%s | Aura Web",
  },
  description:
    "Portfolio de développeur web junior spécialisé en React, Next.js et sites vitrines modernes.",
  openGraph: {
    title: "Aura Web | Développeur web junior",
    description:
      "Création de sites web modernes, rapides et responsive avec React et Next.js.",
    type: "website",
    locale: "fr_FR",
  },
};

// export async function generateMetadata({ params }) {
//   const project = projects.find((p) => p.slug === params.slug)

//   return {
//     title: project.title,
//     description: project.description,
//   }
// };

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${inter.variable} ${poppins.variable}`}>
      <body className={inter.className}>
        <Navigation />
          <main>
          {children}
          </main>
        <Footer />
      </body>
    </html>
  )
}

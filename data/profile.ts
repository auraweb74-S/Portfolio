export type PortfolioImage = {
  src: `/${string}`
  alt: string
  width: number
  height: number
}

type Profile = {
  name: string
  title: string
  internationalTitle: string
  location: string
  availability: string
  availabilityDetail: string
  email: string
  linkedIn: string
  github: string
  portrait: PortfolioImage
}

export const profile: Profile = {
  name: 'Steve Saunier',
  title: 'Développeur Fullstack JavaScript / TypeScript',
  internationalTitle: 'Fullstack Developer',
  location: 'Annecy / Genève',
  availability: 'Stage conventionné dès fin janvier 2027',
  availabilityDetail: 'Durée à convenir selon la mission, entre 70 et 280 heures.',
  email: 'steve.saunier.mail@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/steve-saunier-developpeur/',
  github: 'https://github.com/auraweb74-S',
  portrait: {
    src: '/images/identite/steve-saunier.webp',
    alt: 'Portrait de Steve Saunier',
    width: 960,
    height: 1140,
  },
}

export const languages = [
  { name: 'Français', level: 'Langue maternelle' },
  { name: 'Anglais', level: 'C1' },
  { name: 'Espagnol', level: 'B1' },
  { name: 'Japonais', level: 'Apprentissage en cours · préparation JLPT N5' },
]

export const navigation = [
  { href: '/', label: 'Accueil' },
  { href: '/projets', label: 'Réalisations' },
  { href: '/parcours', label: 'Parcours' },
  { href: '/a-propos', label: 'À propos' },
  { href: '/developer-lab', label: 'Developer Lab' },
  { href: '/contact', label: 'Contact' },
] as const

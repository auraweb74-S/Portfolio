export const technologies = {
  'nextjs': 'Next.js',
  react: 'React',
  vue: 'Vue.js',
  vite: 'Vite',
  figma: 'Figma',
  wireframing: 'Wireframing',
  prototypage: 'Prototypage',
  'maquettes-haute-fidelite': 'Maquettes haute fidélité',
  'ux-ui': 'Conception UX/UI',
  typescript: 'TypeScript',
  javascript: 'JavaScript',
  'css-modules': 'CSS Modules',
  html: 'HTML',
  css: 'CSS',
  sass: 'Sass',
  php: 'PHP',
  symfony: 'Symfony',
  twig: 'Twig',
  doctrine: 'Doctrine',
  laravel: 'Laravel',
  wordpress: 'WordPress',
  sql: 'SQL',
  prisma: 'Prisma',
  sqlite: 'SQLite',
  'api-rest': 'API REST',
  'nodejs': 'Node.js',
  express: 'Express',
  redux: 'Redux',
  git: 'Git',
  github: 'GitHub',
  linux: 'Linux',
  netlify: 'Netlify',
  accessibilite: 'Accessibilité',
  seo: 'SEO technique',
  performance: 'Performances web',
} as const

export type TechnologyId = keyof typeof technologies

export function normalizeSearch(value: string) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()
}

// Les URL et les filtres utilisent les identifiants stables, même avec une version saisie.
export function technologyId(value: string | null): TechnologyId | '' {
  if (!value) return ''
  const key = normalizeSearch(value).replace(/[.\s]+/g, '-')
  if (Object.hasOwn(technologies, key)) return key as TechnologyId
  if (/^symfony-\d/.test(key)) return 'symfony'
  if (key === 'linux-mint' || key.startsWith('linux-mint-')) return 'linux'
  if (key === 'api') return 'api-rest'
  if (key === 'next-js') return 'nextjs'
  if (key === 'vue-js' || key === 'vuejs') return 'vue'
  if (key === 'node-js') return 'nodejs'
  if (key === 'scss') return 'sass'
  return ''
}

import { technologies, type TechnologyId } from './technologies'

const competencies = {
  vue: 'J’ai utilisé Vue.js lors de pratiques antérieures en développement d’interfaces.',
  vite: 'J’ai utilisé Vite lors de pratiques antérieures de développement front-end.',
  laravel: 'Dans TodoList, j’ai travaillé avec une API Laravel qui expose les tâches et les catégories.',
  figma: 'Pour le Mohair de Champfleury, j’ai conçu les écrans sous Figma, du wireframe à la maquette finale.',
  wireframing: 'J’ai structuré le parcours du Mohair sur des wireframes avant de travailler les détails visuels.',
  prototypage: 'Sur le Mohair, j’ai donné forme au parcours du catalogue et de la demande de disponibilité avant son intégration.',
  'maquettes-haute-fidelite': 'J’ai décliné les wireframes du Mohair en maquettes haute fidélité sous Figma.',
  'ux-ui': 'J’ai conçu les interfaces du Mohair autour de la découverte du catalogue et de la confirmation des disponibilités.',
  react: 'Structurer les composants et rendre visibles les états de l’interface.',
  nextjs: 'Choisir le rendu et le routage selon le projet, du profil dynamique à la fiche générée par slug.',
  typescript: 'Décrire les modèles de données et les interactions qui les manipulent.',
  javascript: 'Isoler le calcul des filtres, gérer l’état local et consommer une API.',
  php: 'Construire des routes et séparer les responsabilités au fil de projets MVC.',
  symfony: 'Relier contrôleurs, règles d’accès et modèles pour une application métier.',
  doctrine: 'Modéliser les relations et organiser l’accès aux données avec les entités et les migrations.',
  prisma: 'Relier un geste dans l’interface à un incrément persistant et à un compteur.',
  'api-rest': 'Définir un contrat entre une interface, un serveur et les données qu’il expose.',
  accessibilite: 'Rendre les contrôles clavier et les retours du focus testables.',
  'css-modules': 'Isoler les styles et adapter les composants aux écrans et à leurs usages.',
  wordpress: 'Personnaliser un thème par ses gabarits, ses styles et ses hooks.',
  seo: 'Relier les métadonnées, les données structurées et les routes publiques dans un site client.',
} satisfies Partial<Record<TechnologyId, string>>

type SkillId = keyof typeof competencies
const groups: { title: string; ids: SkillId[] }[] = [
  { title: 'Interfaces', ids: ['react', 'nextjs', 'typescript', 'javascript', 'vue', 'vite'] },
  { title: 'Serveur et données', ids: ['php', 'symfony', 'doctrine', 'prisma', 'api-rest', 'laravel'] },
  { title: 'Conception d’interfaces', ids: ['figma', 'wireframing', 'prototypage', 'maquettes-haute-fidelite', 'ux-ui'] },
  { title: 'Qualité et méthodes', ids: ['accessibilite', 'css-modules', 'wordpress', 'seo'] },
]

const labels: Partial<Record<SkillId, string>> = { prisma: 'Prisma et SQLite', 'css-modules': 'CSS et intégration' }

export const skillGroups = groups.map(({ title, ids }) => ({
  title,
  skills: ids.map((id) => ({ id, label: labels[id] ?? technologies[id], summary: competencies[id] })),
}))

export const relatedTools = [
  'html', 'css', 'sass', 'nodejs', 'express', 'sql', 'git', 'github', 'linux', 'netlify', 'performance',
] as const satisfies readonly TechnologyId[]

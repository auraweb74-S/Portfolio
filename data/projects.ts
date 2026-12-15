import type { PortfolioImage } from './profile'

export const categories = [
  {
    id: 'professional',
    label: 'Professional Projects',
    description: 'Des besoins clients à la mise en production et à la maintenance.',
  },
  {
    id: 'engineering',
    label: 'Software Engineering',
    description: 'Applications, architecture, algorithmique et développement logiciel.',
  },
  {
    id: 'lab',
    label: 'Developer Lab',
    description: 'Expérimentations et notes de terrain sur les systèmes, les réseaux et les outils de développement.',
  },
] as const

type Category = (typeof categories)[number]['id']

export const statusLabels = {
  production: 'En production',
  completed: 'Projet réalisé',
  collective: 'Projet collectif',
  ongoing: 'En cours',
  practice: 'Pratique',
  experiment: 'Expérimentation',
  prototype: 'Prototype',
} as const

type ProjectBase = {
  title: string
  slug: string
  category: Category
}

export type ProjectArtwork =
  | 'mohair' | 'fisheye' | 'recipes'
  | 'collective' | 'in-progress' | 'linux' | 'network' | 'recovery' | 'dashboard' | 'automation'

type ProjectScreenshot = PortfolioImage & {
  thumbnail?: Omit<PortfolioImage, 'alt'>
  caption?: string
  credit?: { text: string; href?: `https://${string}` }
}

export type PublishedProject = ProjectBase & {
  visibility: 'published'
  status: keyof typeof statusLabels
  summary: string
  period?: string
  context?: string
  problem?: string
  objectives?: string[]
  technologies?: string[]
  features?: string[]
  architecture?: string
  contribution?: string
  difficulties?: string
  solutions?: string
  learnings?: string[]
  limitations?: string
  screenshots?: ProjectScreenshot[]
  demo?: `https://${string}`
  github?: `https://${string}`
  nextSteps?: string[]
  // Une couverture dessinée peut accompagner une fiche sans capture.
  artwork?: ProjectArtwork
  featured?: boolean
}

type DraftProject = ProjectBase & {
  visibility: 'draft'
  note: string
}

const projects: (PublishedProject | DraftProject)[] = [
  {
    title: 'Le Mohair de Champfleury',
    slug: 'mohair-de-champfleury',
    category: 'professional',
    visibility: 'published',
    status: 'production',
    period: 'Novembre 2026',
    summary: 'Un site client pour présenter un savoir-faire artisanal, un catalogue et les rendez-vous de la saison.',
    context: 'La cliente souhaitait présenter son activité artisanale et permettre au public de retrouver ses produits et ses prochains marchés.',
    objectives: [
      'Présenter l’activité et le catalogue sur mobile comme sur ordinateur.',
      'Réunir les dates de marchés et les moyens de contact au même endroit.',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'CSS Modules', 'Netlify', 'Web3Forms'],
    features: [
      'Catalogue de produits, présentation de l’activité et galerie.',
      'Calendrier des marchés et formulaire de contact.',
      'Carte intégrée avec gestion du consentement.',
      'Mise en page responsive et référencement technique.',
    ],
    architecture: 'Le site est développé avec Next.js et déployé sur Netlify. Web3Forms traite les demandes de contact. L’intégration cartographique se charge après consentement.',
    contribution: 'J’ai recueilli les besoins de la cliente, conçu et développé le site, assuré sa livraison en production en novembre 2026 et pris en charge sa maintenance.',
    learnings: ['Organiser le catalogue et les dates de marchés pour qu’ils soient faciles à retrouver sur mobile comme sur ordinateur.'],
    demo: 'https://mohair-de-champfleury.fr',
    artwork: 'mohair',
    featured: true,
  },
  {
    title: 'FishEye',
    slug: 'fisheye',
    category: 'engineering',
    visibility: 'published',
    status: 'completed',
    period: '2026',
    summary: 'Des portfolios de photographes, une galerie multimédia navigable au clavier et des likes persistants.',
    context: 'Application de galeries de photographes freelances développée dans le cadre de ma formation OpenClassrooms.',
    problem: 'Permettre de consulter et de trier des photos et vidéos, avec des commandes utilisables au clavier et des interactions qui conservent le contexte de navigation.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Prisma', 'SQLite', 'CSS Modules'],
    features: [
      'Profils de photographes, galeries photo et vidéo, tri par popularité, date ou titre.',
      'Visionneuse navigable aux flèches du clavier, fermeture avec Échap et retour du focus.',
      'Enregistrement des likes dans SQLite et mise à jour des compteurs via une route API.',
      'Formulaire modal de contact utilisé pour l’exercice de validation, sans envoi de courriel.',
    ],
    architecture: 'Le Pages Router de Next.js charge l’accueil et les profils côté serveur avec getServerSideProps. Les composants React gèrent la galerie, et une route API enregistre les likes dans SQLite via Prisma.',
    contribution: 'J’ai travaillé sur le tri des médias, la navigation clavier de la visionneuse et la persistance des likes.',
    learnings: ['Gérer le focus dans une fenêtre modale et relier une interaction côté client à la persistance des données.'],
    limitations: 'Le projet pédagogique fonctionne sans authentification. Un visiteur peut ajouter plusieurs likes.',
    github: 'https://github.com/auraweb74-S/P3-FishEye',
    artwork: 'fisheye',
    featured: true,
  },
  {
    title: 'Les Petits Plats',
    slug: 'les-petits-plats',
    category: 'engineering',
    visibility: 'published',
    status: 'completed',
    period: '2026',
    summary: 'Un moteur de recherche multicritère pour explorer 50 recettes en combinant texte et filtres.',
    context: 'Projet OpenClassrooms consacré à la recherche et au filtrage de recettes.',
    problem: 'Combiner une recherche textuelle et plusieurs filtres tout en gardant les critères disponibles cohérents avec les résultats.',
    technologies: ['React', 'Next.js', 'TypeScript', 'CSS Modules'],
    features: [
      'Recherche textuelle à partir de trois caractères, insensible à la casse et aux accents.',
      'Filtres combinables par ingrédient, appareil et ustensile.',
      'Recalcul des filtres disponibles et du compteur, état sans résultat et pages de recettes statiques.',
    ],
    architecture: 'L’App Router de Next.js structure les routes. Le modèle filtre les recettes en JavaScript natif, un hook React gère les critères de recherche et les vues présentent les recettes et les filtres.',
    contribution: 'J’ai séparé la logique de filtrage, la gestion de l’état et le rendu de l’interface.',
    learnings: ['Garder les options de filtrage cohérentes avec les résultats quand plusieurs critères se combinent.'],
    github: 'https://github.com/auraweb74-S/P4-JS-mission-petits-plats',
    artwork: 'recipes',
    featured: true,
  },
  {
    title: 'MyPatrimonio',
    slug: 'mypatrimonio',
    category: 'engineering',
    visibility: 'published',
    status: 'collective',
    period: 'O’clock · 2022',
    summary: 'Une application de gestion locative réalisée en équipe pendant la formation O’clock.',
    context: 'Projet collaboratif de formation autour de la gestion locative, réalisé avec React et Symfony 5.4.',
    technologies: ['React', 'Symfony 5.4'],
    learnings: ['Travailler en équipe sur une application métier avec un front-end et un back-end distincts.'],
    artwork: 'collective',
  },
  {
    title: 'Abricot.co',
    slug: 'abricot',
    category: 'engineering',
    visibility: 'published',
    status: 'ongoing',
    summary: 'Une application de gestion de projets et de tâches en cours de développement chez OpenClassrooms.',
    context: 'Projet de la spécialisation Fullstack JavaScript / TypeScript.',
    objectives: ['Concevoir une application qui organise des projets et les tâches qui leur sont associées.'],
    artwork: 'in-progress',
  },
  {
    title: 'Linux et environnement de développement',
    slug: 'linux-environnement-developpement',
    category: 'lab',
    visibility: 'published',
    status: 'practice',
    summary: 'Configuration et entretien de mon poste de développement sous Linux Mint.',
    context: 'Je travaille sur un Lenovo ThinkCentre sous Linux Mint. Je configure le poste et j’utilise le terminal dans mon environnement de développement.',
    features: [
      'Gestion des dépendances et versionnement avec Git et GitHub.',
      'Diagnostic matériel et réseau.',
      'Instantanés de sauvegarde du système avec Timeshift.',
    ],
    technologies: ['Linux Mint', 'Git', 'GitHub', 'Timeshift'],
    artwork: 'linux',
  },
  {
    title: 'Raspberry Pi et réseaux',
    slug: 'raspberry-pi-reseaux',
    category: 'lab',
    visibility: 'published',
    status: 'experiment',
    summary: 'Premières expérimentations avec un Raspberry Pi et découverte de Tailscale.',
    context: 'J’ai expérimenté avec un Raspberry Pi et utilisé Tailscale pour me familiariser avec les outils réseau.',
    technologies: ['Raspberry Pi', 'Tailscale'],
    nextSteps: ['Documenter les configurations testées et vérifier les résultats avant de les publier.'],
    artwork: 'network',
  },
  {
    title: 'Dépannage informatique',
    slug: 'depannage-informatique',
    category: 'lab',
    visibility: 'published',
    status: 'experiment',
    summary: 'Démarrage d’un ordinateur HP depuis une clé Linux Live et vérification de l’accès aux données.',
    context: 'J’ai préparé une clé USB bootable Linux, vérifié le démarrage sur un ordinateur HP et testé l’accès aux données depuis l’environnement Live.',
    learnings: ['Découvrir les enjeux de sauvegarde et de chiffrement dans un contexte de dépannage.'],
    artwork: 'recovery',
  },
  {
    title: 'AuraProgress',
    slug: 'auraprogress',
    category: 'lab',
    visibility: 'published',
    status: 'prototype',
    summary: 'Un prototype de tableau de bord personnel conçu et testé avec l’assistance de l’IA.',
    context: 'Prototype expérimenté sous Windows sur mon HP ProBook.',
    objectives: ['Explorer l’organisation des projets, le suivi de progression, la personnalisation de l’interface et la sauvegarde locale.'],
    contribution: 'J’ai formulé les besoins, conçu le fonctionnement, piloté l’outil d’IA, puis testé et ajusté ses propositions. L’IA a écrit l’intégralité du code de ce prototype.',
    nextSteps: ['Vérifier dans les sources si PowerShell et WPF ont été utilisés et documenter le périmètre du prototype.'],
    artwork: 'dashboard',
  },
  {
    title: 'Intelligence artificielle et automatisation',
    slug: 'ia-automatisation',
    category: 'lab',
    visibility: 'published',
    status: 'practice',
    summary: 'Développement assisté, revue de code et suivi des usages avec ChatGPT et Codex.',
    context: 'J’utilise ChatGPT et Codex pour m’aider à développer, analyser et documenter du code. Je vérifie les propositions et je tiens un journal de mes usages.',
    technologies: ['ChatGPT', 'Codex'],
    nextSteps: ['Poursuivre la veille sur l’automatisation et les agents IA, et explorer les modèles locaux.'],
    artwork: 'automation',
  },
  {
    title: 'Ancien projet WordPress',
    slug: 'ancien-projet-wordpress',
    category: 'professional',
    visibility: 'draft',
    note: 'Prototype WordPress. Confirmer l’aboutissement et l’éventuelle mise en ligne avant publication.',
  },
  {
    title: 'Aquario',
    slug: 'aquario',
    category: 'professional',
    visibility: 'draft',
    note: 'Projet associatif à reprendre et à documenter.',
  },
  {
    title: 'Symfo’Flix',
    slug: 'symfo-flix',
    category: 'engineering',
    visibility: 'draft',
    note: 'Revoir le projet et documenter son périmètre réel.',
  },
  {
    title: 'Ohmyfood',
    slug: 'ohmyfood',
    category: 'engineering',
    visibility: 'draft',
    note: 'Le dépôt public contient un projet de départ Next.js avec React. Identifier les ajouts personnels avant de documenter les fonctionnalités.',
  },
]

// Cette liste alimente les cartes, les fiches et le sitemap.
export const publishedProjects = projects.filter((project) => project.visibility === 'published')

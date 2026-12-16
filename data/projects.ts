import { projectCaptures, type Screenshot, type ScreenshotGroup } from './project-captures'
import { technologies, type TechnologyId } from './technologies'

import type { Category, Status } from './catalogue-options'

export { categories, statuses } from './catalogue-options'

export type Artwork = 'mohair' | 'iris' | 'recipes' | 'violet' | 'ochre' | 'sage' | 'circuit' | 'network' | 'recovery' | 'dashboard' | 'nodes'

type ProjectTechnology = TechnologyId | { id: TechnologyId; detail?: string; scope?: 'team' }
export type Evidence = { title: string; text: string; reference?: string }
export type FlowNode = { title: string; detail: string }
export type CaseFlow = {
  title: string
  intro: string
  nodes: readonly FlowNode[]
  steps?: readonly (Evidence & { label: string })[]
}
type DesignComparison = { wireframe: Screenshot; mockup: Screenshot; final: Screenshot }

export type PublishedProject = {
  slug: string
  title: string
  category: Category
  status: Status
  period?: string
  year?: string
  headline: string
  summary: string
  artwork: Artwork
  caption?: string
  technologies?: ProjectTechnology[]
  architecture?: string
  evidence?: Evidence[]
  limits?: string
  flow?: CaseFlow
  additionalFlow?: Omit<CaseFlow, 'steps'>
  related?: string[]
  projectPhases?: Evidence[]
  designComparison?: DesignComparison
  screenshots?: ScreenshotGroup[]
  cardImage?: Screenshot
  coverImage?: Screenshot
  demo?: `https://${string}`
  github?: `https://${string}`
  featured?: boolean
}

export function projectTechnology(technology: ProjectTechnology) {
  const { id, detail, scope } = typeof technology === 'string' ? { id: technology, detail: undefined, scope: undefined } : technology
  return { id, label: detail ?? technologies[id], individual: scope !== 'team' }
}

// Seules les réalisations sélectionnées pour le portfolio alimentent les routes et le catalogue.
export const publishedProjects: PublishedProject[] = [
  {
    title: 'Le Mohair de Champfleury',
    slug: 'mohair-de-champfleury',
    ...projectCaptures['mohair-de-champfleury'],
    category: 'client', status: 'livre', period: 'Novembre 2026', year: '2026',
    headline: 'Du catalogue à la demande de disponibilité.',
    summary: 'Un site vitrine pour un savoir-faire artisanal, assorti d’un catalogue où préparer sa demande de commande.',
    artwork: 'mohair', caption: 'Illustration originale · Trame du catalogue', featured: true,
    technologies: ['nextjs', 'react', 'typescript', 'css-modules', 'seo', 'figma', 'wireframing', 'prototypage', 'maquettes-haute-fidelite', 'ux-ui'],
    demo: 'https://mohair-de-champfleury.fr/',
    architecture: 'Next.js App Router, composants React pour la sélection, données de catalogue et de marchés séparées, styles par composant. Le formulaire s’appuie sur Web3Forms et hCaptcha.',
    flow: {
      title: 'La commande commence par une demande',
      intro: 'Le site aide à formuler une demande précise et garde la confirmation des disponibilités dans l’échange humain.',
      nodes: [
        { title: 'Catalogue', detail: 'Produits et variantes' },
        { title: 'Sélection', detail: 'Session de navigation' },
        { title: 'Demande', detail: 'Disponibilités à vérifier' },
        { title: 'Confirmation', detail: 'Échange avec l’artisane' },
      ],
      steps: [
        { label: 'Découvrir', title: 'De la vitrine au catalogue', text: 'Le site présente le savoir-faire, les marchés et les visites. Dans le catalogue, les fiches donnent accès aux variantes par coloris et taille selon le produit.' },
        { label: 'Sélectionner', title: 'Préparer un récapitulatif', text: 'Chaque ligne associe un produit, un coloris, une taille et une quantité. Le visiteur peut ajuster ou retirer une variante. Un stockage de session conserve la sélection dans le même onglet et la reprend sur la page de contact.' },
        { label: 'Transmettre', title: 'Passer de la sélection au formulaire', text: 'La sélection fournit les lignes, les sous-totaux et un total indicatif. Le motif et le message de demande sont préremplis. Le texte reste éditable. Le site conserve la sélection en cas d’erreur d’envoi et l’efface après une réponse positive.' },
        { label: 'Confirmer', title: 'L’artisane confirme les disponibilités', text: 'La demande facilite l’échange. L’artisane confirme ensuite les références disponibles et les modalités d’achat. Le site présente des prix indicatifs et la procédure de contact.' },
      ],
    },
    projectPhases: [
      { title: 'Recueil et analyse des besoins', text: 'J’ai défini ce que le site devait rendre accessible : le savoir-faire, les produits, les marchés et les informations de visite.' },
      { title: 'Contraintes métier', text: 'La disponibilité dépend des variantes. Le site facilite une demande que l’artisane peut confirmer en fonction des articles disponibles.' },
      { title: 'Parcours utilisateur', text: 'J’ai relié la découverte du catalogue au choix des articles, puis au formulaire de demande.' },
      { title: 'Wireframes', text: 'J’ai commencé sous Figma par des wireframes pour structurer les écrans et le passage du catalogue à la prise de contact.' },
      { title: 'Maquettes haute fidélité', text: 'J’ai poursuivi sous Figma avec la conception visuelle des interfaces et la déclinaison des écrans.' },
      { title: 'Développement et intégration', text: 'J’ai intégré la vitrine et le catalogue, les variantes et quantités, la sélection de session, son total indicatif et la reprise de son contenu dans le formulaire.' },
      { title: 'Vérifications fonctionnelles et responsive', text: 'Les vérifications ont porté sur la sélection, la demande préremplie et le comportement de la mise en page sur des écrans de tailles différentes.' },
      { title: 'Mise en ligne', text: 'Le site livré en novembre 2026 réunit la vitrine, le catalogue, les marchés et le parcours de demande. Le référencement technique accompagne sa publication.' },
      { title: 'Maintenance et évolutions', text: 'J’ai actualisé le catalogue et les contenus saisonniers, retiré des références indisponibles et ajouté des conseils d’entretien.' },
    ],
    evidence: [
      { title: 'Sélection et formulaire', text: 'J’ai conçu le parcours, la modélisation des variantes, la reprise de session et le passage au formulaire. Une sélection illisible repart d’un état vide.', reference: 'Sélection et contact · f4bcd5a, c461f4b, ec20d1f' },
      { title: 'Consentement et présence locale', text: 'J’ai conditionné le chargement de la carte au consentement. Les références canoniques, le sitemap, robots et les données structurées d’entreprise locale accompagnent le référencement.', reference: 'Confidentialité et référencement · ec20d1f, 525c99e, 014ef5d' },
      { title: 'Maintenance des contenus', text: 'L’organisation des données permet d’actualiser marchés, variantes et photos. J’ai retiré des références indisponibles et ajouté des conseils d’entretien. Les marchés sont classés selon leur date de fin.', reference: 'Mises à jour éditoriales · fe1bb2e, 3ef6c21' },
    ],
    limits: 'La procédure repose sur un échange avec l’artisane. Les preuves présentées concernent le parcours, ses garde-fous et la maintenance du site.',
    related: ['fisheye', 'les-petits-plats'],
  },
  {
    title: 'FishEye',
    slug: 'fisheye',
    ...projectCaptures['fisheye'],
    category: 'formation', status: 'realise', period: 'OpenClassrooms · Novembre 2026', year: '2026',
    headline: 'De la navigation au clavier à la persistance des likes.',
    summary: 'Une galerie photo et vidéo par photographe, avec tri, visionneuse au clavier et compteurs de likes persistants.',
    artwork: 'iris', caption: 'Illustration originale · Optique et cadrage', featured: true,
    technologies: ['nextjs', 'prisma', 'sqlite', 'typescript', 'react', 'css-modules', 'api-rest', 'accessibilite'],
    github: 'https://github.com/auraweb74-S/P3-FishEye',
    architecture: 'Les pages d’accueil et de profil du Pages Router chargent les données avec getServerSideProps. Prisma rassemble l’accès aux photographes et aux médias. Les profils absents donnent une réponse 404.',
    flow: {
      title: 'Le trajet d’un like',
      intro: 'Le trajet documenté par le README part du contrôle de la galerie et revient au compteur après l’incrément en base.',
      nodes: [
        { title: 'Galerie', detail: 'Action sur un média' },
        { title: 'Route API', detail: 'POST et validation' },
        { title: 'Prisma et SQLite', detail: 'Incrément en base' },
        { title: 'Retour à l’interface', detail: 'Média et total actualisés' },
      ],
    },
    additionalFlow: {
      title: 'Le chargement d’un profil dynamique',
      intro: 'Ce schéma reprend le chargement serveur du README. L’identifiant de la route détermine quelles données Prisma charge. Un profil absent est traité par la page 404 de Next.js.',
      nodes: [
        { title: 'Route du profil', detail: 'Identifiant du photographe' },
        { title: 'Rendu serveur', detail: 'getServerSideProps' },
        { title: 'Requête Prisma', detail: 'Photographe et médias liés' },
        { title: 'Interface', detail: 'Profil, tri et visionneuse' },
      ],
    },
    evidence: [
      { title: 'Intégration et profils dynamiques', text: 'À partir du cadre OpenClassrooms, j’ai intégré l’accueil des photographes et leurs profils avec tri par popularité, date ou titre. La visionneuse navigue dans l’ordre affiché.', reference: 'Pages d’accueil et de profil · documentation b299817' },
      { title: 'Interaction multimédia au clavier', text: 'La visionneuse native accepte les flèches et Échap, puis rend le focus à l’élément d’origine. J’ai corrigé la gestion du focus des miniatures vidéo.', reference: 'Visionneuse et focus · 00adcea, ce73584' },
      { title: 'Likes persistants et traitement des erreurs', text: 'J’ai relié l’action de la galerie à une route POST. Elle gère les méthodes inattendues, les identifiants invalides et les médias introuvables. Le compteur du média et celui du profil reflètent la réponse de la base.', reference: 'Flux API · a4e6a23' },
    ],
    limits: 'Le cadre et les médias sont pédagogiques. L’accès est anonyme, les likes peuvent être répétés et le contact reste simulé. Le README rapporte des contrôles de tri, d’API, de clavier et un contrôle AChecker.',
    related: ['les-petits-plats', 'ohmyfood'],
  },
  {
    title: 'Les Petits Plats',
    slug: 'les-petits-plats',
    ...projectCaptures['les-petits-plats'],
    category: 'formation', status: 'realise', period: 'OpenClassrooms · Novembre 2026', year: '2026',
    headline: 'Une recherche multicritère qui propose encore des choix utiles.',
    summary: 'Moteur de recherche de recettes avec filtres combinés, suggestions recalculées et logique indépendante de l’interface.',
    artwork: 'recipes', caption: 'Illustration originale · Recherche de recettes', featured: true,
    technologies: ['typescript', 'react', 'nextjs', 'javascript', 'css-modules', 'performance'],
    github: 'https://github.com/auraweb74-S/P4-JS-mission-petits-plats',
    architecture: 'Un modèle JavaScript filtre les recettes. Un hook React conserve les critères et délègue le calcul. Les vues composent la recherche, les filtres, le compteur et la grille. L’App Router génère les pages de recettes à partir des slugs.',
    flow: {
      title: 'Des critères aux suggestions',
      intro: 'Dans la mission, la recherche textuelle s’active à trois caractères et s’applique au titre, à la description et aux ingrédients. Une recette doit ensuite satisfaire tous les tags actifs.',
      nodes: [
        { title: 'Critères', detail: 'Texte et tags' },
        { title: 'Normalisation', detail: 'Casse, accents et espaces' },
        { title: 'Intersection', detail: 'Résultats compatibles' },
        { title: 'Options dérivées', detail: 'Suggestions recalculées' },
      ],
    },
    evidence: [
      { title: 'Intégration et navigation', text: 'J’ai intégré la grille, les états sans résultat et les pages de recettes. Le compteur et les suggestions reflètent la recherche actuelle, y compris quand une sélection est retirée.', reference: 'Filtres et recherche · c424ad3, 96392d4' },
      { title: 'Refactoring modèle, hook et vues', text: 'J’ai isolé le calcul des résultats et les suggestions dérivées dans le modèle. Le hook gère les critères, et les vues affichent le résultat. Les options déjà actives sont retirées des suggestions.', reference: 'Refactoring · bfe802e, c048307' },
      { title: 'Comparaison de comportements', text: 'Le README rapporte la comparaison de 2 926 scénarios ancien et nouveau moteur avec assistance IA, à part du dépôt, lors du refactoring. Cette vérification porte sur les comportements comparés, avec des contrôles statiques et manuels rapportés séparément.', reference: 'README, vérifications et refactoring · 3e9c2a3' },
    ],
    limits: 'La comparaison documentée ne fournit ni mesure de vitesse ni taux de couverture d’une suite intégrée. La démonstration du portfolio utilise ses propres recettes fictives.',
    related: ['fisheye', 'todolist'],
  },
  {
    title: 'MyPatrimonio', slug: 'mypatrimonio', category: 'collectif', status: 'archive', period: 'O’clock · Août–novembre 2022', year: '2022',
    headline: 'Modéliser des données locatives et encadrer leur accès.',
    summary: 'Une application de gestion locative réalisée en équipe pendant la formation O’clock.',
    artwork: 'violet',
    technologies: [{ id: 'symfony', detail: 'Symfony 5.4' }, 'php', 'doctrine', 'sql', 'api-rest', { id: 'react', scope: 'team' }, { id: 'redux', scope: 'team' }],
    architecture: 'Le produit collectif sépare un front React et Redux d’une API Symfony et Doctrine. L’équipe a réalisé les vues de biens, crédits et locataires, ainsi que des composants de simulation. Mes contributions identifiées se situent côté back-end.',
    flow: {
      title: 'Du modèle relationnel à l’accès aux biens',
      intro: 'Les livrables d’équipe couvrent les besoins du produit. Les étapes ci-dessous correspondent aux traces identifiées dans mon travail back-end.',
      nodes: [
        { title: 'Modèle relationnel', detail: 'MCD et dictionnaire' },
        { title: 'Doctrine', detail: 'Entités et migration' },
        { title: 'Contrôleur', detail: 'Liste des biens' },
        { title: 'Autorisation', detail: 'Voter Symfony' },
      ],
    },
    evidence: [
      { title: 'Conception puis persistance', text: 'J’ai contribué au modèle relationnel et au dictionnaire des données et des routes, puis aux entités et à une migration.', reference: '9a3893a, d629a42' },
      { title: 'Routes et contrôle d’accès', text: 'J’ai contribué à la liste des biens, à un voter et à son intégration, ainsi qu’à la redirection de confirmation. Le service de confirmation porte aussi des traces d’autres contributeurs.', reference: 'd09bbf5, 43418e1, 5df2ba5' },
    ],
    limits: 'Archive collective. Les dépôts sont privés. Les données, le code privé et les documents métier restent confidentiels. Le fonctionnement actuel n’a pas été vérifié.',
    related: ['symfo-flix', 'oshop'],
  },
  {
    title: 'O’flix', slug: 'symfo-flix', category: 'formation', status: 'archive', period: 'O’clock · Juillet 2022', year: '2022',
    headline: 'Le fil rouge de ma spécialisation Symfony.',
    summary: 'Un catalogue de films, des avis et favoris, une API de lecture et un back-office dans un exercice Symfony.',
    artwork: 'iris',
    technologies: [{ id: 'symfony', detail: 'Symfony 5.4' }, 'php', 'doctrine', 'twig', 'api-rest'],
    architecture: 'Contrôleurs front, back et API distincts, entités et requêtes Doctrine, vues Twig, formulaires, migrations et voters Symfony.',
    evidence: [
      { title: 'Travaux de spécialisation', text: 'Mes commits documentent des entités et requêtes Doctrine, des formulaires et des apports au back-office et aux droits utilisateurs.', reference: 'd2bf80f, 52cc281, 8af708b, 8effbda, 35eba86' },
      { title: 'Point de départ pédagogique', text: 'L’intégration de départ et ses captures étaient fournies. L’historique identifie aussi une reprise de code formateur. Les documents de conception et fichiers de tests sont présents dans l’archive.', reference: 'README, 0ecc4f3, 35eba86' },
    ],
    limits: 'Archive documentée à partir du dépôt de formation. L’environnement et la suite de tests n’ont pas été relancés.',
  },
  {
    title: 'oShop', slug: 'oshop', category: 'formation', status: 'archive', period: 'O’clock · Mai–juin 2022', year: '2022',
    headline: 'Des premières pages PHP à un catalogue structuré en MVC.',
    summary: 'Un fil rouge PHP autour du catalogue de produits, du routage et de la modélisation des données.',
    artwork: 'ochre',
    technologies: ['php', 'sql', 'html', 'css'],
    architecture: 'Point d’entrée public, modèles, vues et contrôleurs. La seconde étape introduit AltoRouter pour distribuer les routes des produits, catégories, utilisateurs et contenus d’accueil.',
    evidence: [
      { title: 'Premiers livrables de conception', text: 'Les dossiers de l’exercice conservent le modèle conceptuel, des requêtes SQL, ainsi que la documentation des routes et de l’authentification.', reference: 'Versions de formation · c027a6a, 9ba33a7' },
    ],
    limits: 'Certaines versions incluent des imports pédagogiques. Le panier et la commande figurent au cahier des charges. Leur réalisation complète et le fonctionnement actuel restent à établir.',
  },
  {
    title: 'TodoList', slug: 'todolist', category: 'formation', status: 'archive', period: 'O’clock · Juin 2022', year: '2022',
    headline: 'Faire dialoguer une interface JavaScript et une API.',
    summary: 'Un exercice de gestion de tâches qui sépare l’interface, les catégories et les actions d’archivage de l’API Laravel.',
    artwork: 'sage',
    technologies: ['javascript', 'laravel', 'php', 'api-rest'],
    architecture: 'Une API Laravel expose les tâches et catégories. L’interface JavaScript récupère les tâches actives et appelle l’API pour modifier ou archiver une tâche.',
    evidence: [
      { title: 'Contrat entre interface et serveur', text: 'Un wireframe, un backlog et un dictionnaire des endpoints accompagnent les travaux. Les archives de formation montrent la séparation entre les deux dépôts.', reference: 'Versions back 2906524 et front c7ba6f1' },
    ],
    limits: 'Le filtre d’archives est indiqué comme à faire. La présence des tests d’exemple du starter Laravel ne constitue pas un résultat de recette.',
  },
  {
    title: 'oNews WordPress', slug: 'onews-wordpress', category: 'formation', status: 'archive', period: 'O’clock · Juin–juillet 2022', year: '2022',
    headline: 'Transformer une intégration web en thème éditorial.',
    summary: 'Un thème de formation WordPress, avec gabarits PHP et hooks adaptés au contenu d’un site éditorial.',
    artwork: 'violet',
    technologies: ['wordpress', 'php', 'html', 'css'],
    architecture: 'Les gabarits du thème oNews s’insèrent dans WordPress 6.0. Les hooks relient le thème au cycle de rendu du CMS.',
    evidence: [
      { title: 'Apprentissage des gabarits et hooks', text: 'L’historique du projet de formation identifie le thème puis des modifications des gabarits et hooks. Les éléments du kit pédagogique restent rattachés à la formation.', reference: '6d891db, 65bf092, b41af45' },
    ],
    limits: 'Exercice de formation présenté comme archive. La diffusion du kit et le fonctionnement actuel n’ont pas été vérifiés.',
  },
  {
    title: 'Ohmyfood', slug: 'ohmyfood', category: 'formation', status: 'realise', period: 'OpenClassrooms · Novembre 2026', year: '2026',
    headline: 'Construire des fiches de restaurant à partir d’un starter React.',
    summary: 'Un exercice sur les composants, les routes dynamiques et les interactions locales dans Next.js.',
    artwork: 'recipes',
    technologies: ['react', 'nextjs', 'javascript', 'css-modules'],
    architecture: 'Composant de carte React, données de restaurants, pages par slug dans l’App Router, état 404 et cœur géré localement dans le composant.',
    evidence: [
      { title: 'Mes ajouts au starter pédagogique', text: 'J’ai ajouté les cartes, leurs données et leur cœur interactif, les routes et les pages de restaurant, puis corrigé une double grille sur ordinateur.', reference: '0e010f0, 97200dc, 2ad008b, 1c005a4, d0eac61' },
    ],
    limits: 'Le starter et ses ressources viennent de la formation. L’interaction du cœur repose sur l’état local. Aucune persistance et aucun résultat de recette ou de mise en ligne ne sont revendiqués.',
  },
  {
    title: 'Abricot.co', slug: 'abricot', category: 'formation', status: 'en-cours',
    headline: 'Un projet de formation en cours sur la gestion de tâches.',
    summary: 'Une application de gestion de projets et de tâches en cours de développement chez OpenClassrooms.',
    artwork: 'ochre',
    limits: 'Les fonctionnalités et l’architecture seront détaillées à l’issue du travail en cours.',
  },
]

export const featuredProjects = publishedProjects.filter((project) => project.featured)

export function findProject(slug: string) {
  return publishedProjects.find((project) => project.slug === slug)
}

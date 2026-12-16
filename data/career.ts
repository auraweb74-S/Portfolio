type CareerEntry = {
  id: string
  period: string
  organization: string
  role: string
  description: string
  details?: string[]
  status?: string
  highlight?: string
}

export const career: CareerEntry[] = [
  {
    id: 'openclassrooms',
    period: 'Novembre 2026 – août 2027',
    organization: 'OpenClassrooms',
    role: 'Développeur Fullstack',
    description: 'Ma spécialisation actuelle porte sur le développement fullstack JavaScript et le front-end avancé, appliqués aux applications métier. Je prépare la certification RNCP42641 de niveau 6 (Bac+3/4).',
    details: [
      'JavaScript, TypeScript, React, Next.js et développement fullstack.',
      'Algorithmique, architecture applicative, API et persistance des données.',
      'Accessibilité, performances, refactorisation et qualité logicielle.',
      'Utilisation raisonnée des outils d’assistance IA, avec relecture et vérification des résultats.',
    ],
  },
  {
    id: 'aura-web',
    period: 'Avril 2023 – juin 2026',
    organization: 'Aura Web',
    role: 'Développeur web freelance',
    status: 'Activité terminée',
    description: 'Activité indépendante exercée parallèlement à mes responsabilités dans le secteur industriel. Cette expérience m’a permis d’aborder le développement web sous un angle entrepreneurial.',
    details: [
      'Prospection, analyse des besoins, relation client et définition du périmètre des prestations.',
      'Conception de solutions web et étude de leur faisabilité technique et économique.',
      'Apprentissage du cadrage commercial, de la gestion des risques et de la sécurisation des engagements entre client et prestataire.',
    ],
  },
  {
    id: 'lactalis',
    period: 'Mai 2019 – avril 2026',
    organization: 'Société Laitière des Hauts de Savoie · Lactalis',
    role: 'Évolution en production industrielle',
    highlight: 'De fromager polyvalent à chef d’équipe',
    description: 'Entré comme fromager polyvalent, j’ai ensuite été conducteur d’installation, puis chef d’équipe remplaçant et chef d’équipe. Les fonctions d’encadrement s’inscrivent dans la période 2024–2026.',
    details: [
      'Polyvalence sur 10 postes et encadrement d’environ 20 personnes.',
      'Organisation de la production, planification, suivi des performances et amélioration continue.',
    ],
  },
  {
    id: 'oclock',
    period: '2022',
    organization: 'O’clock',
    role: 'Développeur Web et Web Mobile',
    description: 'Formation intensive au développement web et web mobile, sanctionnée par un titre professionnel de niveau Bac+2, avec une spécialisation PHP / Symfony.',
    details: [
      'Intégration HTML/CSS, responsive design et interactions JavaScript.',
      'PHP, programmation orientée objet, SQL, PDO, modélisation relationnelle et architecture MVC.',
      'Développement et consommation d’API, découverte de Laravel et personnalisation de thèmes WordPress.',
      'Spécialisation Symfony : Doctrine, Twig, formulaires, migrations, sécurité et gestion des autorisations.',
      'Projet collectif MyPatrimonio : conception et développement back-end d’une application de gestion locative.',
    ],
  },
  {
    id: 'canefora',
    period: '30 novembre 2021',
    organization: 'Canefora',
    role: 'Immersion en agence web',
    description: 'Une journée en PMSMP pour découvrir le fonctionnement d’une agence digitale et son environnement WordPress.',
  },
  {
    id: 'experiences-anterieures',
    period: 'Expériences antérieures',
    organization: 'France et Suisse',
    role: 'Relation client et commerce',
    description: 'Expériences dans la banque, l’assurance, l’immobilier et le commerce, dont des expériences en Suisse.',
  },
  {
    id: 'bts',
    period: '2014 – 2016',
    organization: 'BTS Négociation et Relation Client',
    role: 'Diplôme Bac+2',
    description: 'Formation à la négociation, à la relation client et au suivi commercial.',
  },
  {
    id: 'unige',
    period: 'Après le bac scientifique de 2013',
    organization: 'Université de Genève (UNIGE)',
    role: 'Psychologie',
    description: 'Première année du bachelor en psychologie validée. Mon cursus universitaire s’est arrêté à l’issue de cette première année.',
  },
  {
    id: 'bac',
    period: '2013',
    organization: 'Baccalauréat scientifique',
    role: 'Spécialité SVT',
    description: 'Mention Bien. Un parcours en accord avec mon intérêt pour les sciences et la logique.',
  },
]

export const certifications = [
  { name: 'Opquast', detail: '790/1000 · 2023' },
  { name: 'MOOC cybersécurité ANSSI', detail: '2023' },
]

export const technicalMilestones = [
  { period: 'Printemps 2022', title: 'Intégrer et dynamiser', text: 'HTML, CSS et responsive, puis PHP, formulaires, interactions JavaScript et opérations sur le DOM.', projects: [] },
  { period: 'Mai–juin 2022', title: 'Structurer un back-end', text: 'Programmation orientée objet, SQL et PDO, architecture MVC avec oShop, puis dialogue entre API Laravel et interface JavaScript avec TodoList.', projects: ['oshop', 'todolist'] },
  { period: 'Juin–juillet 2022', title: 'Développer un thème WordPress', text: 'Adapter des gabarits et hooks à une interface éditoriale. oNews prolonge le travail d’intégration du début de formation.', projects: ['onews-wordpress'] },
  { period: 'Été 2022', title: 'Se spécialiser en Symfony', text: 'Doctrine, Twig, formulaires, migrations et autorisations. O’flix sert de fil rouge pour relier ces sujets.', projects: ['symfo-flix'] },
  { period: 'Août–novembre 2022', title: 'Construire en équipe', text: 'MyPatrimonio applique la modélisation et les règles d’accès à la gestion locative.', projects: ['mypatrimonio'] },
  { period: 'Depuis novembre 2026', title: 'Approfondir le fullstack JS/TS', text: 'React, Next.js, algorithmique, accessibilité et persistance, mis en pratique dans les missions sélectionnées.', projects: ['fisheye', 'les-petits-plats', 'ohmyfood'] },
]

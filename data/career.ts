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
    status: 'Formation en cours',
    highlight: 'Formation Fullstack en cours',
    description: 'Spécialisation Full JS / Front-end avancé. Certification RNCP42641 de niveau 6 en préparation.',
  },
  {
    id: 'aura-web',
    period: 'Avril 2023 – juin 2026',
    organization: 'Aura Web',
    role: 'Développeur web freelance',
    status: 'Activité terminée',
    description: 'Analyse des besoins, relation client, développement avec WordPress et Symfony, mise en ligne et gestion des prestations.',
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
    description: 'Titre professionnel Bac+2, spécialisation PHP / Symfony.',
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

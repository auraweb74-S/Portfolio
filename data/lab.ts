import type { Artwork } from './projects'
import type { PortfolioImage } from './profile'

type LabNote = {
  slug: string
  artwork: Artwork
  area: string
  status: string
  title: string
  summary: string
  observations: string
  perspective: string
  image?: PortfolioImage & { caption: string }
  commands?: string
  project?: { slug: string; label: string }
}

export const labNotes: LabNote[] = [
  {
    slug: 'linux-environnement-developpement', artwork: 'circuit', area: 'Poste de développement', status: 'Documenté',
    title: 'Linux et environnement local',
    summary: 'Je travaille sur un Lenovo ThinkCentre sous Linux Mint. Je m’appuie sur le terminal, Git et les manifestes des projets pour reprendre un environnement de développement.',
    observations: 'Le relevé du poste identifie Linux Mint 21.1. Les dépôts documentent le versionnement et la gestion des dépendances. J’utilise aussi Timeshift pour des instantanés du système.',
    perspective: 'Documenter la fréquence des instantanés et les résultats d’un essai de restauration. Une photo du poste ou un relevé de terminal sur un environnement de démonstration pourra accompagner la fiche.',
    commands: 'git status --short --branch\ncat /etc/os-release',
  },
  {
    slug: 'raspberry-pi-reseaux', artwork: 'network', area: 'Systèmes et réseaux', status: 'Expérimentation personnelle',
    title: 'Raspberry Pi et Tailscale',
    summary: 'Premiers essais sur un Raspberry Pi et prise en main de Tailscale pour me familiariser avec les outils réseau.',
    observations: 'Cette note consigne une prise en main. Le montage, le modèle, le système et le scénario réseau restent à préciser avant de pouvoir partager un résultat.',
    perspective: 'Présenter un scénario confirmé à l’aide d’une photo du montage ou d’un schéma indiquant les rôles des appareils.',
  },
  {
    slug: 'depannage-informatique', artwork: 'recovery', area: 'Dépannage', status: 'Expérience personnelle',
    title: 'Démarrage sur une clé Linux Live',
    summary: 'Préparation d’une clé de démarrage et essai sur un ordinateur HP pour vérifier l’accès aux données depuis l’environnement Live.',
    observations: 'Le récit couvre le démarrage et la vérification d’accès. Les questions de sauvegarde et de chiffrement font partie du contexte de diagnostic.',
    perspective: 'Reconstituer la procédure sur un environnement de démonstration et illustrer le menu de démarrage ou le matériel utilisé.',
  },
  {
    slug: 'auraprogress', artwork: 'dashboard', area: 'Prototype', status: 'Essais personnels',
    title: 'AuraProgress',
    summary: 'Prototype de suivi de projets testé sous Windows. J’ai formulé les besoins, piloté le travail assisté et testé les propositions. L’IA a écrit l’intégralité du code.',
    observations: 'Le prototype explore le suivi de progression et l’organisation des projets. L’utilisation de PowerShell et WPF reste à confirmer dans les sources.',
    perspective: 'Documenter un besoin, un essai et une demande de correction, avec une capture sur des données de démonstration.',
  },
  {
    slug: 'ia-automatisation', artwork: 'nodes', area: 'Méthode', status: 'Documenté',
    title: 'IA et vérification humaine',
    summary: 'J’utilise ChatGPT et Codex pour analyser et documenter le code, puis je relis les propositions. Les Petits Plats fournit un exemple de comparaison des comportements pendant un refactoring.',
    observations: 'Le README rapporte la comparaison assistée de 2 926 scénarios ancien et nouveau moteur. La comparaison a été faite à part du dépôt. Les cours ont aussi abordé la revue des dépendances, les effets de bord et les vérifications manuelles.',
    perspective: 'Partager un exemple de revue depuis mon journal d’usage et poursuivre la veille sur l’automatisation et les modèles locaux.',
    project: { slug: 'les-petits-plats', label: 'Lire l’étude des Petits Plats' },
  },
]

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
  perspective?: string
  image?: PortfolioImage & { caption: string }
  commands?: string
  project?: { slug: string; label: string }
}

export const labNotes: LabNote[] = [
  {
    slug: 'linux-environnement-developpement', artwork: 'circuit', area: 'Poste de développement', status: 'Environnement de travail',
    title: 'Linux et environnement local',
    summary: 'Je développe sous Linux Mint sur un Lenovo ThinkCentre. Lorsque je reprends un projet, je vérifie le système, la branche Git et les dépendances avant de le lancer.',
    observations: 'Mon relevé de poste indique Linux Mint 21.1. Je m’appuie sur les manifestes et leurs fichiers de verrouillage pour retrouver les versions des dépendances. J’utilise aussi Timeshift pour prendre des instantanés du système.',
    perspective: 'Je souhaite consacrer un essai à la restauration d’un instantané pour mieux comprendre le périmètre de la sauvegarde.',
    commands: 'git status --short --branch\ncat /etc/os-release',
  },
  {
    slug: 'raspberry-pi-reseaux', artwork: 'network', area: 'Systèmes et réseaux', status: 'Expérimentation personnelle',
    title: 'Raspberry Pi et Tailscale',
    summary: 'J’ai fait mes premiers essais sur un Raspberry Pi et pris en main Tailscale pour me familiariser avec les outils réseau.',
    observations: 'Je m’intéresse aux rôles des appareils et aux conditions d’accès entre eux. La prise en main de Tailscale me donne un point de départ pour approfondir ces questions.',
    perspective: 'J’aimerais comparer le comportement d’une connexion locale et celui d’un accès distant dans un environnement de test.',
  },
  {
    slug: 'depannage-informatique', artwork: 'recovery', area: 'Dépannage', status: 'Expérience personnelle',
    title: 'Démarrage sur une clé Linux Live',
    summary: 'J’ai préparé une clé Linux Live et démarré un ordinateur HP dessus pour vérifier si les données restaient accessibles depuis cet environnement.',
    observations: 'J’ai distingué le démarrage de l’ordinateur et l’accès aux données. Cette démarche m’aide à délimiter le problème avant d’envisager une opération sur le disque.',
  },
  {
    slug: 'auraprogress', artwork: 'dashboard', area: 'Prototype', status: 'Essais personnels',
    title: 'AuraProgress',
    summary: 'J’ai prototypé sous Windows un outil de suivi de projets. J’ai formulé les besoins, piloté le travail assisté et testé les propositions. L’IA a écrit l’intégralité du code.',
    observations: 'Je me suis concentré sur la façon de représenter les projets et leur progression. Mes essais m’ont servi à confronter le comportement obtenu à l’usage que j’avais en tête.',
  },
  {
    slug: 'ia-automatisation', artwork: 'nodes', area: 'Méthode', status: 'Pratique documentée',
    title: 'IA et vérification humaine',
    summary: 'J’utilise ChatGPT et Codex pour m’aider à analyser et à documenter du code. Je relis les propositions et je vérifie les changements avec les contrôles du projet.',
    observations: 'Pour le refactoring des Petits Plats, j’ai utilisé une assistance IA pour comparer le comportement de l’ancien et du nouveau moteur sur 2 926 scénarios. J’ai utilisé cette comparaison ponctuelle pour vérifier la logique de filtrage.',
    perspective: 'Je poursuis ma veille sur l’automatisation et les modèles locaux, en gardant la vérification des résultats dans ma démarche.',
    project: { slug: 'les-petits-plats', label: 'Lire l’étude des Petits Plats' },
  },
]

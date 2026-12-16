import type { PortfolioImage } from './profile'

export type Screenshot = PortfolioImage & { caption: string; credit?: string }

export type ScreenshotGroup = {
  title: string
  images: Screenshot[]
}

type ProjectMedia = {
  cardImage: Screenshot
  coverImage: Screenshot
  screenshots: ScreenshotGroup[]
}

const mohairCredit = 'Interface · Steve Saunier. Visuels · Le Mohair de Champfleury.'
const courseCredit = 'Interface · Steve Saunier. Médias · ressources pédagogiques OpenClassrooms.'

const mohairHome: Screenshot = {
  src: '/images/projets/mohair-de-champfleury/01-accueil.webp', width: 1440, height: 1000,
  alt: 'Accueil du Mohair de Champfleury avec une photographie de chèvres Angora et le lien vers les produits.',
  caption: 'L’accueil présente l’élevage et mène au catalogue ou aux prochains marchés.',
  credit: mohairCredit,
}

const fisheyeProfile: Screenshot = {
  src: '/images/projets/fisheye/02-profil-galerie.webp', width: 1440, height: 1000,
  alt: 'Profil fictif avec une galerie de photographies triée par popularité.',
  caption: 'Le profil réunit les médias, leur ordre de tri et les compteurs de likes.',
  credit: courseCredit,
}

const recipeSearch: Screenshot = {
  src: '/images/projets/les-petits-plats/02-recherche.webp', width: 1440, height: 1000,
  alt: 'La recherche citron affiche neuf recettes et les premières cartes correspondantes.',
  caption: 'La recherche textuelle « citron » ramène le compteur à neuf recettes.',
  credit: courseCredit,
}

export const projectCaptures: Record<'mohair-de-champfleury' | 'fisheye' | 'les-petits-plats', ProjectMedia> = {
  'mohair-de-champfleury': {
    coverImage: mohairHome,
    cardImage: {
      src: '/images/projets/mohair-de-champfleury/carte-paysage.webp', width: 960, height: 520,
      alt: 'Accueil du Mohair de Champfleury sur une photographie de chèvres Angora.',
      caption: 'Vitrine du Mohair',
      credit: mohairCredit,
    },
    screenshots: [
      {
        title: 'Vitrine et catalogue',
        images: [
          mohairHome,
          {
            src: '/images/projets/mohair-de-champfleury/02-catalogue.webp', width: 1440, height: 1000,
            alt: 'Entrée du catalogue avec la rubrique des pelotes et une photographie des coloris.',
            caption: 'Le catalogue organise la découverte par familles de produits.',
            credit: mohairCredit,
          },
        ],
      },
      {
        title: 'Variantes et récapitulatif',
        images: [
          {
            src: '/images/projets/mohair-de-champfleury/03-configurateur.webp', width: 1440, height: 1000,
            alt: 'Cartes de pelotes avec le menu Coloris ouvert sur la référence écrue.',
            caption: 'Le choix du coloris se fait sur la fiche avant l’ajout à la sélection.',
            credit: mohairCredit,
          },
          {
            src: '/images/projets/mohair-de-champfleury/04-selection-total.webp', width: 1440, height: 926,
            alt: 'Tiroir avec deux pelotes écrues, des gants cuivre en taille 7 et un total indicatif de 55 euros.',
            caption: 'Une sélection d’essai regroupe les variantes et quantités et calcule le total indicatif.',
            credit: mohairCredit,
          },
        ],
      },
      {
        title: 'Demande de disponibilité et consultation mobile',
        images: [
          {
            src: '/images/projets/mohair-de-champfleury/05-demande-preremplie.webp', width: 769, height: 817,
            alt: 'Formulaire aux coordonnées vides dont le message reprend les articles choisis et demande de confirmer leur disponibilité.',
            caption: 'Le formulaire reprend la sélection dans un message éditable. La disponibilité reste à confirmer par l’artisane.',
            credit: mohairCredit,
          },
          {
            src: '/images/projets/mohair-de-champfleury/06-catalogue-mobile.webp', width: 390, height: 844,
            alt: 'Carte produit sur mobile avec le bandeau de sélection et son total indicatif.',
            caption: 'Sur mobile, le récapitulatif reste accessible depuis le catalogue.',
            credit: mohairCredit,
          },
        ],
      },
    ],
  },
  fisheye: {
    coverImage: fisheyeProfile,
    cardImage: {
      src: '/images/projets/fisheye/carte-paysage.webp', width: 960, height: 520,
      alt: 'Profil fictif dans FishEye au-dessus de trois photographies.',
      caption: 'Profil et galerie',
      credit: courseCredit,
    },
    screenshots: [
      {
        title: 'Annuaire et profils',
        images: [
          {
            src: '/images/projets/fisheye/01-annuaire.webp', width: 1440, height: 1000,
            alt: 'Annuaire FishEye montrant six profils fictifs et leurs illustrations.',
            caption: 'Chaque entrée de l’annuaire mène à un profil dynamique. Les profils de la capture sont fictifs.',
            credit: courseCredit,
          },
          fisheyeProfile,
        ],
      },
      {
        title: 'Tri et visionneuse multimédia',
        images: [
          {
            src: '/images/projets/fisheye/03-tri-titre.webp', width: 1440, height: 1000,
            alt: 'Galerie FishEye avec le tri Titre sélectionné.',
            caption: 'Le tri par titre réorganise la galerie du profil.',
            credit: courseCredit,
          },
          {
            src: '/images/projets/fisheye/04-visionneuse.webp', width: 1440, height: 1000,
            alt: 'Vidéo ouverte dans la visionneuse FishEye, entourée des commandes de navigation et de fermeture.',
            caption: 'La visionneuse ouvre une vidéo et propose les commandes accessibles au clavier.',
            credit: courseCredit,
          },
        ],
      },
      {
        title: 'Persistance des likes et consultation mobile',
        images: [
          {
            src: '/images/projets/fisheye/05-like-persistant.webp', width: 1440, height: 1000,
            alt: 'Galerie rechargée après l’ajout d’un like, avec les compteurs du média et du profil.',
            caption: 'Après rechargement, le like ajouté est toujours présent dans la base de démonstration isolée.',
            credit: courseCredit,
          },
          {
            src: '/images/projets/fisheye/06-profil-mobile.webp', width: 390, height: 844,
            alt: 'Profil FishEye sur mobile, avec un sélecteur de tri et une première photographie.',
            caption: 'Le profil et ses commandes précèdent la galerie sur petit écran.',
            credit: courseCredit,
          },
        ],
      },
    ],
  },
  'les-petits-plats': {
    coverImage: recipeSearch,
    cardImage: {
      src: '/images/projets/les-petits-plats/carte-paysage.webp', width: 960, height: 520,
      alt: 'Recherche citron et filtres Citron et Blender dans Les Petits Plats.',
      caption: 'Recherche et filtres',
      credit: courseCredit,
    },
    screenshots: [
      {
        title: 'Accueil et recherche textuelle',
        images: [
          {
            src: '/images/projets/les-petits-plats/01-accueil.webp', width: 1440, height: 1000,
            alt: 'Accueil des Petits Plats avec une barre de recherche suivie des premières cartes de recettes.',
            caption: 'Le moteur de recherche, les sélecteurs et le compteur accompagnent le catalogue dès l’accueil.',
            credit: courseCredit,
          },
          recipeSearch,
        ],
      },
      {
        title: 'Filtres combinés et fiche de recette',
        images: [
          {
            src: '/images/projets/les-petits-plats/03-filtres-et-compteur.webp', width: 1440, height: 1000,
            alt: 'La recherche citron et les filtres Citron et Blender ne laissent qu’une recette, Shake Banane Kiwi.',
            caption: 'Le texte et deux filtres se combinent. Le compteur passe à une recette.',
            credit: courseCredit,
          },
          {
            src: '/images/projets/les-petits-plats/04-fiche-recette.webp', width: 1440, height: 1000,
            alt: 'Fiche du Shake Banane Kiwi, avec photographie, ingrédients et étapes.',
            caption: 'La fiche affiche le détail de la recette sélectionnée sur une route dédiée.',
            credit: courseCredit,
          },
        ],
      },
      {
        title: 'Catalogue sur mobile',
        images: [
          {
            src: '/images/projets/les-petits-plats/05-recherche-mobile.webp', width: 390, height: 844,
            alt: 'Catalogue mobile indiquant cinquante recettes au-dessus de la carte Limonade de Coco.',
            caption: 'Sur mobile, le compteur reste visible au-dessus des recettes disposées en une colonne.',
            credit: courseCredit,
          },
        ],
      },
    ],
  },
}

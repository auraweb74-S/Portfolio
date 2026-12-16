# Portfolio de Steve Saunier

Portfolio professionnel d’un développeur fullstack JavaScript / TypeScript, destiné aux candidatures autour d’Annecy et de Genève. Il présente des projets clients, des applications de formation, des expérimentations techniques et un parcours qui associe le développement web, la relation client et le management industriel.

## Démarrer

Prérequis de référence : Node.js 22 et npm 10.

```bash
npm ci
npm run dev
```

Ouvrir [le portfolio en local](http://localhost:3000). Pour vérifier un rendu de production, exécuter `npm run build` puis `npm run start`.

## Architecture

Le site utilise Next.js 16 (App Router), React 19, TypeScript, CSS Modules et ESLint 9. Les études de cas ont des routes prégénérées et des métadonnées propres. Le serveur lit les paramètres initiaux du catalogue et d’À propos. Les composants clients prennent en charge le menu, le thème, les filtres, les compétences, les dialogues, le parcours du Mohair, la démo de recettes et le formulaire.

| Emplacement | Rôle |
| --- | --- |
| `app/` | Pages, études de cas, Developer Lab, écran 404, sitemap, robots et carte sociale |
| `Components/Portfolio/` | Portrait, visuels, visionneuse, icônes et apparitions à l’écran |
| `Components/ProjectCard/` | Cartes réutilisées sur l’accueil, le catalogue et les parcours connexes |
| `data/projects.ts`, `data/catalogue-options.ts` | Réalisations publiques, catégories et statuts |
| `data/technologies.ts`, `data/skills.ts` | Identifiants techniques, alias de recherche et compétences |
| `data/profile.ts`, `data/career.ts`, `data/lab.ts` | Identité, langues, expériences, formations, certifications et notes du Lab |
| `lib/catalogue.ts` | Encodage des critères, normalisation et combinaison des filtres |
| `lib/seo.ts`, `lib/cv.ts` | Indexation, métadonnées et téléchargement du CV |

Le catalogue synchronise les critères avec l’historique natif du navigateur. Les filtres et la remise à zéro créent une entrée. Une session de saisie regroupe les frappes dans une seule entrée. Le catalogue accepte aussi une soumission GET. Les liens depuis une compétence ajoutent `apport=personnel` pour écarter les technologies qui relèvent uniquement d’un travail d’équipe. Les résultats, la fiche et le sitemap partagent les mêmes slugs.

## Ajouter une réalisation

1. Préparer les brouillons, preuves et ressources de travail dans le dossier local ignoré `mission-portfolio-tezdev/`. Ajouter une entrée à `data/projects.ts` après validation de sa diffusion.
2. Choisir un slug unique, une catégorie et un statut. Utiliser les identifiants de `data/technologies.ts`. Un libellé de version est facultatif. Pour une technologie attribuée au collectif, préciser `scope: 'team'`.
3. Renseigner les liens publics et les contributions vérifiables. Placer les WebP autorisés dans `public/images/projets/<slug>/`. Dans `data/project-captures.ts`, renseigner les dimensions, le texte alternatif, la légende et le crédit de chaque visuel. Utiliser `cardImage` pour le recadrage de la carte et `screenshots` pour les groupes d’images détaillées. La première vue du premier groupe sert de repli pour une carte sans recadrage. Sans capture, le site affiche l’illustration d’origine.
4. Activer `featured: true` pour sélectionner le projet sur l’accueil. Relancer le build et vérifier les liens depuis le parcours ou les compétences.

## Personnaliser le site

Les couleurs, espacements et primitives partagés se trouvent dans `app/globals.css`. Chaque CSS Module règle sa composition. Les illustrations originales sont dans `public/images/illustrations/`. La police Inter est chargée localement par `next/font/local`. Les thèmes suivent initialement le système. Le choix manuel est enregistré localement et lu avant le premier affichage. Les apparitions démarrent à l’entrée dans le viewport quand les préférences d’animation le permettent.

Pour remplacer le portrait, placer le fichier autorisé dans `public/images/` et mettre à jour le chemin, le texte alternatif et les dimensions de `profile.portrait`.

## Activer le contact après validation

Le formulaire valide la saisie localement et propose l’adresse email directe. Le serveur renvoie HTTP 503 tant que le transport reste à configurer. Après choix du service et validation de la confidentialité, raccorder son transport côté serveur dans `lib/contact-delivery.ts`, avec une protection antispam, des limites d’usage adaptées et un transport qui confirme réellement la remise au prestataire. La route borne la taille du message et valide l’origine, le format JSON et les champs. Garder les secrets dans l’environnement serveur et ne pas journaliser les messages. Vérifier la rétention et le traitement des données par le prestataire avant activation.

## Mettre à jour le CV

L’accueil et le parcours affichent le lien quand le serveur trouve un PDF. Pour relire une version provisoire, renseigner le chemin absolu du fichier et démarrer le serveur de développement en boucle locale.

```bash
PORTFOLIO_LOCAL_CV_FILE="/chemin/absolu/vers/le-cv-de-revue.pdf" npm run dev -- --hostname 127.0.0.1
```

Le build de production ignore cette variable. Après approbation, placer la version définitive dans `assets/cv/Steve-Saunier-CV.pdf` avant la compilation. L’adresse de téléchargement reste `/cv/Steve-Saunier-CV.pdf`. En l’absence du fichier approuvé, les liens sont masqués et la route répond 404.

## Vérifier les modifications

```bash
npx next typegen
npx tsc --noEmit
npm run lint
npm run build
npm audit
npm audit --omit=dev
git status
git diff --stat
```

`next typegen` prépare les types générés sur un clone qui n’a encore exécuté ni le serveur de développement ni le build. Vérifier ensuite les pages statiques, les fiches publiques, les brouillons, les anciennes adresses et la navigation au clavier.

## Préparer le déploiement

- Choisir un hébergement compatible avec l’App Router de Next.js. Les fiches sont prégénérées et l’hébergement doit aussi prendre en charge les redirections et les routes de métadonnées. Sur un serveur Node.js, lancer `npm ci`, `npm run build` et `npm run start`.
- Pour le build de production, définir `PORTFOLIO_URL` avec l’origine HTTPS finale, puis `PORTFOLIO_INDEXABLE=true` lorsque le domaine et le contenu sont validés. L’origine sert à construire les adresses canoniques, les liens des cartes sociales et celles du sitemap.
- En prévisualisation, laisser `PORTFOLIO_INDEXABLE` désactivé. L’application renvoie alors des métadonnées `noindex, nofollow`, un sitemap vide et un `robots.txt` qui bloque l’exploration. Pour une prévisualisation confidentielle, activer aussi la protection d’accès de l’hébergeur.
- Après publication, contrôler les réponses de `/robots.txt`, `/sitemap.xml` et `/carte-sociale` sur le domaine final. L’ancienne page `/formation` redirige vers `/parcours` et `/a_propos` redirige vers `/a-propos`. Les anciennes fiches fictives n’ont pas d’équivalent et renvoient une 404.

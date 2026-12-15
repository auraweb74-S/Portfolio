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

Le site utilise Next.js 16 (App Router), React 19, TypeScript, CSS Modules et ESLint 9. Next.js génère les pages publiques à la compilation. Le menu utilise React côté navigateur pour l’ouverture sur mobile et l’état actif. Les autres composants du portfolio sont rendus côté serveur.

Le portfolio a fait l’objet de vérifications techniques, de tests responsive, de contrôles d’accessibilité et de mesures de performance Lighthouse.

| Emplacement | Rôle |
| --- | --- |
| `app/` | Layout, pages, fiches, écran 404, sitemap, robots et carte sociale |
| `Components/` | Navigation, pied de page, étiquettes et cartes de réalisations |
| `data/profile.ts` | Identité, coordonnées publiques, compétences, langues et ressources du profil |
| `data/projects.ts` | Catégories, statuts, types et contenu des fiches |
| `data/career.ts` | Expériences, formations et certifications |
| `lib/seo.ts` | Configuration de l’indexation et générateur de métadonnées |
| `lib/cv.ts` et `app/cv/` | Disponibilité du CV et téléchargement à une adresse stable |

```mermaid
flowchart LR
    A["data/projects.ts"] --> B["publishedProjects"]
    B --> C["Accueil et catalogue"]
    B --> D["Fiches statiques /projets/[slug]"]
    B --> E["Sitemap de production"]
```

TypeScript était déjà présent comme dépendance transitive de l’outillage ESLint. Il devient une dépendance de développement explicite, avec les définitions de types de React, React DOM et Node.js. Le chargement de la police, le traitement des futures images, les redirections et le rendu de la carte sociale utilisent les fonctionnalités de Next.js.

## Ajouter une réalisation

1. Ajouter une entrée dans `data/projects.ts` avec un slug unique en minuscules, composé de mots séparés par des tirets. Choisir l’univers, puis utiliser `visibility: 'draft'` pendant la préparation.
2. Pour publier, renseigner `visibility: 'published'`, le statut et le résumé. Compléter les champs réellement documentés, comme le contexte, la contribution personnelle ou les fonctionnalités. Les champs facultatifs vides ne s’affichent pas.
3. Utiliser uniquement des URL publiques pour `demo` et `github`. Une capture validée se place dans `public/images/`, en WebP ou AVIF sans métadonnées sensibles. Renseigner `src`, `width`, `height` et `alt` dans `screenshots`. La première capture remplace automatiquement l’illustration de la carte. Pour un recadrage distinct, ajouter `thumbnail` avec son chemin et ses dimensions. `caption` et `credit` permettent de légender et d’attribuer l’image dans la fiche.
4. Activer `featured: true` pour faire apparaître la fiche sur l’accueil. Relancer le build, puis vérifier sa carte, sa fiche et ses métadonnées.

Les brouillons restent dans le fichier de données et sont filtrés avant la génération du catalogue, des pages statiques et du sitemap. Leur URL retourne une 404. Comme le dépôt est public, les notes de brouillon doivent rester publiables. Conserver les sources privées et les documents confidentiels hors du dépôt.

## Personnaliser le site

Les couleurs, les espacements partagés et les styles de base se trouvent dans `app/globals.css`. Chaque CSS Module règle la composition de sa page ou de son composant. Les illustrations de remplacement sont dessinées en CSS et SVG dans `Components/ProjectCard/`. La police Inter est chargée localement par `next/font/local` et accompagnée de sa licence dans `app/fonts/`.

Pour remplacer le portrait, placer le fichier autorisé dans `public/images/` et mettre à jour le chemin, le texte alternatif et les dimensions de `profile.portrait`. Documenter les sources et les droits des visuels utilisés.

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

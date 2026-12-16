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

Le formulaire envoie la saisie directement à Web3Forms depuis le navigateur. hCaptcha se charge sur demande. Web3Forms vérifie le jeton et applique les réglages antispam du formulaire. Sans clé configurée, l’adresse email directe reste disponible.

1. Confirmer dans Web3Forms l’adresse de réception, hCaptcha et le filtre antispam strict. Copier la clé d’accès publique dans `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`, via les variables d’environnement du projet Vercel pour **Production** et éventuellement **Preview**. En local, utiliser `.env.local`. Garder la valeur hors du dépôt. [Configuration sur Vercel](https://vercel.com/docs/environment-variables/managing-environment-variables)
2. Après validation de la notice, déployer la version autorisée avec cette variable disponible à la compilation. Depuis le domaine de production, effectuer un envoi manuel et vérifier la réception dans Gmail et l’adresse de réponse. Web3Forms peut refuser certains sous-domaines hébergés. Si le domaine est refusé, contacter Web3Forms pour confirmer la compatibilité avec l’offre Free. [Dépannage Web3Forms](https://docs.web3forms.com/getting-started/troubleshooting)

La [notice de confidentialité](app/confidentialite/page.tsx) indique le réglage de conservation des soumissions Web3Forms à sept jours et la politique validée pour Gmail. Les messages d’un échange ordinaire y sont conservés six mois après sa clôture, sauf si l’échange doit se poursuivre ou si une obligation légale impose une conservation plus longue. L’effacement effectif chez les prestataires reste à vérifier. Vérifier aussi la base légale, les conditions de traitement, les destinataires, les modalités d’exercice des droits et les garanties de transfert de Web3Forms, hCaptcha et Gmail. [Politique Web3Forms](https://web3forms.com/privacy) · [Conditions Web3Forms](https://web3forms.com/terms) · [Accord de traitement Web3Forms](https://web3forms.com/dpa) · [Informations à fournir selon la CNIL](https://www.cnil.fr/fr/conformite-rgpd-information-des-personnes-et-transparence)

hCaptcha documente notamment des traceurs liés aux statistiques techniques, au répartiteur de charge, à la sécurité et à l’accessibilité (`hmt_id`, `hc_accessibility`). Le composant demande une action explicite avant chargement et permet de désactiver le widget. Les options User Journeys et Sentry du SDK React sont désactivées. Lors de la validation de production, relever dans un navigateur vierge les requêtes, cookies et autres stockages réellement activés avant autorisation, après autorisation, après résolution et après désactivation. Confirmer les finalités et durées observées, les conditions d’un consentement valable ou d’une exemption et les effets du retrait sur les traceurs déjà déposés. L’email direct reste accessible quel que soit le choix. [Politique hCaptcha](https://www.hcaptcha.com/privacy) · [Lignes directrices de la CNIL sur les traceurs](https://www.cnil.fr/sites/default/files/atoms/files/lignes_directrices_de_la_cnil_sur_les_cookies_et_autres_traceurs.pdf)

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

# Portfolio — Développeur Web Full Stack

Première version d'un portfolio professionnel en français, avec Next.js (App Router), React, TypeScript, Sass et SCSS Modules. Aucun service externe ni police téléchargée n'est nécessaire au rendu.

## Installation (Windows / PowerShell)

Prérequis : Node.js 20.9 minimum (Node.js 22 recommandé) et npm.

```powershell
npm install
npm run dev
```

Ouvrir http://localhost:3000.

```powershell
npm run typecheck
npm run build
npm run start
```

Les versions sont déclarées dans `package.json` ; le premier `npm install` génère `package-lock.json`. Conserver ensuite ce fichier dans Git.

## Personnalisation avant publication

Toutes les données de présentation sont centralisées dans `lib/portfolio.ts` :

- `profile` : nom complet, initiales, titre, présentation, email professionnel, GitHub, LinkedIn, disponibilité et chemin du CV PDF.
- `skills` : catégories et technologies, notamment PHP, WampServer et Looping / Merise (MCD, MLD).
- `projects` : descriptions, statut, fonctionnalités, technologies, rôle, liens GitHub et démo, image.
- `education` : intitulés officiels, établissements, dates, diplômes et liens de certification vérifiables.
- `experience` : expériences professionnelles réelles ; la section CV est masquée tant que la liste est vide.

Les liens non renseignés ne sont pas inventés. Le CV HTML est imprimable via le navigateur ; pour fournir un PDF officiel, ajouter `public/cv.pdf` puis définir `profile.cvPdf = '/cv.pdf'`. Remplacer les visuels typographiques provisoires en déposant les captures réelles dans `public/projects/`, puis en ajoutant par exemple `image: '/projects/kasa.webp'` à l'objet correspondant. Ne pas publier de documents contenant des données personnelles inutiles.

## Structure

- `app/` : accueil, à propos, compétences, projets, fiches individuelles, formations, CV et contact.
- `components/` : navigation, thème persistant, filtres, cartes et bouton d'impression.
- `lib/portfolio.ts` : données éditoriales.
- `app/globals.scss` : identité visuelle, thème clair/sombre, responsive et impression.

## Périmètre V1

Site multipage, responsive, navigation clavier, métadonnées par page, thèmes clair/sombre persistants, six projets avec filtre et détails, CV imprimable. La page contact utilise des liens directs configurables, pas de formulaire serveur ; aucun envoi d'e-mail fictif. La traduction anglaise, les tests automatisés et l'intégration de captures réelles restent à réaliser. La délivrance du titre OpenClassrooms est à confirmer avant d'afficher un diplôme comme obtenu.

## Déploiement

Une fois les données complétées et le build validé localement, créer un dépôt GitHub puis importer celui-ci dans Vercel. Next.js est détecté automatiquement. Aucun secret serveur n'est nécessaire pour cette version.

## Vérification

Le réseau npm n'était pas accessible dans l'environnement de création ; les dépendances n'ont pas pu être installées et le build n'a pas été exécuté ici. Exécuter les commandes de vérification ci-dessus sur votre machine.

# Portfolio · Abdallah Borji

Portfolio et CV en ligne d’Abdallah Borji, étudiant en Pré-MSc à Epitech, orienté développement logiciel, data et web.

Le site présente mes projets, mon parcours et mes compétences, avec un CV téléchargeable, dans le cadre de ma recherche d’une alternance de deux ans à partir de janvier 2027. C’est un site statique de plusieurs pages, responsive, accessible et publié automatiquement sur GitHub Pages : https://abdallah94212.github.io/

## Pages

| Page | Contenu |
| --- | --- |
| `/` | Accroche, présentation avec photo, projets, parcours (stage, emploi, distinction), compétences, centres d’intérêt, coordonnées et formulaire de contact. |
| `/projets/<slug>/` | Une étude de cas par projet : contexte et objectif, technologies, captures, lien vers le code et ce que j’en retiens. |
| `/cv/` | Le CV sur une page A4, avec impression et téléchargement en PDF. |
| `/404` | Page introuvable, avec des liens vers le reste du site. |

Toutes les pages partagent le même en-tête (menu complet sur ordinateur, menu déroulant sur mobile) et le même pied de page.

## Technologies

| Outil | Usage |
| --- | --- |
| [Astro](https://astro.build) 7 | Génération des pages en HTML statique, composants, optimisation des images (AVIF, WebP, plusieurs tailles). |
| TypeScript | Données du site et scripts côté navigateur. |
| CSS | Styles scopés par composant, variables communes dans `src/styles/global.css` (thèmes clair et sombre). |
| [GSAP](https://gsap.com) et [Lenis](https://lenis.darkroom.engineering) | Animations liées au défilement et défilement doux, désactivés si le système demande moins de mouvement. |
| [Web3Forms](https://web3forms.com) | Envoi du formulaire de contact par e-mail, sans serveur à maintenir. |
| [Playwright](https://playwright.dev) | Génération du CV en PDF à partir de la page `/cv/` (développement uniquement). |
| GitHub Pages et GitHub Actions | Hébergement depuis la branche `gh-pages`, mise à jour automatique à chaque push. |

Le site fonctionne sans JavaScript : le contenu est entièrement présent dans le HTML généré. Les scripts ajoutent le thème, le menu mobile, l’envoi du formulaire et les animations.

## Organisation du dépôt

```text
.github/workflows/deploy.yml   Publication automatique à chaque push sur main
public/                        Fichiers servis tels quels : CV en PDF, favicon, image de partage
scripts/cv-pdf.mjs             Génère public/CV-Abdallah-Borji.pdf
scripts/deploy.mjs             Construit le site et le publie sur la branche gh-pages
src/
├── data/                      Tout le contenu du site
│   ├── profile.ts             Identité, parcours, compétences, langues, centres d’intérêt
│   ├── projects.ts            Projets, études de cas et autres dépôts
│   ├── cv.ts                  Textes du CV, versions courte et complète
│   └── logos.ts               Logos des langages et outils du CV
├── assets/                    Images optimisées au build : photo, captures des projets, logos
├── components/
│   ├── layout/                En-tête et pied de page
│   ├── home/                  Sections de l’accueil (Hero, About, Projects, Journey…)
│   ├── cv/                    Affiche du CV (CvPoster) et document imprimable (CvSheet)
│   └── ui/                    Éléments réutilisés : icône, logo, capture d’écran
├── layouts/BaseLayout.astro   Structure commune : <head>, SEO, en-tête, pied de page
├── pages/                     Une route par fichier, plus sitemap.xml et robots.txt
├── scripts/
│   ├── main.ts                Chargé partout : thème, menu, contact, CV
│   ├── motion.ts              Animations, chargées sur l’accueil et les études de cas
│   ├── lib/                   Préférences utilisateur, défilement, configuration de GSAP
│   └── modules/               Un comportement par fichier
├── lib/                       Utilitaires partagés (adresses, typographie française)
└── styles/global.css          Variables, styles de base et éléments communs
```

Le contenu est séparé de la mise en page : modifier un texte, un projet ou une compétence se fait dans `src/data/`, et les pages se régénèrent à partir de ces données.

## Lancer le projet

Prérequis : Node.js 22.12 ou plus récent.

```bash
npm install        # installe les dépendances
npm run dev        # serveur de développement sur http://localhost:4321
npm run build      # génère le site dans dist/
npm run preview    # sert dist/ pour vérifier le build
npm run check      # vérification TypeScript et Astro
npm run validate   # validation HTML des pages générées (après un build)
npm run cv:pdf     # build, puis génère le CV classique (ATS) en PDF dans public/
npm run cv:pdf:design -- <fichier.pdf>   # build, puis exporte le CV design en PDF
```

## Le CV

La page `/cv/` présente deux mises en page du même contenu (`src/data/cv.ts`) :

- **à l’écran**, une affiche A4 graphique (`CvPoster.astro`), affichée en entier avec un mode lecture agrandi ;
- **à l’impression et en PDF**, un document classique sur une colonne (`CvSheet.astro`), lisible par les logiciels de recrutement : vrai texte, rubriques standard, liens cliquables.

Le PDF proposé au téléchargement est généré par `npm run cv:pdf`, qui imprime la page avec Chrome et refuse un résultat de plus d’une page. Il est versionné dans `public/`, car il n’est pas produit pendant le déploiement : à régénérer après chaque modification du CV.

L’affiche peut aussi être exportée en PDF avec `npm run cv:pdf:design -- <fichier.pdf>` (rendu d’écran, une page A4). Ce fichier n’est pas publié sur le site.

## Déploiement

Le site est publié sur GitHub Pages par le workflow `.github/workflows/deploy.yml` à chaque push sur `main` (*Settings › Pages › Source : GitHub Actions*) : `withastro/action` construit le site, `actions/deploy-pages` le met en ligne.

Tous les liens internes passent par `url()` (`src/lib/url.ts`) : le site fonctionne à la racine d’un domaine comme dans un sous-dossier. Le sitemap et le `robots.txt` sont générés avec l’adresse de publication.

## Accessibilité et référencement

- HTML sémantique, titres hiérarchisés, lien d’évitement, focus visible sur tous les éléments interactifs, menu mobile utilisable au clavier.
- Texte alternatif sur chaque image porteuse de sens ; contrastes vérifiés dans les deux thèmes.
- Animations désactivées avec `prefers-reduced-motion`.
- Titre et description par page, URL canoniques, balises Open Graph, données structurées `Person`, `sitemap.xml` et `robots.txt` générés au build.

## Crédits

- Polices : Mona Sans, JetBrains Mono, VT323 et Silkscreen (SIL Open Font License), via Fontsource.
- Icônes : [Phosphor Icons](https://phosphoricons.com) (MIT).
- Logos des technologies : [Simple Icons](https://simpleicons.org) (CC0) et [Devicon](https://devicon.dev) pour SQL Server (MIT).
- Logo d’Epitech : propriété d’Epitech, utilisé pour indiquer la formation suivie.
- Captures des projets : réalisées en lançant chaque dépôt en local, sans retouche.

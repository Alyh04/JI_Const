# JI Construction

Site vitrine professionnel de l'entreprise **JI Construction** — BTP & bungalows modernes.

[![CI](https://github.com/Alyh04/JI_Const/actions/workflows/ci.yml/badge.svg)](https://github.com/Alyh04/JI_Const/actions/workflows/ci.yml)

## Description

Application web qui présente les activités de JI Construction :

- **Prestations BTP** : gros œuvre, charpente, rénovation, terrassement, aménagements extérieurs et maîtrise d'œuvre.
- **Bungalows & chalets** : présentation des modèles sur-mesure (L'Horizon, Le Lodge, L'Oasis Loft).
- **Demande de devis** : formulaire structuré envoyé par courriel.
- **Contact** : formulaire de contact avec ouverture du client mail.

Le site est une application **Next.js (App Router)** entièrement statique, stylée avec **Tailwind CSS v4** et **shadcn/ui**, animée avec **Framer Motion**.

## Prérequis

- [Node.js](https://nodejs.org/) ≥ 20.9.0 (testé avec la version 22)
- npm ≥ 10

## Installation

```bash
# 1. Cloner le dépôt
git clone https://github.com/Alyh04/JI_Const.git
cd JI_Const

# 2. Installer les dépendances
npm install

# 3. Configurer les variables d'environnement
cp .env.example .env.local

# 4. Lancer le serveur de développement
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Scripts

| Commande                | Description                                |
| ----------------------- | ------------------------------------------ |
| `npm run dev`           | Serveur de développement                   |
| `npm run build`         | Build de production                        |
| `npm run start`         | Serveur de production (après build)        |
| `npm run lint`          | Analyse statique ESLint                    |
| `npm run format`        | Formatage automatique Prettier             |
| `npm run format:check`  | Vérification du format                     |
| `npm run typecheck`     | Vérification des types TypeScript          |
| `npm run test`          | Tests unitaires Vitest (mode `run`)        |
| `npm run test:watch`    | Tests unitaires en mode watch              |
| `npm run test:coverage` | Tests unitaires avec rapport de couverture |
| `npm run check`         | Lint + typecheck + tests (passage unique)  |

## Commandes Git principales

```bash
# Créer une branche de fonctionnalité depuis develop
git checkout develop
git checkout -b feature/ma-fonctionnalite

# Développer, puis :
git add .
git commit -m "feat(scope): description de la modification"
git push -u origin feature/ma-fonctionnalite

# Merger dans develop
git checkout develop
git merge --no-ff feature/ma-fonctionnalite
```

Consultez [CONTRIBUTING.md](CONTRIBUTING.md) pour la stratégie de branches, les conventions de commit et le workflow complet.

## Structure des dossiers

```
.
├── .github/                  # CI/CD, templates d'issues et de PR
│   └── workflows/
│       ├── ci.yml            # Lint, format, types, tests, build
│       └── deploy.yml        # Déploiement Vercel
├── app/                      # Pages et routes (App Router)
│   ├── bungalows/            # Page Bungalows
│   ├── contact/              # Page Contact
│   ├── devis/                # Page Demande de devis
│   ├── prestations/          # Page Prestations
│   ├── globals.css           # Thème Tailwind et variables CSS
│   ├── layout.tsx            # Layout racine (Navbar, Footer, fonts)
│   └── page.tsx              # Page d'accueil
├── components/
│   ├── forms/                # Formulaires (contact, devis) + tests
│   ├── layout/               # Navbar, Footer
│   ├── sections/             # Sections de la page d'accueil
│   └── ui/                   # Composants UI réutilisables
├── hooks/                    # Hooks React (prévu)
├── lib/                      # Utilitaires métier et helpers + tests
├── public/                   # Images, vidéo, logo
├── docs/                     # Documentation technique
└── ...
```

## Technologies

| Domaine     | Technologie                                |
| ----------- | ------------------------------------------ |
| Framework   | Next.js 16 (App Router, React 19)          |
| Styles      | Tailwind CSS v4, tw-animate-css, shadcn/ui |
| Animations  | Framer Motion, Embla Carousel              |
| Icônes      | lucide-react, react-icons                  |
| Typographie | Geist (via next/font)                      |
| Qualité     | TypeScript, ESLint, Prettier, Vitest       |
| CI/CD       | GitHub Actions, Vercel                     |
| 3D          | three.js (disponible)                      |

## CI / Déploiement

Le pipeline [CI](.github/workflows/ci.yml) s'exécute à chaque **push** (branches `main` et `develop`) et sur chaque **Pull Request** :

1. Installation des dépendances (`npm ci`)
2. ESLint
3. Vérification Prettier
4. TypeScript (`tsc --noEmit`)
5. Tests unitaires (Vitest)
6. Build de production

Le [déploiement](.github/workflows/deploy.yml) envoie automatiquement la branche `main` en **production Vercel** et chaque Pull Request sur une **prévisualisation** isolée.

## Documentation

- [Analyse du projet](docs/ANALYSE_PROJET.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Stratégie Git](docs/GIT_STRATEGIE.md)
- [Rapport de génie logiciel](docs/RAPPORT_GENIE_LOGICIEL.md)
- [Plan de présentation](docs/PRESENTATION.md)

## Licence

© JI Construction. Tous droits réservés.

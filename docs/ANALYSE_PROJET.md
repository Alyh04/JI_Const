# Analyse du projet JI Construction

## 1. Vue d'ensemble

JI Construction est un **site vitrine** (une page d'accueil + 4 pages) pour une
entreprise de BTP française. Il présente les prestations, les modèles de
bungalows et propose deux formulaires (devis, contact).

## 2. Architecture

| Élément       | Détail                                      |
| ------------- | ------------------------------------------- |
| Framework     | Next.js 16 (App Router), React 19           |
| Style         | Tailwind CSS v4 + shadcn/ui (base-nova)     |
| Rendering     | 100 % statique (5 routes pré-rendues)       |
| Forms         | Composants client (React state)             |
| Assets        | 11 images + 1 vidéo (6,6 Mo) dans `public/` |
| Aucun backend | Pas de base de données, pas d'API           |

### Structure fonctionnelle

```
app/
├── page.tsx            → Accueil (Hero, réalisations, stats, services, bungalows)
├── prestations/        → Grille dépliante des 6 prestations BTP
├── bungalows/          → 3 modèles de bungalows (image + fiche)
├── devis/              → Formulaire de demande de devis
└── contact/            → Formulaire de contact
```

## 3. Points forts

- **Stack moderne et cohérente** : Next.js App Router, React 19, Tailwind v4, shadcn/ui.
- **Fichiers de config propres** : ESLint flat config, Prettier, TypeScript strict, alias `@/*`.
- **Découpage en composants** clair : `sections/`, `layout/`, `ui/`.
- **Design soigné** : thème complet (variables CSS oklch), dark mode via next-themes, animations Framer Motion.
- **Accessibilité de base** : labels associés aux champs, `required`, focus-visible.
- **Pages statiques** : excellentes performances au chargement.

## 4. Défauts techniques constatés

### 4.1 Qualité du code

- **ESLint : 7 erreurs et 11 warnings** (entités non échappées, imports inutilisés, `setState` dans un effet, `<img>` natif).
- **Code mort** : 7 fichiers UI non importés (carousel, gallery4, circular-testimonials, woven-light-hero, slide-button, page-transition, cta).
- **Formatage incohérent** : 36 fichiers non conformes à la configuration Prettier du projet.
- **Aucun test** : aucune vérification automatisée des utilitaires ou des formulaires.

### 4.2 Fonctionnalités

- **Les formulaires ne font rien** : `console.log` sur soumission (aucun envoi).
- Bouton « Fiche technique (PDF) » qui renvoie simplement vers la page Contact.
- Message « Mentions Légales » sans page correspondante.

### 4.3 Performance

- **Vidéo de fond `bg.mp4` de 6,6 Mo** servie telle quelle, sans poster ni compression.
- Images Unsplash non prioritaires (`priority` absent), pas de `sizes` optimisés.
- 2 occurrences du même bruit d'image en CSS (`url('/brique.jpg')`) répliquées dans plusieurs composants.

### 4.4 Git

- Historique minimal : 2 commits seulement (`feat: initial commit`, `ji construction`).
- Pas de stratégie de branches (tout sur `main`).
- Pas de messages conventionnels.
- Pas d'intégration continue.

## 5. Améliorations apportées

1. **Correction de tous les problèmes ESLint** (entités, imports, hooks).
2. **Suppression du code mort** (7 fichiers, −820 lignes).
3. **Refonte des formulaires** : extraction en composants réutilisables, envoi réel par `mailto:`, message de confirmation, constantes centralisées dans `lib/forms.ts`.
4. **Tests unitaires** (Vitest + Testing Library) : utilitaires et formulaire de contact.
5. **CI/CD complet** : GitHub Actions (lint, format, types, tests, build) + déploiement Vercel.
6. **Documentation professionnelle** : README, CONTRIBUTING, docs/.
7. **Normalisation** : Prettier appliqué à tout le code, `.editorconfig`, `.gitattributes` (fins de ligne LF), `.env.example`, template de commit.
8. **Sécurité/maintenance** : Dependabot pour les dépendances.

## 6. Conformité aux bonnes pratiques

| Pratique              | Avant                 | Après                           |
| --------------------- | --------------------- | ------------------------------- |
| Lint / format / types | ❌ erreurs            | ✅ 0 erreur, 0 warning          |
| Tests automatisés     | ❌ aucun              | ✅ 10 tests                     |
| Build reproductible   | ✅                    | ✅ + `engines` + `npm ci` en CI |
| Stratégie de branches | ❌ tout sur main      | ✅ Gitflow simplifié            |
| Messages de commit    | ❌ non conventionnels | ✅ Conventional Commits         |
| Documentation         | ❌ README template    | ✅ README + docs + CONTRIBUTING |
| CI                    | ❌ aucune             | ✅ push + PR                    |

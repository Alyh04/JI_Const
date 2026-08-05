# Architecture du projet JI Construction

## Vue d'ensemble

```
┌───────────────────────────────────────────────────────────────┐
│                    NAVBAR (client, fixe)                      │
├───────────────┬───────────────┬───────────────┬───────────────┤
│     /         │  /prestations │  /bungalows   │  /devis  /contact │
│  Accueil      │  Prestations  │  Bungalows    │  Formulaires    │
│  (sections)   │  (cartes      │  (modèles)    │  (client)       │
│               │   dépliantes) │               │                 │
├───────────────┴───────────────┴───────────────┴───────────────┤
│                    FOOTER (client)                            │
└───────────────────────────────────────────────────────────────┘
```

## Frontend

- **App Router** de Next.js : chaque dossier de `app/` est une route.
- Le layout racine (`app/layout.tsx`) charge les polices Geist, fournit les
  métadonnées SEO et assemble `Navbar` + `Footer`.
- Composants :
  - `sections/` — blocs de la page d'accueil (Hero, project-grid, stats, services, bungalows-preview).
  - `forms/` — formulaires de contact et de devis (client).
  - `ui/` — briques réutilisables (button, card, input, field, navbar, boutons animés).
  - `layout/` — Navbar, Footer.
- Les pages sont **statiques** (pré-rendues au build). Seuls les composants
  interactifs (formulaires, navbar) sont des Client Components.

## Backend / API / Base de données

**Aucun backend, aucune API, aucune base de données.** L'application est un
site vitrine 100 % statique. Les formulaires utilisent le protocole `mailto:`
(native du navigateur) pour déclencher le client mail de l'utilisateur avec un
message pré-rempli.

### Évolution possible

Ajouter une route API (`app/api/`) ou une Server Action pour envoyer les
formulaires via SMTP (ex. Nodemailer) ou un service tiers (Resend, Formspree),
puis brancher une base (PostgreSQL/Prisma) si un back-office devient nécessaire.

## Déploiement

- **Hébergeur** : Vercel (adaptateur officiel Next.js).
- **CI/CD** : GitHub Actions construit et teste à chaque push/PR ; Vercel
  déploie `main` en production et chaque PR en prévisualisation.

## Pipeline CI

```
 push (main, develop) / pull_request
        │
        ▼
   actions/checkout
        │
   actions/setup-node (Node 22, cache npm)
        │
        ▼
   npm ci ──► lint ──► format:check ──► typecheck ──► test ──► build
        (jobs "quality" puis "build")
```

Le job `build` ne s'exécute que si le job `quality` réussit (`needs: quality`).

## Cycle de vie d'une fonctionnalité

```
feature/x ──► (PR, CI verte) ──► develop ──► (CI verte) ──► main ──► Vercel prod
                                   ▲
                                   └──── hotfix/* en urgence (depuis main)
```

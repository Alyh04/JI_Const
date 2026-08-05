# Plan de présentation du projet (jury / examen)

Durée conseillée : **10 à 15 minutes** de démonstration + questions.

## 1. Introduction (2 min)

- **Projet** : site vitrine de JI Construction, entreprise de BTP et bungalows.
- **Objectif** : présenter les prestations et générer des demandes de devis.
- **Équipe / contexte** : projet d'études, développé selon les bonnes pratiques.

## 2. Démonstration fonctionnelle (4 min)

1. Accueil : Hero vidéo, réalisations, statistiques, services, bungalows.
2. Page **Prestations** : grille dépliante des 6 métiers.
3. Page **Bungalows** : les 3 modèles.
4. Page **Devis** : remplir le formulaire → le client mail s'ouvre pré-rempli.
5. Page **Contact** + navigation responsive (navbar flottante, mobile/desktop).
6. **Dark mode** (touche `D`).

## 3. Qualité logicielle (3 min)

| Contrôle | Commande               | Résultat            |
| -------- | ---------------------- | ------------------- |
| Lint     | `npm run lint`         | 0 erreur, 0 warning |
| Types    | `npm run typecheck`    | OK                  |
| Format   | `npm run format:check` | conforme            |
| Tests    | `npm run test`         | 10 tests verts      |
| Build    | `npm run build`        | 5 routes statiques  |

Montrer le code de `lib/forms.ts` (logique pure) et d'un test.

## 4. Git & workflow (3 min)

- Arbre de branches (`git log --graph --oneline --all`) : `main`, `develop`,
  `feature/*`, merges `--no-ff`.
- Conventional Commits : montrer 2–3 messages.
- Expliquer le parcours : branche → PR → CI verte → merge → déploiement.

## 5. CI/CD (3 min)

- Montrer `.github/workflows/ci.yml` : les 6 étapes.
- Montrer `.github/workflows/deploy.yml` : prod sur `main`, preview par PR.
- **Démo live (si internet)** : ouvrir une Pull Request et montrer les checks
  qui tournent, puis le déploiement Vercel.

## 6. Conclusion (1 min)

- Ce qui a été amélioré : tests, CI/CD, documentation, nettoyage.
- Ce qui reste à faire : SMTP réel, compression vidéo, back-office.
- Questions.

## Anticipation des questions du jury

- **Pourquoi Git ?** → rapport `docs/RAPPORT_GENIE_LOGICIEL.md`.
- **Pourquoi GitHub Actions ?** → gratuit, intégré, YAML, cache npm.
- **Pourquoi Vercel ?** → adaptateur officiel Next.js, deploys automatiques.
- **Pourquoi `mailto:` ?** → pas de backend pour un site vitrine ; évolue vers
  une Server Action SMTP plus tard.
- **Pourquoi ces tests ?** → logique métier pure et interaction utilisateur.
- **Quels conflits git ?** → suppression/modification, résolution pas à pas.

# Guide de contribution

Bienvenue ! Ce document décrit le workflow Git, les conventions de commit et la
qualité exigée pour toute contribution au projet **JI Construction**.

## Stratégie de branches

Le projet utilise un workflow de type **Gitflow simplifié** (voir
[docs/GIT_STRATEGIE.md](docs/GIT_STRATEGIE.md)) :

| Branche     | Origine   | Destination | Rôle                                     |
| ----------- | --------- | ----------- | ---------------------------------------- |
| `main`      | —         | —           | Code stable, prêt pour la production     |
| `develop`   | `main`    | `main`      | Intégration des fonctionnalités en cours |
| `feature/*` | `develop` | `develop`   | Développement d'une fonctionnalité       |
| `hotfix/*`  | `main`    | `main`      | Correction urgente en production         |
| `release/*` | `develop` | `main`      | Préparation d'une version (optionnelle)  |

Règles :

- On ne commit **jamais** directement sur `main` ou `develop`.
- Chaque fonctionnalité vit dans sa branche `feature/<nom>`.
- Le retour dans `develop` se fait par **Pull Request** (ou merge `--no-ff`).
- Les corrections urgentes passent par `hotfix/<nom>`.

## Conventions de commit

Format **Conventional Commits** :

```
<type>(<scope>): <sujet>
<LIGNE VIDE>
<corps explicatif éventuel>
```

### Types

| Type       | Usage                                                          |
| ---------- | -------------------------------------------------------------- |
| `feat`     | Nouvelle fonctionnalité                                        |
| `fix`      | Correction de bug                                              |
| `docs`     | Documentation                                                  |
| `style`    | Formatage, espaces, organisation du code (sans impact logique) |
| `refactor` | Réécriture sans changement de comportement                     |
| `perf`     | Amélioration de performance                                    |
| `test`     | Ajout ou modification de tests                                 |
| `build`    | Dépendances, build                                             |
| `ci`       | Configuration de l'intégration continue                        |
| `chore`    | Tâches de maintenance                                          |

### Exemples

```
feat(forms): ajoute l'envoi du formulaire de devis par email
fix(navbar): corrige l'état actif lors d'une navigation directe
docs(readme): documente les scripts npm
refactor(forms): extrait la logique mailto dans lib/forms.ts
test(forms): couvre les liens mailto de contact et de devis
ci: ajoute le pipeline GitHub Actions
```

Le fichier `.gitmessage` est configuré comme modèle de commit.

## Workflow complet

1. **Mettre à jour** `develop` :
   ```bash
   git checkout develop
   git pull
   ```
2. **Créer** la branche de fonctionnalité :
   ```bash
   git checkout -b feature/ma-fonctionnalite
   ```
3. **Développer** en faisant des commits atomiques.
4. **Vérifier** la qualité avant de pousser :
   ```bash
   npm run check
   npm run build
   ```
5. **Pousser** et ouvrir une Pull Request :
   ```bash
   git push -u origin feature/ma-fonctionnalite
   ```
6. **Code review** puis merge dans `develop`.
7. **Supprimer** la branche après merge :
   ```bash
   git branch -d feature/ma-fonctionnalite
   ```

## Qualité exigée

Chaque Pull Request doit passer le pipeline CI :
lint, format, typecheck, tests et build.

- **ESLint** : aucune erreur ni warning.
- **Prettier** : `npm run format:check` doit passer.
- **TypeScript** : `npm run typecheck` sans erreur.
- **Tests** : les nouveaux comportements sont couverts.

## Configuration de Git

```bash
# Active le modèle de message de commit
git config commit.template .gitmessage

# Normalise les fins de ligne (avec .gitattributes)
git config core.autocrlf false
```

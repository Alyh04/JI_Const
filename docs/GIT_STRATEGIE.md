# Stratégie Git du projet JI Construction

## Workflow retenu : Feature Branch Workflow « Gitflow simplifié »

Parmi les trois workflows classiques :

| Workflow                    | Adapté quand                        | Verdict      |
| --------------------------- | ----------------------------------- | ------------ |
| **Feature Branch Workflow** | Petites équipes, PR obligatoires    | Base retenue |
| **Gitflow**                 | Versions multiples (release/hotfix) | Simplifié    |
| **Forking Workflow**        | Contributions externes ouvertes     | Non retenu   |

**Pourquoi ?** Le projet est développé par une seule équipe (ou un binôme
d'étudiants) sur un dépôt privé. Le _Feature Branch Workflow_ est le plus léger
et le plus adapté : chaque fonctionnalité vit dans une branche, les changements
passent par Pull Request et la CI les valide. On y ajoute **`develop`** comme
branche d'intégration et des branches **`hotfix/*`** pour les urgences : c'est
un Gitflow simplifié, sans la lourdeur des branches `release/*` systématiques.

## Les branches

```
main ─────────────────────────────────────────────── (stable, prod)
  └─ develop ─────────────────────────────────── (intégration)
       ├─ feature/forms-mailto
       ├─ feature/ci-cd
       └─ feature/documentation
```

| Branche     | Créée depuis | Merge vers         | Nommage                         |
| ----------- | ------------ | ------------------ | ------------------------------- |
| `main`      | —            | —                  | stable                          |
| `develop`   | `main`       | `main`             | intégration                     |
| `feature/*` | `develop`    | `develop`          | `feature/<sujet>` en kebab-case |
| `hotfix/*`  | `main`       | `main` + `develop` | `hotfix/<sujet>`                |
| `release/*` | `develop`    | `main` + `develop` | `release/<version>` (optionnel) |

## Conventions de nommage

- Branches : `feature/ajout-formulaire-devis`, `hotfix/correctif-navbar`.
- Commits : [Conventional Commits](https://www.conventionalcommits.org/),
  en français pour le sujet.

## Chronologie des commits (historique reconstruit)

L'historique a été construit de façon **progressive**, comme un vrai
développement, en passant par des branches de fonctionnalités mergées dans
`develop`, puis dans `main` :

```text
*   <merge> main ← develop (v1.0.0)
|\
| *   <merge> develop ← feature/documentation
| |   docs(readme): rédige le README professionnel et la documentation
| *   docs(arch): décrit l'architecture et la stratégie Git
| *   docs(contrib): rédige le guide de contribution
| |
| *   <merge> develop ← feature/ci-cd
| |   ci: ajoute l'intégration continue et le déploiement automatisé
| |
| *   <merge> develop ← feature/quality-tooling
| |   chore(tooling): ajoute les tests unitaires et normalise le code
| |
| *   <merge> develop ← feature/refactor-forms
| |   fix(lint): corrige les erreurs et avertissements ESLint
| |   feat(forms): extrait les formulaires en composants et envoie par mail
| |
| *   <merge> develop ← feature/cleanup-dead-code
| |   chore(cleanup): supprime les composants UI non utilisés
|/
*   ji construction            (état initial)
*   feat: initial commit
```

## Exemples de commandes

```bash
# Créer une fonctionnalité
git checkout develop
git pull
git checkout -b feature/nouvelle-fonction

# Développer + commits atomiques
git add <fichiers>
git commit -m "feat(prestations): ajoute la galerie photo"

# Vérifier la qualité puis pousser
npm run check && npm run build
git push -u origin feature/nouvelle-fonction

# PR → review → merge dans develop
git checkout develop
git merge --no-ff feature/nouvelle-fonction
git push origin develop

# Supprimer la branche
git branch -d feature/nouvelle-fonction

# Publier une version (release)
git checkout main
git merge --no-ff develop
git tag -a v1.0.0 -m "Version 1.0.0"
git push origin main --tags

# Correction urgente en production
git checkout main
git checkout -b hotfix/typo-prix
# ... corriger, tester, merge dans main ET develop
```

## Conflits Git : causes et résolution

**Causes fréquentes**

1. Deux branches modifient la **même ligne** d'un fichier.
2. Une branche **supprime** un fichier que l'autre **modifie**.
3. Deux personnes modifient le **même nom de fichier** (renommage).

**Exemple concret** : la branche `feature/refactor-forms` a supprimé
`components/sections/cta.tsx` pendant que la branche `feature/quality-tooling`
réformatte le même fichier → conflit de suppression/modification au merge.

**Résolution**

```bash
git merge feature/autre-branche
# CONFLICT (delete/modify) : cta.tsx supprimé dans HEAD, modifié dans autre-branche

# Étape 1 : ouvrir les fichiers marqués et choisir la version correcte
git status            # liste les fichiers en conflit
# Étape 2 : marquer le conflit résolu
git add <fichiers>
# Étape 3 : finaliser le merge
git commit
```

**Bonnes pratiques** : petites branches courtes, `git pull` fréquent, commits
atomiques (1 fonctionnalité = 1 commit) pour limiter les zones de conflit.

## Protection des branches (recommandé)

Sur GitHub : paramètres → Branches → règles de protection sur `main` et
`develop` :

- Pull Request **obligatoire** ;
- checks CI **obligatoires** avant merge ;
- pas de merge direct (review d'au moins 1 personne) ;
- suppression automatique des branches mergées.

# Rapport de génie logiciel

## 1. Pourquoi Git est utilisé

Git apporte le **versioning** indispensable à tout projet qui évolue :

- **Traçabilité** : chaque modification est enregistrée avec un auteur, une date
  et un message qui explique le _pourquoi_.
- **Rétablissement** : toute version passée est récupérable en un instant
  (`git checkout <commit>`), ce qui permet d'annuler une régression.
- **Travail parallèle** : plusieurs développeurs (ou plusieurs sujets) avancent
  simultanément sans s'écraser.

## 2. Les avantages des branches

Les branches isolent le travail en cours :

- **Expérimentation sans risque** : on peut casser une branche sans toucher au
  code stable de `main`.
- **Review possible** : les changements sont examinés avant intégration (PR).
- **CI ciblée** : chaque branche est testée indépendamment avant merge.
- **Corrections urgentes** : un `hotfix` peut être livré pendant que les
  fonctionnalités continuent d'être développées sur `develop`.

## 3. Les avantages de l'intégration continue

La CI (**GitHub Actions**) exécute automatiquement sur chaque push et PR :

1. `npm ci` — installation **déterministe** des dépendances (lockfile).
2. `npm run lint` — règles de style et erreurs courantes.
3. `npm run format:check` — respect du format Prettier.
4. `npm run typecheck` — validation statique TypeScript.
5. `npm run test` — les 10 tests unitaires.
6. `npm run build` — le build de production doit passer.

**Bénéfices** :

- **Détection précoce** : un bug est détecté en quelques minutes, pas au
  déploiement.
- **« Toujours vert »** : on ne merge que du code qui passe tous les contrôles.
- **Feedback automatique** : les développeurs sont alertés immédiatement.
- **Environnement reproductible** : la CI révèle les problèmes liés à la
  machine locale (Node, OS, dépendances).

## 4. Les bénéfices du workflow choisi (Feature Branch + Gitflow simplifié)

- **Risque limité** : `main` reste en permanence déployable.
- **Lisibilité de l'historique** : chaque merge `--no-ff` crée un nœud de merge
  qui documente l'intégration de la fonctionnalité.
- **Cadre simple** adapté à une petite équipe : pas de surcharge inutile.
- **Prévisibilité** : chaque changement suit le même chemin
  (branche → PR → CI → review → merge).

## 5. Les risques évités grâce au versioning

| Risque                            | Comment Git/CI l'évite                                        |
| --------------------------------- | ------------------------------------------------------------- |
| Régression silencieuse            | Tests + typecheck en CI avant chaque merge                    |
| Modification perdue               | Historique complet, `reflog`, branches dédiées                |
| Merge conflict / perte de données | Branches courtes, merges fréquents, commits atomiques         |
| « Ça marche en local »            | CI dans un environnement propre (`npm ci`)                    |
| Code cassé sur la prod            | `main` protégé : PR + checks obligatoires                     |
| Dépendances obsolètes             | Dependabot ouvre des PR de mise à jour testées par la CI      |
| Intégration d'un bug              | `git bisect` + commits atomiques pour isoler le commit fautif |

## 6. Impact des modifications apportées

- **Lint / types / format** : 0 erreur, 0 warning (avant : 7 erreurs, 11 warnings).
- **Tests** : 10 tests verts (avant : aucun).
- **Build** : passe en CI à chaque push et PR.
- **Fonctionnalités préservées** : les 5 routes existent, les formulaires
  envoient maintenant réellement les données (mailto) au lieu de `console.log`.
- **Dette technique réduite** : suppression de ~820 lignes de code mort.

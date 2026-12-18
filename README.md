# Examen : Géo API

L'application à réaliser permet de parcourir le découpage administratif français (régions, départements, communes) à partir de la Géo API : https://geo.api.gouv.fr/

Documentation de l'API : https://geo.api.gouv.fr/decoupage-administratif

Durée : **3 heures**

---

# 0. Modalités


## Installation

- Git clone
- `make up-build-linux`
- `make node`
- Dans le conteneur node faire `npm i`
- `make serve`

## Rendu

- Cloner le dépôt Git fourni
- Créer une branche à votre nom, au format `nom-prenom`
- Travailler **uniquement** sur cette branche
- Vous pouvez faire des commits réguliers, avec des messages explicites
- Pusher votre branche sur le dépôt distant **avant la fin de l'épreuve** : seul ce qui est push sera corrigé

## Règles

- Vous êtes libres d'écrire vos composants en **Options API** ou en **Composition API**, et même de mélanger les deux !
- Le projet fourni contient déjà Bootstrap, un service `fetchUrl` et la configuration Docker : utilisez-les
- Vous pouvez installer des librairies supplémentaires, à votre guise

---

# 1. Prendre en main le projet

## Objectif

Disposer du projet fourni, fonctionnel, sur votre branche.

### Lancer le projet

- Cloner le dépôt, créer votre branche
- Commandes à lance : `make up` puis `make serve`
- Vérifier que la page s'affiche dans le navigateur

### Nettoyer `App.vue`

- Supprimer le contenu par défaut
- Afficher un titre principal « Géo API »

---

# 2. Explorer l'API et décrire les entités

## Objectif

Comprendre les données renvoyées par l'API et les modéliser en Interface TypeScript.

### Les URLs à utiliser

| Donnée | URL |
|---|---|
| Toutes les régions | `https://geo.api.gouv.fr/regions` |
| Tous les départements | `https://geo.api.gouv.fr/departements` |
| Les départements d'une région | `https://geo.api.gouv.fr/regions/{codeRegion}/departements` |
| Les communes d'un département | `https://geo.api.gouv.fr/departements/{codeDepartement}/communes?fields=nom,code,codesPostaux,population` |

`{codeRegion}` et `{codeDepartement}` sont à remplacer par le `code` de la région ou du département.

Le paramètre `fields` permet de choisir les champs renvoyés par l'API : sans lui les réponses sont bien plus lourdes.

### Explorer l'API

- Ouvrir chacune de ces URLs dans le navigateur (ex. : la Bretagne a le code `53`, l'Ille-et-Vilaine le code `35`)
- Repérer la forme de chaque réponse : objet ou tableau ? quelles propriétés ? de quels types ?

Exemples de réponses (tronquées) :

```json
// https://geo.api.gouv.fr/regions
[
  { "nom": "Île-de-France", "code": "11" },
  { "nom": "Bretagne", "code": "53" }
]
```

```json
// https://geo.api.gouv.fr/regions/53/departements
[
  { "nom": "Côtes-d'Armor", "code": "22", "codeRegion": "53" },
  { "nom": "Ille-et-Vilaine", "code": "35", "codeRegion": "53" }
]
```

```json
// https://geo.api.gouv.fr/departements/35/communes?fields=nom,code,codesPostaux,population
[
  { "nom": "Acigné", "code": "35001", "codesPostaux": ["35690"], "population": 6874 },
  { "nom": "Amanlis", "code": "35002", "codesPostaux": ["35150"], "population": 1768 }
]
```

### Écrire les interfaces

- Créer un dossier `src/interfaces/`
  - Écrire une interface `IRegion`
  - Écrire une interface `IDepartement`
  - Écrire une interface `ICommune`
- Aucune propriété ne doit être typée `any`

---

# 3. Afficher les listes

## Objectif

Afficher les régions et les départements depuis l'API, chacun dans son propre composant.

### Le composant `Region`

- Créer un composant `Region`
- Au démarrage du composant, récupérer toutes les régions depuis l'API
- Afficher la liste des régions (code et nom) dans le template
- Afficher un message de chargement tant que les données ne sont pas reçues

### Le composant `Departement`

- Créer un composant `Departement`
- `Departement` reçoit **l'URL à appeler** par une prop typée et obligatoire : `url`
- Au démarrage du composant, récupérer les départements depuis cette URL
- Afficher la liste des départements (code, nom et codeRegion)
- Afficher un message de chargement tant que les données ne sont pas reçues

> `Departement` ne doit **jamais** contenir d'URL écrite en dur : c'est son parent qui lui dit quoi afficher.

- Afficher temporairement `Region` et `Departement` (avec l'URL de tous les départements) dans `App.vue` pour vérifier que tout fonctionne

---

# 4. La navigation

## Objectif

Passer d'une liste à l'autre sans routing, en faisant remonter l'information d'un composant enfant vers `App.vue`.

### L'arborescence attendue

```
App
├── Navigation (enfant de App)
├── Region (enfant de App)
├── Departement (enfant de App)
└── Communes (enfant de App - plus tard !)
```

Un seul composant parmi `Region`, `Departement` et `Communes` est affiché à la fois !

### Le composant `Navigation`

- Créer un composant `Navigation`, affiché par `App.vue` sous le titre
- Il contient **deux** boutons : « Régions » et « Départements »
- `Navigation` n'affiche **que** les boutons : il n'affiche ni `Region` ni `Departement` !
- `App` affiche par défaut le composant `Region` !
- Au clic sur un bouton, `Navigation` émet l'évènement `navigate`, avec en paramètre la vue demandée (`'regions'` ou `'departements'`)

### Dans `App.vue`

- Stocker dans une donnée réactive la vue actuellement affichée
- Écouter l'évènement `navigate` de `Navigation` et mettre à jour cette donnée
- Afficher `Region` ou `Departement` selon la vue courante
- Au démarrage, la vue affichée est celle des régions

### Le bouton actif (bonus pas obligatoire !)

- `Navigation` reçoit en prop la vue courante
- Le bouton correspondant à la vue affichée doit être visuellement mis en avant (classe Bootstrap au choix)

---

# 5. Les communes d'un département

## Objectif

Depuis la liste des départements, afficher les communes d'un département.

> Il n'y a **pas** de bouton « Communes » dans la navigation : les communes ne sont accessibles que depuis un département.

### Le composant `Communes`

- Créer un composant `Communes`
- `Communes` reçoit l'URL à appeler par une prop typée et obligatoire : `url`
- Au démarrage du composant, récupérer les communes depuis cette URL
- Afficher, pour chaque commune : son nom, son code INSEE, ses codes postaux et sa population
- Afficher un message de chargement tant que les données ne sont pas reçues

### Dans `Departement`

- Ajouter sur chaque département un bouton « Voir les communes »
- Au clic, `Departement` construit l'URL des communes de ce département, et émet l'évènement `showCommunes` avec cette URL en paramètre
- `Departement` n'affiche **pas** lui-même le composant `Communes`

### Dans `App.vue`

- Écouter l'évènement `showCommunes` de `Departement`
- Stocker l'URL reçue, et afficher `Communes` à la place de `Departement` en lui passant cette URL
- Les boutons de la navigation doivent toujours permettre de revenir aux régions ou aux départements

---

# 6. Les départements d'une région

## Objectif

Depuis la liste des régions, afficher les départements d'une région, en réutilisant le composant `Departement`.

### Dans `Region`

- Ajouter sur chaque région un bouton « Voir les départements »
- Au clic, `Region` construit l'URL des départements de cette région, et émet l'évènement `showDepartements` avec cette URL en paramètre

### Dans `App.vue`

- Écouter l'évènement `showDepartements` de `Region`
- Afficher `Departement` avec les départements de la région choisie
- Depuis ces départements, le bouton « Voir les communes » doit fonctionner comme à l'étape 5

### Vérifier le parcours complet

- Régions → « Voir les départements » de la Bretagne → « Voir les communes » de l'Ille-et-Vilaine
- Puis clic sur « Départements » dans la navigation : **tous** les départements doivent s'afficher, et non plus seulement ceux de la Bretagne
- Puis clic sur « Voir les communes » d'un autre département : ce sont bien ses communes qui s'affichent

---

# 7. Pour aller plus loin

Uniquement si tout ce qui précède fonctionne.

- Afficher en titre de `Departement` et de `Communes` le nom de la région ou du département affiché (ex. : « Départements de la région Bretagne »)
- Ajouter dans `Communes` un champ de recherche qui filtre les communes par nom

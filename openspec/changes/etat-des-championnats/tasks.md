# Tasks

Vérification de chaque lot :
- `npm test` : la syntaxe, puis les pages dans Chromium sur les données fictives de `tests/donnees.mjs` ;
- des captures sur Pixel 7, en clair et en sombre ;
- `/code-review` sur le diff, et `/security-review` (données de l'API, `localStorage`).

Une PR par lot.

## 1. Lot 1 : engagements en cours et compositions par spécialité

- [x] 1.1 Données de test, dans `tests/donnees.mjs` ou par une route propre au scénario, avec des noms inventés :
  - une équipe engagée en Série 1 de pala et en Série 1 de Xare (même club, même numéro, joueurs et responsables différents) ;
  - deux équipes engagées en Série 3, sans rencontre ;
  - un club de la table `clubs` qui n'a encore aucune rencontre.
- [x] 1.2 Scénarios d'abord, dans `tests/pages.spec.mjs` :
  - chaque équipe pala ou Xare montre ses propres joueurs et joint son propre responsable, sur Équipes, Parties et l'accueil ;
  - Équipes montre les cartes « Engagements en cours » en tête (Série 3, Xare), avec « – », nom court, joueurs au toucher et « Voir l'équipe → » ;
  - la page d'une équipe seulement engagée dit « Calendrier pas encore publié par la ligue. », sans bilan, sans rang et sans « Prévenir l'équipe », et peut être suivie ;
  - la pastille de filtre « Série 3 » et le libellé « Xare » ;
  - une équipe inscrite et suivie apparaît dans Mes équipes de l'accueil avec « calendrier à venir ».
- [x] 1.3 Clé des engagements `Spécialité|Numéro club|Catégorie|Equipe`, et la spécialité passée aux appels, dans `index`, `equipe`, `programme`, `classement`, `creneaux`, et `report` (contact du responsable).
- [x] 1.4 `SERIE_LABELS` avec `"3"`, `SPEC_LABELS` avec `"6": "Xare"`, à l'identique dans chaque page qui les porte. Variables `--serie3-*` en clair et dans les deux blocs sombres, et classes `.serie-3` partout où `.serie-2` existe.
- [x] 1.5 Vérifier que les pastilles de série du Classement et d'Équipes sont construites d'après les données, et les aligner sinon.
- [x] 1.6 `equipe.html` :
  - `buildTeams` crée les équipes seulement engagées (inverse de `buildNumeroClubMap`, nom par `buildClubMap`) ;
  - la carte « Engagements en cours » ;
  - la page d'une équipe sans partie.
- [x] 1.7 `index.html` : les équipes suivies seulement engagées (« calendrier à venir », « Inscrite, calendrier pas encore publié »).
- [x] 1.8 Mode organisateur : vérifier par un scénario que seule la communication « Perso » s'adresse à une équipe sans partie.
- [x] 1.9 Specs principales mises à jour pour ce que livre le lot 1 (une spec `etat-championnats` réduite, `donnees-api`, `liste-equipes`, `mon-equipe`, `mes-equipes`, `programme`, `classement`). `Version AAAA.MM.JJ` des pages modifiées. `npm test` (montrer la sortie), captures Pixel 7 clair et sombre (Équipes, page d'une équipe inscrite), revue, PR.

## 2. Lot 2 : championnats terminés masqués et consultables

- [ ] 2.1 Données de test :
  - une finale de série 1 jouée (vainqueur connu) ;
  - une finale de série 2 gagnée par forfait non chiffré ;
  - un championnat sans finale dont la dernière partie date de 31 jours, et un autre de 10 jours.
- [ ] 2.2 Scénarios d'abord :
  - l'état de chaque championnat, identique sur l'accueil, Parties, Classement et Équipes ;
  - la ligne « N championnats terminés masqués · Afficher », puis « Masquer », sans appel réseau ;
  - le choix oublié au rechargement ;
  - `?termines` ;
  - la page d'une équipe d'un championnat terminé, jamais masquée ;
  - les filtres retrouvés après « Afficher » ;
  - sur l'accueil, « Série 1 · Terminé · 🏆 Champion : … » qui mène à `classement.html?termines`, et « Série 3 · Engagements en cours · 2 équipes inscrites » ;
  - une équipe suivie championne : « 🏆 saison terminée ».
- [ ] 2.3 `etatsChampionnats(rencontres, engagements, aujourdhui)` recopiée à l'identique dans `index`, `equipe`, `programme` et `classement`, avec un test qui compare le résultat des quatre pages sur les mêmes données.
- [ ] 2.4 Parties : masquage avant filtres, ligne « Afficher », « Aucun championnat en cours. ».
- [ ] 2.5 Classement : cartes, tableau final et simulateur d'un championnat terminé masqués, ligne « Afficher », `?termines`.
- [ ] 2.6 Équipes (liste) : cartes des championnats terminés masquées, ligne « Afficher ».
- [ ] 2.7 Accueil : lignes « Terminé » et « Engagements en cours » du bloc Championnats, total limité aux championnats en cours, et Mes équipes « saison terminée ».
- [ ] 2.8 Versions, `npm test`, captures (accueil, Parties, Classement, avant et après « Afficher »), revue, PR.

## 3. Lot 3 : aucun championnat en cours

- [ ] 3.1 Scénarios d'abord :
  - la carte « Aucun championnat en cours » avec les engagements et « Voir les équipes inscrites → », ou « Le prochain championnat n'est pas encore ouvert. » ;
  - la barre réduite à Accueil, Équipes et Créneaux sur les sept pages, sans saut (la barre lue avant le chargement des données) ;
  - l'onglet courant gardé (Classement ouvert par le palmarès) ;
  - les cinq onglets sans état gardé et avec un état illisible ;
  - le retour des cinq onglets quand des données fraîches publient une partie ;
  - la clé ne contient que `enCours` et `lastSync`.
- [ ] 3.2 `lidfpb_etat_saison_v1` : écriture dans `index`, `equipe`, `programme`, `classement` et `report` après chaque chargement réussi ; lecture protégée.
- [ ] 3.3 Le script synchrone après `<nav class="tab-bar">` et `appliquerBarre(enCours)`, dans les sept pages, à l'identique.
- [ ] 3.4 Accueil : la carte à la place du bloc de la semaine, sur téléphone et sur ordinateur (spec `apparence`).
- [ ] 3.5 README : la nouvelle clé dans le tableau `localStorage`, et la barre d'onglets dans la description des pages.
- [ ] 3.6 Versions, `npm test`, captures (accueil et barre réduite, clair et sombre), `/code-review` et `/security-review`, PR.

## 4. Après la mise en ligne

- [ ] 4.1 Synchroniser les specs principales et archiver le changement (`/opsx:archive`) une fois les trois lots fusionnés. Les exigences du lot 1 y sont déjà : à l'archivage, ne pas les ajouter une seconde fois (`donnees-api` « Composition rattachée à sa spécialité », `mon-equipe` « Équipe sans partie publiée ») et remplacer la spec `etat-championnats` réduite par celle du changement.
- [ ] 4.2 Suivre les hypothèses de la proposition : retours des responsables pendant les inscriptions, et demandes de joueurs qui cherchent un classement masqué.

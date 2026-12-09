# Tasks

Vérification par :
- `npm test` : syntaxe, tests Node du module, puis pages dans Chromium sur les données fictives de `tests/donnees.mjs`, avec une API de réservation simulée ;
- des captures sur Pixel 7, en clair et en sombre.

Le script Apps Script n'est pas accessible depuis ce dépôt : les tâches marquées **(demandeur)** se font par le demandeur, dans l'éditeur Apps Script.

## 1. Test rapide : le site peut-il écrire dans le script ?

- [ ] 1.1 Écrire un `doPost` minimal (30 lignes au plus), qui renvoie le corps reçu et l'heure, en JSON, sans rien enregistrer.
- [ ] 1.2 **(demandeur)** Le coller dans le projet Apps Script et déployer une nouvelle version. Depuis le site en ligne, dans la console du navigateur, sur téléphone et sur ordinateur : `fetch(API_BASE, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ action: "echo" }) })`.

  Vérifier : la réponse JSON se lit, sans erreur CORS. Si ça échoue, on s'arrête là et on revoit le design avant toute autre tâche.

## 2. Règles pures du module, d'abord testées

- [ ] 2.1 Exception `!apps-script/reservations.gs` dans `.gitignore`. Le fichier ne doit jamais recevoir d'identifiant.
- [ ] 2.2 `tests/reservations.mjs` (Node, `vm`), branché dans `npm test` :
  - `fenetreReservation` : ouverte de J-8 à 0h à J-1 à 23h59, heure de Paris, y compris aux changements d'heure ;
  - `creneauDansGrille` ;
  - `occupationChampionnat` : Trinquet Paris seul, report à sa nouvelle date, partie hors grille ignorée ;
  - `reservationsEnConflit` : créneau commencé non annulé.

  Vérifier : ces tests échouent avant l'écriture du module.
- [ ] 2.3 Écrire ces fonctions dans `apps-script/reservations.gs`, avec `GRID` et le test du Trinquet Paris recopiés des pages.

## 3. Le module Apps Script

- [ ] 3.1 Feuille « Réservations » (création si absente), lecture et écriture sous `LockService`.
- [ ] 3.2 `?table=reservations` : réservations à venir en attente (moins d'une heure) ou confirmées, sans licence, e-mail ni jeton. Point d'accroche documenté pour le `doGet` existant.
- [ ] 3.3 `doPost` : `reserver`, `voir`, `confirmer`, `annuler`, avec les codes d'erreur du design et un `message` affichable.
- [ ] 3.4 Les quatre e-mails, en texte brut, sans licence. Le lien est celui de la page avec `?reservation=<jeton>`.
- [ ] 3.5 `verifierReservations()`, à appeler en fin de synchronisation réussie, et `purgerReservations()`, déclencheur quotidien.
- [ ] 3.6 **(demandeur)** Coller le module, brancher l'appel dans `Code.gs`, créer le déclencheur, déployer une nouvelle version. Puis, sur une licence de test : réserver, confirmer, annuler, et simuler une partie de championnat sur le créneau.

  Vérifier : chaque e-mail arrive, pas en indésirables, et `?table=reservations` ne montre aucune donnée personnelle.

## 4. Scénarios Playwright des pages, d'abord

- [ ] 4.1 API simulée : `?table=reservations` et `POST` interceptés dans `tests/pages.spec.mjs`, avec des réponses fictives. Ni vraie licence ni vrai e-mail.
- [ ] 4.2 Créneaux, affichage :
  - « Réservé (amical) » sans nom ;
  - compté comme libre par le filtre ;
  - message à l'adversaire et mention d'annulation sur une case réservée.
- [ ] 4.3 Créneaux, réservation :
  - formulaire dans la fenêtre, « Réservable à partir du … » avant, rien le jour même ;
  - champs en 16 px ;
  - bouton sans effet tant qu'un champ est vide ;
  - demande acceptée : la case passe en « Réservé (amical) », les autres détails restent ouverts ;
  - refus : `message` affiché, champs gardés ;
  - lecture en échec : « Réservation indisponible pour le moment », grille du championnat intacte ;
  - rien dans `localStorage` après la réservation.
- [ ] 4.4 Créneaux, lien de l'e-mail :
  - `?reservation=` d'une demande en attente : « Confirmer ma réservation » ;
  - d'une réservation confirmée : « Annuler ma réservation » ;
  - jeton invalide : « Ce lien n'est plus valable » ;
  - le paramètre est retiré de l'adresse ;
  - aucun `POST confirmer` ou `annuler` sans toucher le bouton.
- [ ] 4.5 Report : la mention « amical réservé, sera annulé » ; rien de plus et aucune erreur quand la lecture échoue.
- [ ] 4.6 Copies identiques : `fenetreReservation` (module et Créneaux) et `GRID` (module, Créneaux, Report).

  Vérifier : les nouveaux scénarios échouent sur les pages actuelles.

## 5. Page Créneaux

- [ ] 5.1 `fetchReservations()` sans cache, en parallèle de `fetchLiveData`, et index `date|heure`.
- [ ] 5.2 État `reserved` dans `renderResults` et `buildSlotCell`, et filtre. Variables `--reserved-bg` / `--reserved-fg` dans `:root` et les deux blocs sombres.
- [ ] 5.3 Mention du message à l'adversaire réécrite, et bloc « Réserver pour un amical » (mentions de la spec, champs, `fetch` en `POST text/plain`, messages de refus).
- [ ] 5.4 Bandeau du lien de l'e-mail : `voir`, bouton selon l'état, `history.replaceState`.
- [ ] 5.5 En-tête : « Aucun effet sur le site de la ligue », et les réservations n'existent que sur ce site.
- [ ] 5.6 `Version AAAA.MM.JJ`.

## 6. Page Report

- [ ] 6.1 Lecture des réservations au mieux, et mention sur la case libre réservée. `Version AAAA.MM.JJ`.

## 7. Documentation et vérifications

- [ ] 7.1 `API.md` :
  - `table=reservations` ;
  - le `POST`, ses actions et ses codes d'erreur ;
  - « `GET` uniquement » à corriger ;
  - le piège du `text/plain`.
- [ ] 7.2 README :
  - description de `creneaux.html` ;
  - « Choix assumés » (« Pas de compte » : une réservation est enregistrée, sans compte) ;
  - section RGPD (licence et e-mail, durée de conservation, jamais renvoyés) ;
  - `GRID` et `fenetreReservation` dans les constantes recopiées ;
  - section Backend : le module versionné et l'appel à brancher dans `Code.gs`.
- [ ] 7.3 `npm test` complet, sortie montrée.
- [ ] 7.4 Captures Pixel 7, en clair et en sombre :
  - une carte avec une case réservée ;
  - le formulaire ouvert ;
  - le bandeau « Confirmer ma réservation » ;
  - Report avec la mention.
- [ ] 7.5 `/code-review` sur le diff, puis `/security-review` (données personnelles, écriture vers l'API, jeton dans l'adresse, module Apps Script). Corriger les constats.
- [ ] 7.6 **(demandeur)** Avant la fusion : le module est déployé (tâche 3.6), la ligue a confirmé que ce site est le seul canal et qui tranche sur place.

## 8. Mesure, un mois après la mise en ligne

- [ ] 8.1 **(demandeur)** Compter, dans la feuille, les réservations confirmées par semaine et la part des `annulee_championnat`. Comparer aux hypothèses de la proposition : au moins quatre réservations confirmées, moins d'une annulation forcée sur cinq, aucune usurpation signalée. Décider de garder, d'ajuster ou de retirer la fonction.

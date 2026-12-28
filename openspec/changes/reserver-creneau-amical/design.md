# Design

## Context

**Page Créneaux, aujourd'hui** (`creneaux.html`) :
- `fetchLiveData(source)` lit `rencontres` (filtrées par `LIEU_VARIANTS`), toutes les rencontres, `clubs`, `engagements` et `licencies`, par `viaCache`/`viaReseau` (cache `localStorage` partagé, revalidé au-delà de cinq minutes) ;
- `computeOccupancy(rencontres, joinCtx, today)` donne l'occupation, avec `GRID`, `matchesTrinquetParis()` et `effectiveDate(row)` (date de report) ;
- `upcomingGridDates`, `groupIntoWeekends` et `renderResults(dates, occupancy)` construisent les cartes ;
- `buildSlotCell(d, h, info)` dessine une case : `info` présent = « Occupé » et son détail, absent = « Libre » et son détail (`buildProposalMessage`, WhatsApp, Copier, et la mention « ce site ne réserve rien »).

**Page Report** (`report.html`) a sa propre copie de `GRID` et `computeOccupancy(rencontres, today, excludeOid)`, puis `computeFreeDates`.

**API** : un script Google Apps Script, **hors du dépôt**, qui synchronise la ligue toutes les heures et sert `doGet` (`?table=…`, JSON, CORS ouvert). Il vit dans `apps-script/Code.gs` sur la machine du demandeur, ignoré par `.gitignore` parce qu'il contient des identifiants. Ni ce dépôt ni Claude n'y ont accès.

**Tests** : Playwright intercepte `**/script.google.com/**` et sert `tests/donnees.mjs` (clubs et joueurs inventés).

**Contraintes du projet** :
- pages autonomes, sans build ni dépendance ;
- pas de fenêtre surgissante, pas de compte ;
- dépôt public : jamais de licence réelle ni de coordonnée dans le code, les tests ou les captures ;
- clé `localStorage` en `lidfpb_…_v1` ;
- champs de saisie en 16 px.

## Goals / Non-Goals

**Goals :**
- Le script est seul juge : la page propose, le script vérifie tout (grille, championnat, fenêtre, licence, une réservation par licencié, créneau déjà tenu).
- Aucune action déclenchée par la seule ouverture d'un lien.
- Aucune donnée personnelle renvoyée par l'API, et effacée dès qu'elle ne sert plus.
- Une panne des réservations ne casse jamais l'affichage du championnat.

**Non-Goals :**
- Vérifier le titulaire de la licence.
- Garder la réservation sur l'appareil, liste d'attente, invitations.
- Rendre le script entier versionné : seul le module des réservations l'est.

## Decisions

### 1. Un module Apps Script séparé, versionné

`apps-script/reservations.gs` regroupe tout le côté serveur. Il est ajouté au projet Apps Script existant, où les fichiers partagent la même portée globale. Il ne contient aucun identifiant : il est versionné, par une exception `!apps-script/reservations.gs` au `.gitignore`, pour être relu en PR et testé.

Les règles pures sont des fonctions sans appel à Google, testées en Node par `tests/reservations.mjs` (chargées avec `vm`) :
- `fenetreReservation(date)` ;
- `creneauDansGrille(date, heure)` ;
- `occupationChampionnat(rencontres)` ;
- `reservationsEnConflit(reservations, occupation, maintenant)`.

Le module recopie `GRID` et le test du Trinquet Paris des pages : ces constantes rejoignent la liste des constantes dupliquées du README, et un test compare les copies.

*Écarté* : écrire ce code dans `Code.gs`, non versionné. Personne ne pourrait le relire, et l'erreur arriverait directement en production.

### 2. Les routes

**Lecture**, dans le `doGet` existant : `?table=reservations` renvoie les réservations en attente ou confirmées dont le créneau n'est pas passé, sous la forme `{ "date": "2026-12-20", "heure": 15, "statut": "confirmee" }`. Elle ne renvoie ni licence, ni e-mail, ni jeton.

**Écriture**, par un `doPost` nouveau. Le corps est du JSON envoyé en `Content-Type: text/plain`, pour que le navigateur ne fasse pas de prévol CORS, qu'Apps Script ne sait pas servir :

| `action` | Champs | Effet |
|---|---|---|
| `reserver` | `date`, `heure`, `licence`, `email` | demande en attente, e-mail de confirmation |
| `voir` | `jeton` | créneau et statut de la réservation |
| `confirmer` | `jeton` | en attente → confirmée, e-mail récapitulatif |
| `annuler` | `jeton` | → annulée, e-mail de confirmation |

La réponse est `{ "ok": true, ... }` ou `{ "error": "<code>", "message": "<texte affichable>" }`. Les codes : `hors_grille`, `hors_fenetre`, `championnat`, `deja_reserve`, `licence_inconnue`, `deja_une_reservation`, `email_invalide`, `jeton_invalide`, `expire`, `indisponible`.

La page affiche `message` tel quel. Elle a un texte de repli si `message` manque.

*Hypothèse à vérifier en premier* (tâche 1) : la réponse d'un `POST` passe par la redirection d'Apps Script vers `script.googleusercontent.com` et reste lisible avec `fetch(..., { method: "POST", redirect: "follow" })`.

### 3. Feuille « Réservations » et concurrence

Colonnes de la feuille :
- `id`, `date` (AAAA-MM-JJ), `heure` ;
- `statut` : `attente`, `confirmee`, `annulee`, `annulee_championnat` ou `expiree` ;
- `licence` (normalisée sans zéros de tête), `email`, `jeton` (`Utilities.getUuid()`) ;
- `demandee_le`, `confirmee_le`, `annulee_le`.

Chaque écriture se fait sous `LockService.getScriptLock()` : relire, vérifier, écrire. C'est ce qui départage deux demandes simultanées sur le même créneau.

Une demande en attente tient le créneau une heure. Au-delà, elle est traitée comme expirée à la lecture, et marquée `expiree` par la tâche quotidienne.

### 4. Les liens de l'e-mail mènent au site, et rien ne se fait sans un toucher

L'e-mail donne `https://loupig.github.io/trinquet-paris-creneaux/creneaux.html?reservation=<jeton>`, pour confirmer comme pour annuler. Le même lien sert aux deux : la page lit l'état (`voir`) et propose le bouton qui convient. Les messageries comme Outlook ouvrent les liens d'elles-mêmes, mais sans exécuter le JavaScript de la page : seul le toucher du bouton envoie `confirmer` ou `annuler`.

La page retire `reservation` de l'adresse par `history.replaceState`, pour qu'une capture d'écran ou un partage de l'adresse ne porte pas le jeton.

*Écarté* : une page HTML servie par Apps Script. Google y ajoute un bandeau « créée par un autre utilisateur », et elle échappe aux tests et au thème du site.

### 5. Le championnat passe avant, après chaque synchronisation

À la fin de la synchronisation horaire réussie, `Code.gs` appelle `verifierReservations()`. Le module en fournit le code, et le README dit où brancher l'appel.

`verifierReservations()` calcule l'occupation du championnat avec les mêmes règles que les pages. Toute réservation en attente ou confirmée dont le créneau est occupé et pas encore commencé passe en `annulee_championnat`, et un e-mail part.

`reserver` fait la même vérification au moment de la demande.

### 6. Les e-mails

Ils sont envoyés par `MailApp.sendEmail` depuis le compte propriétaire du script, en texte brut, avec le nom « Créneaux Trinquet Paris ». Quatre modèles : demande (lien), confirmée, annulée par vous, reprise par le championnat.

Le quota d'un compte Gmail est d'environ 100 e-mails par jour. C'est large pour cet usage, mais si le quota est épuisé, `reserver` renvoie `indisponible` et n'enregistre rien.

### 7. Effacement

Un déclencheur quotidien, `purgerReservations()`, marque `expiree` les demandes en attente de plus d'une heure. Il vide ensuite `licence`, `email` et `jeton` des lignes expirées, annulées ou dont le créneau est passé. Ce qui reste (créneau, statut, dates) suffit pour mesurer : réservations confirmées par semaine, et part des `annulee_championnat`.

### 8. Côté page Créneaux

- `fetchReservations()` lit `?table=reservations` à chaque chargement, sans le cache `localStorage` (spec `donnees-api`), en parallèle des données de la ligue. Le résultat est un index `"AAAA-MM-JJ|H" → statut`, ou `null` en cas d'échec.
- `renderResults` reçoit l'index. Une case sans partie et avec réservation prend l'état `reserved` : classe `slot-cell reserved`, « Réservé (amical) ». Elle compte comme libre pour le filtre « Seulement les jours avec un créneau libre ».
- `buildSlotCell` garde le message à l'adversaire pour une case libre ou réservée, et remplace la mention « ce site ne réserve rien » par « Message à envoyer vous-même à l'adversaire, pour une partie de championnat ; il ne réserve rien. » En dessous, pour une case libre :
  - dans la fenêtre, le bloc « Réserver pour un amical » ;
  - avant la fenêtre, « Réservable à partir du … » ;
  - sans index de réservations, « Réservation indisponible pour le moment ».
- La fonction `fenetreReservation` est recopiée à l'identique du module. Un test compare les deux copies.
- Après une demande acceptée, l'index local est mis à jour et seule la case est redessinée, pour ne pas refermer les autres détails ouverts.
- Le bandeau du lien de l'e-mail est un bloc en tête de page, pas une fenêtre surgissante. Il affiche le créneau, l'état et un bouton, ou « Ce lien n'est plus valable ».
- Une couleur nouvelle, `--reserved-bg` / `--reserved-fg`, est déclarée dans `:root`, dans `prefers-color-scheme: dark` et dans `:root[data-theme="dark"]`.

### 9. Côté page Report

`report.html` lit aussi `?table=reservations`, au mieux. En cas d'échec, rien ne s'affiche de plus. Une case « Libre » réservée porte la petite mention « amical réservé, sera annulé ». `computeFreeDates` ne change pas : la date reste proposable.

## Risks / Trade-offs

- **Le `POST` vers Apps Script échoue depuis le navigateur** (redirection, CORS). → Tâche 1, un test avant toute page. En repli, un `GET` avec `action` est possible pour `voir`, mais pas pour écrire : ce serait rouvrir le risque des liens ouverts par les messageries.
- **Usurpation de licence** : les numéros sont publics par l'API. → Risque accepté pour un amical. L'e-mail confirmé rend chaque réservation traçable. On réévalue si un abus est signalé (hypothèse 4).
- **Créneau pris sur place par un groupe venu par un autre canal.** → Ce n'est pas du code : l'accord avec la ligue fait de ce site le seul canal. Le message de réservation dit que la réservation n'existe que sur ce site.
- **Délai de détection** : un report saisi juste avant le créneau n'est vu qu'à la synchronisation suivante, au pire une heure. → La spec ne promet l'annulation qu'avant l'heure du créneau, et un report de dernière minute se règle déjà sur WhatsApp.
- **Données personnelles dans une feuille Google.** → Effacement dès qu'elles ne servent plus, jamais renvoyées par l'API, et la section RGPD du README est mise à jour.
- **E-mails en indésirables.** → Texte brut, sans lien raccourci. On mesure dans le premier mois (hypothèse 3).
- **Le module et `Code.gs` divergent** : `GRID` et le lieu sont recopiés. → Test de comparaison des copies côté pages. Côté `Code.gs`, le seul point de contact est l'appel à `verifierReservations()`.

## Migration Plan

1. Test rapide `doPost` (tâche 1), déployé par le demandeur.
2. Le module complet est collé dans le projet Apps Script, avec la feuille « Réservations » et le déclencheur quotidien, puis déployé dans une **nouvelle version** de l'application web, à la même URL.
3. La PR des pages est fusionnée seulement après l'étape 2. Avant, `?table=reservations` répond une erreur et la page affiche « Réservation indisponible », sans casser le reste.
4. Retour arrière : retirer le bloc de réservation des pages (une PR). Les réservations confirmées restent dans la feuille, et le demandeur prévient leurs auteurs.

## Open Questions

- Qui tranche sur place si deux groupes se présentent ? À fixer avec la ligue avant la mise en ligne. Le site n'y peut rien.
- L'adresse d'expédition des e-mails : le compte personnel du propriétaire du script, ou un compte dédié à créer. C'est au demandeur de décider avant la mise en ligne.

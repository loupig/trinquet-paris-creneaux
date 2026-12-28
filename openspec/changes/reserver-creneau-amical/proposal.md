# Proposal

## Why

Les créneaux de la ligue au Trinquet Paris restent souvent vides : la page Créneaux en montre chaque semaine plusieurs « Libre ». La ligue accepte de les ouvrir aux licenciés pour un amical ou un entraînement, à une condition : une partie de championnat passe toujours avant.

Aujourd'hui, rien ne le permet. La page dit même en toutes lettres que ces créneaux ne sont pas à usage libre, et qu'elle « ne réserve rien ».

Le site devient **le seul registre** de ces amicaux. Le site de la ligue continuera de montrer ces créneaux comme libres, sans rien savoir des réservations. L'accord avec la ligue doit donc préciser qu'on ne réserve un créneau libre par aucun autre canal.

## What Changes

- **Réserver un créneau libre pour un amical**, depuis sa case sur la page Créneaux :
  - de **J-8 à la veille** du créneau ;
  - pour un **licencié**, qui donne son numéro de licence et un e-mail ;
  - **sans validation de la ligue** ;
  - **une seule réservation à venir par licencié**.
- **Confirmation par e-mail** : la réservation n'est prise qu'une fois confirmée par le lien reçu. Ce lien prouve que l'e-mail appartient à la personne qui réserve, pas qu'elle est le titulaire de la licence. Ce risque est accepté pour un amical, et chaque réservation reste traçable.
- **Annulation** par le lien de l'e-mail.
- **Le championnat reste prioritaire.** À chaque synchronisation avec la ligue (toutes les heures), le script vérifie les réservations à venir. Si une partie de championnat arrive sur un créneau réservé, avant son heure, la réservation est annulée et le licencié est prévenu par e-mail.
- **Affichage** : une case réservée affiche « Réservé (amical) », sans nom. Elle reste proposable pour le championnat, avec la mention qu'un amical y sera annulé. Report la compte toujours comme libre, avec la même mention.
- **Message franc au moment de réserver** : la réservation n'existe que sur ce site, pas sur le site de la ligue, et le championnat peut la faire sauter.
- **BREAKING (spec)** : l'exigence « Lecture seule » de Créneaux devient « Aucun effet sur le site de la ligue ». « Rien n'est envoyé » (spec `donnees-api`, README) admet désormais l'exception de la réservation.

## Capabilities

### New Capabilities
- `reservation-amicale` : les règles de réservation (licencié, fenêtre de J-8 à la veille, une réservation à venir par licencié), la confirmation et l'annulation par e-mail, la priorité du championnat, la conservation et l'effacement des données.

### Modified Capabilities
- `creneaux` :
  - « Lecture seule » devient « Aucun effet sur le site de la ligue » ;
  - « Tableau par week-end » prend un troisième état, « Réservé (amical) » ;
  - « Proposer un créneau libre » ne dit plus « ce site ne réserve rien », mais distingue la proposition à l'adversaire de la réservation d'un amical ;
  - « Filtres des créneaux » : un créneau réservé compte comme libre.
- `report` : « Créneaux disponibles » signale un amical réservé.
- `donnees-api` :
  - « Source des données » : la page Créneaux envoie au script les réservations, jamais rien à la ligue ;
  - « Préférences gardées sur l'appareil » : l'exception de la réservation ;
  - une exigence nouvelle, « Données d'une réservation ».

## Impact

- **Script Apps Script** : un module nouveau, `apps-script/reservations.gs`, sans aucun identifiant. Il est versionné dans le dépôt, par exception au `.gitignore`, pour être relu en PR. Le module comprend :
  - une feuille « Réservations » ;
  - `doPost` (réserver, confirmer, annuler, voir) et la lecture `?table=reservations` ;
  - la vérification après chaque synchronisation ;
  - l'effacement quotidien et les e-mails.

  Le module est collé et déployé à la main par le demandeur : ni ce dépôt ni Claude n'ont accès au script.
- **Pages** : `creneaux.html` (réservation, troisième état, lien de l'e-mail) et `report.html` (mention). `Version AAAA.MM.JJ` des deux pages.
- **Docs** :
  - `API.md` : les routes nouvelles, le `POST` ;
  - README : « Choix assumés » (« Pas de compte » reste vrai, mais une réservation est enregistrée), section RGPD, constante `GRID` recopiée dans le script.
- **Tests** : scénarios Playwright avec une API simulée (réservation, erreurs, lien de l'e-mail, case réservée, Report, panne de la lecture des réservations), et tests Node des règles pures du module (fenêtre, conflit avec le championnat).
- **Revue** : `/code-review` et `/security-review` : données personnelles, écriture vers l'API, jeton dans l'adresse.
- **Hors champ** :
  - réserver un créneau hors grille ou dans un autre trinquet ;
  - vérifier le titulaire de la licence (date de naissance, compte) ;
  - nommer les joueurs d'un amical, inviter des partenaires ;
  - garder sa réservation sur l'appareil ;
  - une liste d'attente quand le créneau saute ;
  - toute écriture sur le site de la ligue.

## Hypothèses à valider

1. **Le site peut écrire dans le script.** Un `POST` depuis GitHub Pages vers Apps Script passe, sans prévol CORS, et la réponse se lit malgré la redirection vers `googleusercontent.com`. C'est le premier test, avant toute page.
2. **Les licenciés réservent.** Au moins quatre réservations confirmées dans le premier mois. Sinon, on retire la fonction.
3. **La promesse « le championnat passe avant » tient.** Les annulations forcées restent rares, moins d'une réservation sur cinq. Les e-mails arrivent, et pas en indésirables.
4. **Licence + e-mail suffit.** Aucune usurpation signalée dans le premier mois. Sinon, on revient sur la vérification du titulaire.
5. **Ce site est le seul canal.** Aucun conflit sur la piste avec un groupe venu par un autre biais.

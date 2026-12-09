# Spec Delta

## MODIFIED Requirements

### Requirement: Tableau par week-end
La page SHALL présenter les créneaux en une carte par week-end, avec une colonne par jour (« Vendredi » ou « Dimanche » et sa date) et une ligne par heure, pour que les heures communes aux deux jours soient alignées. Une case a l'un des trois états suivants :
- **libre** : elle affiche « Libre » ;
- **réservée pour un amical** (spec `reservation-amicale`, réservation en attente ou confirmée) : elle affiche « Réservé (amical) », sans nom ni licence, dans une couleur distincte de « Libre » et d'« Occupé » ;
- **occupée** : elle affiche « Occupé », la série de la partie, et son niveau, « Poule N » en phase de poules, sinon le libellé de la phase (par exemple « 1/4 de finale »).

Une heure qui n'existe pas dans la grille de ce jour est barrée et ne réagit pas au toucher.

#### Scenario: Week-end complet
- **WHEN** un week-end dont le vendredi et le dimanche sont dans l'horizon est affiché, avec les filtres par défaut
- **THEN** sa carte aligne les heures des deux jours, et les cases du vendredi à 14h, 15h, 16h, 17h et 20h sont barrées

#### Scenario: Case occupée par une partie de poule
- **WHEN** un créneau est pris par une partie de la poule 2 de série 1
- **THEN** sa case affiche « Occupé », « Série 1 » et « Poule 2 »

#### Scenario: Case réservée pour un amical
- **WHEN** un créneau sans partie de championnat a une réservation confirmée
- **THEN** sa case affiche « Réservé (amical) », sans aucun nom

### Requirement: Proposer un créneau libre
Toucher une case libre ou réservée pour un amical SHALL déplier un message prérempli de la forme « Le créneau du dimanche 11 octobre 2026 à 14h est disponible au Trinquet Paris, ça vous convient ? », avec un bouton « Envoyer via WhatsApp », qui ouvre WhatsApp sans destinataire imposé, et un bouton « Copier le texte ». La page MUST préciser que ce message est à envoyer soi-même à l'adversaire, pour une partie de championnat, et qu'il ne réserve rien, parce que des joueurs ont cru qu'un message partait automatiquement. Pour une case réservée, elle ajoute qu'un amical y est réservé et sera annulé si une partie de championnat y est programmée. Le message n'est ni enregistré ni envoyé par la page.

#### Scenario: Envoi par WhatsApp
- **WHEN** le visiteur touche une case libre puis « Envoyer via WhatsApp »
- **THEN** WhatsApp s'ouvre avec le message prérempli, et le visiteur choisit lui-même le destinataire

#### Scenario: Copie du texte
- **WHEN** le visiteur touche « Copier le texte »
- **THEN** le message est copié et le bouton affiche brièvement « Texte copié », ou « Échec de la copie » si le navigateur refuse

#### Scenario: Case réservée proposée au championnat
- **WHEN** le visiteur touche une case « Réservé (amical) »
- **THEN** le message prérempli est proposé, avec la mention qu'un amical y est réservé et sera annulé si la partie y est programmée

### Requirement: Filtres des créneaux
La page SHALL proposer, dans un bloc repliable, un filtre par jour (Vendredi, Dimanche), un filtre par heure, et la case « Seulement les jours avec un créneau libre », cochée par défaut, qui masque les week-ends sans aucune case libre parmi les cases visibles. Une case réservée pour un amical compte comme libre, puisqu'elle reste disponible pour le championnat. Seules les heures possibles pour les jours cochés sont proposées. Replié, le bloc résume les filtres choisis (spec `programme`, « Résumé des filtres repliés ») ; la case décochée y figure comme « Jours complets compris ». Quand rien ne correspond, la page affiche « Aucune date ne correspond aux filtres. ». Les filtres et l'état du bloc MUST être retrouvés d'une visite à l'autre sur le même navigateur, sans être envoyés nulle part.

#### Scenario: Vendredi seul
- **WHEN** le visiteur ne garde que le vendredi
- **THEN** seules les heures 21h et 22h restent proposées et affichées

#### Scenario: Week-end complet masqué
- **WHEN** la case « Seulement les jours avec un créneau libre » est cochée et qu'un week-end n'a plus aucun créneau libre
- **THEN** ce week-end n'apparaît pas

#### Scenario: Week-end réservé pour des amicaux
- **WHEN** la case est cochée et que les seules cases sans partie de championnat d'un week-end sont réservées pour des amicaux
- **THEN** ce week-end apparaît

## ADDED Requirements

### Requirement: Réserver depuis une case
Dans la fenêtre de réservation (spec `reservation-amicale`), le détail d'une case libre SHALL proposer, sous le message à l'adversaire et séparé de lui, un bloc « Réserver pour un amical » : les mentions exigées par la spec `reservation-amicale`, un champ « Numéro de licence », un champ « E-mail » et un bouton « Réserver ». Les champs sont en 16 px et le bouton n'envoie rien tant que les deux champs ne sont pas remplis. Hors fenêtre, le bloc indique la date d'ouverture, ou rien si la date du créneau est atteinte.

#### Scenario: Réserver
- **WHEN** le visiteur touche une case libre dans la fenêtre, remplit sa licence et son e-mail puis touche « Réserver »
- **THEN** la page indique qu'un e-mail de confirmation est parti, et la case passe en « Réservé (amical) »

#### Scenario: Refus du script
- **WHEN** le script refuse la demande avec « Vous avez déjà une réservation à venir »
- **THEN** la page affiche ce message sous le bouton, et les champs gardent ce qui a été saisi

### Requirement: Lien de l'e-mail
Ouverte avec le paramètre `reservation` dans son adresse, la page SHALL lire la réservation auprès du script, puis afficher, en tête, son créneau, son état, et selon cet état le bouton « Confirmer ma réservation » ou « Annuler ma réservation ». Elle retire aussitôt le paramètre de l'adresse affichée, sans recharger la page. Un jeton inconnu ou expiré affiche « Ce lien n'est plus valable ».

#### Scenario: Confirmer depuis l'e-mail
- **WHEN** le licencié ouvre `creneaux.html?reservation=<jeton>` d'une demande en attente
- **THEN** la page montre le créneau et « Confirmer ma réservation », et l'adresse n'a plus de paramètre `reservation`

#### Scenario: Lien périmé
- **WHEN** le licencié ouvre le lien d'une réservation déjà passée
- **THEN** la page affiche « Ce lien n'est plus valable »

### Requirement: Aucun effet sur le site de la ligue
La page SHALL indiquer en permanence qu'elle n'a aucun effet sur le site de la ligue : elle montre l'occupation des créneaux et n'enregistre que des réservations d'amicaux, sur ce site seulement.

#### Scenario: En-tête
- **WHEN** un visiteur ouvre la page
- **THEN** l'en-tête indique que la page n'a aucun effet sur le site de la ligue, et que les réservations d'amicaux n'existent que sur ce site

## REMOVED Requirements

### Requirement: Lecture seule
**Reason** : la page enregistre désormais des réservations d'amicaux, auprès du script du site.
**Migration** : remplacée par « Aucun effet sur le site de la ligue », qui garde la promesse faite aux joueurs : rien ne change sur le site de la ligue.

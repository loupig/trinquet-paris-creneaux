# Spec Delta

## Purpose

Permettre à un licencié de réserver, depuis la page Créneaux, un créneau de championnat du Trinquet Paris resté libre, pour un amical ou un entraînement, sans validation de la ligue et sans compte, la partie de championnat restant toujours prioritaire.

## ADDED Requirements

### Requirement: Créneau réservable
Un créneau SHALL être réservable s'il appartient à la grille du trinquet (spec `creneaux`, « Grille fixe du trinquet »), qu'aucune partie de championnat ne l'occupe selon les règles de la spec `creneaux`, et qu'aucune réservation en attente ou confirmée ne le tient déjà. La réservation MUST être refusée par le script, même si la page l'a proposée, dès qu'une de ces conditions manque au moment de la demande.

#### Scenario: Créneau pris entre-temps
- **WHEN** deux licenciés demandent le même créneau libre à quelques secondes d'intervalle
- **THEN** la première demande est enregistrée, et la seconde reçoit « Ce créneau vient d'être réservé »

#### Scenario: Partie de championnat
- **WHEN** un licencié demande un créneau qu'une partie de championnat occupe depuis la dernière synchronisation
- **THEN** la demande est refusée avec « Ce créneau est pris par une partie de championnat »

### Requirement: Fenêtre de réservation
Un créneau SHALL être réservable du huitième jour avant sa date, à 0h, jusqu'à la veille à 23h59, heure de Paris. Hors de cette fenêtre, la page ne propose pas de réserver et indique, avant l'ouverture, la date à partir de laquelle on pourra le faire. Le script MUST refuser une demande hors fenêtre.

#### Scenario: Huit jours avant
- **WHEN** un licencié ouvre la page le samedi 12 décembre et touche le créneau libre du dimanche 20 décembre à 15h
- **THEN** la page lui propose de le réserver

#### Scenario: Trop tôt
- **WHEN** un licencié touche, le samedi 12 décembre, le créneau libre du dimanche 27 décembre à 15h
- **THEN** la page indique « Réservable à partir du samedi 19 décembre », sans formulaire

#### Scenario: Le jour même
- **WHEN** un licencié touche, le dimanche 20 décembre à 10h, le créneau libre du même jour à 15h
- **THEN** la page ne propose pas de le réserver

### Requirement: Réservation par un licencié
Pour réserver, le visiteur SHALL donner un numéro de licence et une adresse e-mail. Le script MUST refuser un numéro de licence absent de la table `licencies`, comparé sans les zéros de tête. Avant l'envoi, la page MUST afficher, sans fenêtre surgissante :
- que la réservation est enregistrée sur ce site uniquement et n'apparaît pas sur le site de la ligue ;
- qu'une partie de championnat reste prioritaire et peut l'annuler, avec un e-mail pour prévenir ;
- que l'e-mail sert seulement à confirmer, à annuler et à prévenir, et qu'il est effacé après la date du créneau.

Le numéro de licence et l'e-mail MUST NOT être affichés à qui que ce soit d'autre que le visiteur qui les saisit.

#### Scenario: Licence inconnue
- **WHEN** un visiteur demande un créneau avec un numéro de licence qui n'existe pas
- **THEN** la demande est refusée avec « Numéro de licence inconnu », et rien n'est enregistré

#### Scenario: Demande acceptée
- **WHEN** un licencié demande un créneau réservable avec sa licence et son e-mail
- **THEN** la page indique qu'un e-mail de confirmation vient de partir à cette adresse, et la case passe en « Réservé (amical) »

### Requirement: Une réservation à venir par licencié
Un licencié SHALL avoir au plus une réservation à venir, en attente ou confirmée. Le script MUST refuser une deuxième demande avec la même licence tant que la première n'est ni passée, ni annulée, ni expirée.

#### Scenario: Deuxième demande
- **WHEN** un licencié qui a une réservation confirmée pour dimanche en demande une autre pour vendredi
- **THEN** la demande est refusée avec « Vous avez déjà une réservation à venir », sans dire laquelle

### Requirement: Confirmation par e-mail
Une demande acceptée SHALL être enregistrée en attente, tenir le créneau, et déclencher un e-mail avec un lien vers la page Créneaux. Ce lien MUST seulement ouvrir la page, qui montre la réservation et un bouton « Confirmer ma réservation » : ouvrir le lien seul ne confirme rien, parce que des messageries ouvrent les liens d'elles-mêmes. Une réservation non confirmée dans l'heure expire et libère le créneau.

#### Scenario: Confirmer
- **WHEN** le licencié ouvre le lien de l'e-mail puis touche « Confirmer ma réservation »
- **THEN** la réservation est confirmée, et la page l'indique avec la date et l'heure du créneau

#### Scenario: Lien ouvert par la messagerie
- **WHEN** un service de messagerie ouvre le lien de l'e-mail sans exécuter la page
- **THEN** la réservation reste en attente

#### Scenario: Confirmation trop tardive
- **WHEN** le licencié ouvre le lien plus d'une heure après sa demande
- **THEN** la page indique que la demande a expiré, et le créneau est de nouveau réservable s'il est libre

### Requirement: Annuler sa réservation
L'e-mail de confirmation SHALL porter un lien d'annulation qui ouvre la page Créneaux avec la réservation et un bouton « Annuler ma réservation ». Annuler libère le créneau aussitôt et envoie un e-mail qui le confirme. Comme pour la confirmation, ouvrir le lien seul n'annule rien.

#### Scenario: Annuler
- **WHEN** le licencié ouvre le lien d'annulation puis touche « Annuler ma réservation »
- **THEN** la réservation est annulée, le créneau redevient libre, et le licencié peut en réserver un autre

### Requirement: Championnat prioritaire
Après chaque synchronisation avec le site de la ligue, le script SHALL comparer les réservations à venir, en attente ou confirmées, aux parties de championnat qui occupent la grille, avec les règles de la spec `creneaux` (Trinquet Paris seul, partie reportée à sa nouvelle date). Une réservation dont le créneau est désormais occupé, et dont l'heure n'est pas passée, MUST être annulée, et le licencié prévenu par un e-mail qui donne le créneau perdu et la raison.

#### Scenario: Report sur un créneau réservé
- **WHEN** une partie de championnat est reportée sur le dimanche 20 décembre à 15h, réservé pour un amical
- **THEN** à la synchronisation suivante, la réservation est annulée et le licencié reçoit un e-mail « Votre créneau du dimanche 20 décembre à 15h est repris par une partie de championnat »

#### Scenario: Créneau déjà commencé
- **WHEN** une partie de championnat est saisie sur le site de la ligue après l'heure d'un créneau réservé
- **THEN** la réservation n'est pas annulée et aucun e-mail ne part

### Requirement: Données d'une réservation conservées au minimum
Le script SHALL garder, pour chaque réservation : le créneau, le statut, les dates de demande, de confirmation et d'annulation, la licence, l'e-mail et le jeton des liens. La lecture des réservations par l'API MUST ne renvoyer que le créneau et son état, jamais la licence, l'e-mail ni le jeton. Le lendemain du créneau, ou dès l'expiration d'une demande, la licence, l'e-mail et le jeton MUST être effacés. Le reste est gardé, sans donnée personnelle, pour compter les réservations et les annulations.

#### Scenario: Lecture publique
- **WHEN** n'importe qui lit les réservations par l'API
- **THEN** il obtient des dates, des heures et des états, sans licence, sans e-mail et sans jeton

#### Scenario: Après le créneau
- **WHEN** le lendemain d'un créneau réservé, la tâche quotidienne du script passe
- **THEN** la ligne de cette réservation n'a plus ni licence, ni e-mail, ni jeton

### Requirement: Réservation indisponible
Quand la page ne peut pas lire les réservations, ou que le script refuse une demande pour une raison technique, la page SHALL garder l'affichage du championnat et indiquer « Réservation indisponible pour le moment » à la place du formulaire. Elle MUST NOT montrer une case réservée comme libre à réserver.

#### Scenario: Lecture des réservations en échec
- **WHEN** la lecture des réservations échoue et que les parties de championnat sont chargées
- **THEN** la grille du championnat s'affiche, et toucher une case libre montre « Réservation indisponible pour le moment » sans formulaire

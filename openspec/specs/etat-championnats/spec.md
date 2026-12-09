# etat-championnats Specification

## Purpose

Donner à chaque championnat (une série d'une spécialité) un état déduit des seules données de la ligue, commun à toutes les pages, pour montrer d'abord ce qui est en cours. Le reste de cette spec (championnats terminés, site sans championnat en cours) arrive avec le changement `etat-des-championnats`.

## Requirements

### Requirement: Championnat dont les engagements sont en cours
Le site SHALL appeler « championnat » une série d'une spécialité (par exemple la Série 1 de pala, ou la Série 1 de Xare). Un championnat qui compte au moins une équipe engagée et aucune partie publiée a ses engagements en cours, sans réglage à faire dans le code. Ses équipes existent alors pour tout le site, sans partie : liste et page de la page Équipes, équipes suivies. Une équipe engagée dont le club est inconnu de la table des clubs n'est pas montrée, faute de savoir l'écrire.

#### Scenario: Inscriptions
- **WHEN** deux équipes sont engagées en Série 3 et qu'aucune partie de Série 3 n'est publiée
- **THEN** ce championnat a ses engagements en cours, et ses deux équipes figurent sur la page Équipes

#### Scenario: Calendrier publié
- **WHEN** la ligue publie la première partie de la Série 3
- **THEN** ses équipes sont celles de ses parties, comme pour tout autre championnat

### Requirement: Séries et spécialités reconnues
Le site SHALL reconnaître les séries 1, 2 et 3 et les spécialités « Trinquet / P.G Pleine Masculin » (2) et « Xare » (6). Chaque série a sa couleur, en thème clair et sombre. Les filtres de série des pages Parties, Classement et Équipes MUST être construits d'après les séries présentes dans les données, sans en lister qui n'y sont pas ; une série qui apparaît pour la première fois est active.

#### Scenario: Équipe de Xare
- **WHEN** une équipe est engagée en spécialité 6
- **THEN** le site nomme sa spécialité « Xare »

#### Scenario: Série 3
- **WHEN** la Série 3 apparaît dans les données
- **THEN** elle a sa pastille de filtre, active, sa couleur et son libellé « Série 3 »

# Spec Delta

## MODIFIED Requirements

### Requirement: Périmètre du calendrier
La page SHALL lister toutes les rencontres publiées par la ligue, de toutes les séries reconnues (spec `etat-championnats`), tous lieux confondus, passées et à venir mélangées. Les rencontres d'un championnat terminé sont masquées par défaut et s'affichent à la demande (spec `etat-championnats`, « Championnats terminés à la demande »). Une rencontre dont la date ou l'heure est illisible MUST être absente de la page, sans message. Une partie reportée MUST apparaître à sa nouvelle date, à l'heure d'origine, sans mention du report.

#### Scenario: Toutes les parties de la saison
- **WHEN** un visiteur ouvre la page sans filtre restrictif
- **THEN** il voit les parties déjà jouées et les parties à venir des championnats en cours, tous lieux confondus

#### Scenario: Partie reportée
- **WHEN** une partie prévue le 12 octobre a été reportée au 19 octobre
- **THEN** elle apparaît le 19 octobre, à l'heure d'origine, et plus le 12

#### Scenario: Heure illisible
- **WHEN** une rencontre publiée n'a pas d'heure exploitable
- **THEN** elle n'apparaît pas sur la page

#### Scenario: Aucun championnat en cours
- **WHEN** tous les championnats publiés sont terminés et qu'un visiteur ouvre la page
- **THEN** la page dit « Aucun championnat en cours. » au-dessus de la ligne « N championnats terminés masqués · Afficher »

### Requirement: Filtres du calendrier
La page SHALL proposer, dans un bloc repliable, cinq filtres combinés entre eux : spécialité, série, lieu, phase, et « Masquer les parties passées ». Les pastilles de spécialité, de série, de lieu et de phase MUST être construites d'après toutes les rencontres du calendrier, championnats terminés compris, pas d'après celles qui restent affichées après filtrage. Par défaut, toutes les pastilles sont actives et les parties passées sont visibles. Une valeur qui apparaît pour la première fois dans les données MUST être active. Une partie du jour n'est jamais considérée comme passée. Quand aucune partie ne correspond, la page affiche « Aucune rencontre ne correspond aux filtres. ». Filtrer ne rappelle pas l'API.

#### Scenario: Une seule série
- **WHEN** le visiteur désactive la pastille « Série 2 »
- **THEN** seules les parties des autres séries restent affichées

#### Scenario: Masquer le passé le jour d'un match
- **WHEN** le visiteur active « Masquer les parties passées » un dimanche à 20h
- **THEN** les parties de ce dimanche restent affichées, même celles de 14h

#### Scenario: Nouveau lieu dans les données
- **WHEN** un lieu jamais rencontré apparaît dans les rencontres publiées
- **THEN** sa pastille existe et est active, et ses parties sont affichées

#### Scenario: Filtres trop stricts
- **WHEN** la combinaison des filtres n'en laisse passer aucune partie
- **THEN** la page affiche « Aucune rencontre ne correspond aux filtres. »

#### Scenario: Nouvelle série
- **WHEN** la ligue publie les premières parties de la Série 3
- **THEN** la pastille « Série 3 » existe et est active, et ses parties sont affichées

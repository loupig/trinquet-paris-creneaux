# Spec Delta

## MODIFIED Requirements

### Requirement: Filtres du classement
La page SHALL proposer, dans un bloc repliable, un filtre par spécialité et un filtre par série, construits d'après les données (spec `etat-championnats`, « Séries et spécialités reconnues »), tous actifs par défaut. Replié, le bloc résume les filtres choisis (spec `programme`, « Résumé des filtres repliés »), le découpage « Général » y compris. Ces filtres masquent des cartes entières et ne changent jamais le rang d'une équipe. Le choix de spécialité, de série et de découpage MUST être retrouvé d'une visite à l'autre sur le même navigateur, sans être envoyé nulle part. Quand aucune carte ne reste, la page affiche « Aucune équipe ne correspond aux filtres. ».

#### Scenario: Une seule série
- **WHEN** le visiteur désactive « Série 1 »
- **THEN** seules les cartes des autres séries restent, avec les mêmes rangs qu'avant

#### Scenario: Retour sur la page
- **WHEN** le visiteur a désactivé « Série 1 » puis revient le lendemain
- **THEN** la série 1 est toujours masquée

#### Scenario: Découpage retrouvé
- **WHEN** le visiteur a choisi « Général » puis recharge la page
- **THEN** la page s'affiche en classement général

## ADDED Requirements

### Requirement: Championnats terminés au classement
Les cartes d'un championnat terminé (spec `etat-championnats`), classements de poule, tableau final et simulateur compris, SHALL être masquées par défaut et s'afficher à la demande (« Championnats terminés à la demande »). Affichées, elles sont identiques à ce qu'elles étaient avant la fin du championnat, tableau final « Terminées » et ligne « 🏆 Champion de … » compris. Un championnat dont les engagements sont en cours n'a pas de carte au Classement, faute de partie. Sans aucune carte affichée, la page dit « Aucun championnat en cours. » au-dessus de la ligne des championnats terminés masqués.

#### Scenario: Après les finales
- **WHEN** les séries 1 et 2 sont terminées et qu'un visiteur ouvre le Classement
- **THEN** la page dit « Aucun championnat en cours. » et « 2 championnats terminés masqués · Afficher »

#### Scenario: Palmarès
- **WHEN** le visiteur ouvre `classement.html?termines`
- **THEN** il voit les classements des séries 1 et 2 et leurs tableaux finaux, avec leur champion

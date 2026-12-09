# Spec Delta

## MODIFIED Requirements

### Requirement: Bloc Mes équipes de l'accueil
Pour chaque équipe suivie, le bloc « Mes équipes » de l'accueil SHALL tenir sur une seule ligne, à la façon du Classement et de Parties : son rang de poule dans un rond, aux couleurs du podium pour les trois premiers (« – » sans rang), son nom court (coupé s'il ne tient pas), le jour et l'heure de sa prochaine partie à venir, même au-delà de dimanche (« plus de partie » sans partie à venir), et un chevron ; la série est la couleur du liseré et du fond de la ligne. Toucher la ligne déplie, sur un fond teinté, le rang en clair (par exemple « 3e sur 6, poule 2 »), calculé comme sur la page Classement, la série et la prochaine partie avec son adversaire, puis les joueurs déclarés à la ligue pour l'équipe (« Composition non déclarée à la ligue » sans composition ; aucune ligne de joueurs quand les compositions n'ont pas pu être chargées, pour ne pas dire « non déclarée » à tort) et le lien « Voir l'équipe → », qui ouvre la page Équipes sur cette équipe ; un second toucher replie. Une équipe sans partie jouée est indiquée « pas encore classée ». Une équipe sans partie à venir est indiquée « plus de partie programmée ». Un lien « Gérer → » ouvre la page Équipes pour suivre ou retirer des équipes. Le bloc ne permet pas de choisir ses équipes lui-même.

Une équipe d'un championnat terminé (spec `etat-championnats`) SHALL afficher « saison terminée » à la place de sa prochaine partie, précédé de « 🏆 » quand elle a gagné la finale, et le détail dit « Saison terminée » à la place de la prochaine partie. Une équipe d'un championnat dont les engagements sont en cours SHALL afficher « calendrier à venir », avec « – » dans son rond, et le détail dit « Inscrite, calendrier pas encore publié ».

#### Scenario: Équipe en cours de saison
- **WHEN** une équipe suivie est 3e de sa poule de 6 et joue dimanche à 16h
- **THEN** sa ligne affiche « 3 » dans un rond couleur bronze, son nom et « dim. 11 oct. 16h », et au toucher « 3e sur 6, poule 2 · Série 1 · prochaine partie dim. 11 oct. 16h contre » l'adversaire

#### Scenario: Ouvrir une équipe suivie
- **WHEN** le visiteur touche la ligne d'une équipe suivie sur l'accueil, puis « Voir l'équipe → »
- **THEN** la ligne déplie d'abord les joueurs de l'équipe, puis la page Équipes s'ouvre sur cette équipe

#### Scenario: Équipe pas encore classée
- **WHEN** une équipe suivie n'a encore joué aucune partie
- **THEN** son rond porte « – », et le détail indique « pas encore classée » à la place du rang

#### Scenario: Plus de partie
- **WHEN** une équipe suivie n'a plus aucune partie à venir
- **THEN** sa ligne indique « plus de partie », et le détail « plus de partie programmée »

#### Scenario: Équipe disparue des données
- **WHEN** une équipe suivie n'existe plus ni dans les rencontres publiées ni dans les engagements
- **THEN** elle n'apparaît ni dans le bloc ni dans les pastilles, sans message d'erreur

#### Scenario: Championne
- **WHEN** une équipe suivie a gagné la finale de la Série 2
- **THEN** sa ligne indique « 🏆 saison terminée »

#### Scenario: Équipe inscrite
- **WHEN** une équipe suivie est engagée en Série 3, sans partie publiée
- **THEN** sa ligne indique « calendrier à venir », avec « – » dans son rond

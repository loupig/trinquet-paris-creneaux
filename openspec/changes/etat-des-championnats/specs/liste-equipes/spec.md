# Spec Delta

## MODIFIED Requirements

### Requirement: Liste de toutes les équipes
Ouverte sans équipe dans l'adresse, la page Équipes SHALL montrer toutes les équipes engagées, hors clubs fictifs de la ligue (dont « Equipe à désigner »), en une carte par série et par poule, dans l'ordre des séries puis des poules. L'en-tête de chaque carte porte la pastille de la série et le numéro de la poule, comme au Classement. Une équipe sans partie de poule figure dans une carte « Hors poule » de sa série. Quand les données comptent plus d'une spécialité, l'en-tête de chaque carte nomme aussi sa spécialité.

Un championnat dont les engagements sont en cours (spec `etat-championnats`) SHALL avoir une carte « Engagements en cours », placée avant les cartes des autres championnats. Elle porte la pastille de sa série, nomme sa spécialité quand les données en comptent plus d'une, et liste ses équipes engagées par ordre alphabétique de nom court, avec « – » à la place du rang. Chaque ligne se comporte comme celle d'une autre équipe (« Ligne d'une équipe dans la liste », « Joindre le responsable depuis la liste »). Les équipes d'un championnat terminé sont masquées par défaut (spec `etat-championnats`, « Championnats terminés à la demande »).

#### Scenario: Ouvrir l'onglet
- **WHEN** un visiteur touche l'onglet « Équipes »
- **THEN** la page montre une carte par poule de chaque série, avec toutes les équipes engagées

#### Scenario: Pas d'équipe fictive
- **WHEN** le visiteur parcourt la liste
- **THEN** « Equipe à désigner » n'y figure pas

#### Scenario: Deux spécialités
- **WHEN** les données comptent les spécialités « Trinquet / P.G Pleine Masculin » et une autre
- **THEN** l'en-tête de chaque carte nomme sa spécialité, en plus de la série et de la poule

#### Scenario: Inscriptions en cours
- **WHEN** deux équipes sont engagées en Série 3 de pala et une en Xare, sans partie publiée
- **THEN** la page montre en tête une carte « Engagements en cours » pour la Série 3 de pala, avec ses deux équipes, et une pour la Série 1 de Xare, avec la sienne

#### Scenario: Joueurs d'une équipe inscrite
- **WHEN** le visiteur touche la ligne d'une équipe dont les engagements sont en cours
- **THEN** la ligne déplie ses joueurs déclarés à la ligue et le lien « Voir l'équipe → »

#### Scenario: Après les finales
- **WHEN** les séries 1 et 2 sont terminées
- **THEN** leurs cartes sont masquées, et la page dit « 2 championnats terminés masqués · Afficher »

### Requirement: Filtres de la liste
La liste de toutes les équipes SHALL être précédée d'un bloc Filtres, celui du Classement : spécialité et série, construites d'après les données (spec `etat-championnats`, « Séries et spécialités reconnues »), toutes actives par défaut. Les filtres masquent des cartes entières, sans changer aucun rang, cartes « Engagements en cours » comprises. Sans carte restante, la page dit « Aucune équipe ne correspond aux filtres. ». Le choix est retrouvé à la visite suivante, dans le navigateur. La page d'une équipe n'a pas ce bloc.

#### Scenario: Une seule série
- **WHEN** le visiteur désactive « Série 1 »
- **THEN** seules les cartes des autres séries restent, avec les mêmes rangs qu'avant, et le bloc replié résume les séries restantes

#### Scenario: Retour sur la page
- **WHEN** le visiteur a désactivé « Série 1 » puis revient le lendemain
- **THEN** la série 1 est toujours masquée

#### Scenario: Aucune équipe
- **WHEN** le visiteur désactive toutes les séries
- **THEN** la page dit « Aucune équipe ne correspond aux filtres. »

#### Scenario: Page d'une équipe
- **WHEN** le visiteur ouvre la page de Charlie 1
- **THEN** la page n'a pas de bloc Filtres

#### Scenario: Série 3 dans les données
- **WHEN** des équipes sont engagées en Série 3
- **THEN** le bloc Filtres propose une pastille « Série 3 », active

# Spec Delta

## ADDED Requirements

### Requirement: État d'un championnat
Le site SHALL appeler « championnat » une série d'une spécialité (par exemple la Série 1 de pala, ou la Série 1 de Xare), et lui donner l'un de trois états, déduit des seules données de la ligue, sans réglage à faire dans le code :
- **Engagements en cours** : au moins une équipe engagée, et aucune partie publiée ;
- **Terminé** : la finale a un score publié ; ou, sans finale au calendrier, toutes ses parties ont un score et la dernière s'est jouée il y a plus de 30 jours ;
- **En cours** : dans tous les autres cas où au moins une partie est publiée.

Toutes les pages MUST donner le même état au même championnat. Un score non chiffré (forfait) publié pour la finale compte comme un score.

#### Scenario: Finale jouée
- **WHEN** la finale de la Série 1 de pala a un score publié
- **THEN** ce championnat est terminé, même s'il reste dans son calendrier une partie de poule sans score

#### Scenario: Finale à venir
- **WHEN** toutes les parties de poule de la Série 2 ont un score et que sa finale n'en a pas encore
- **THEN** ce championnat est en cours

#### Scenario: Inscriptions
- **WHEN** deux équipes sont engagées en Série 3 et qu'aucune partie de Série 3 n'est publiée
- **THEN** ce championnat a ses engagements en cours

#### Scenario: Championnat sans finale
- **WHEN** un championnat n'a pas de finale au calendrier, que toutes ses parties ont un score et que la dernière s'est jouée il y a 31 jours
- **THEN** ce championnat est terminé

#### Scenario: Poules finies, finale pas encore publiée
- **WHEN** un championnat n'a pas de finale au calendrier, que toutes ses parties ont un score et que la dernière s'est jouée il y a 10 jours
- **THEN** ce championnat est en cours

### Requirement: Aucun championnat en cours
Le site SHALL être « sans championnat en cours » quand les données sont chargées et qu'aucun championnat n'est en cours, que les autres soient terminés, aient leurs engagements en cours, ou qu'il n'y en ait aucun. Sans données de la ligue en mémoire ni chargées, le site MUST se comporter comme si un championnat était en cours, pour ne rien masquer à tort.

#### Scenario: Entre deux saisons
- **WHEN** les séries 1 et 2 sont terminées et que la Série 3 a ses engagements en cours
- **THEN** le site est sans championnat en cours

#### Scenario: Reprise
- **WHEN** la ligue publie la première partie de la Série 3
- **THEN** le site a de nouveau un championnat en cours

#### Scenario: Première visite hors ligne
- **WHEN** un visiteur ouvre le site pour la première fois et que la source des données ne répond pas
- **THEN** le site se comporte comme si un championnat était en cours

### Requirement: Championnats terminés à la demande
Sur les pages Parties, Classement et Équipes (liste de toutes les équipes), les parties, cartes et équipes d'un championnat terminé SHALL être masquées par défaut. Quand au moins un championnat est masqué ainsi, la page MUST l'annoncer au-dessus de ses résultats par une ligne « N championnat(s) terminé(s) masqué(s) · Afficher ». « Afficher » les fait revenir, sous les mêmes filtres que les autres, et la ligne propose alors « Masquer ». Ce choix vaut pour la visite seulement : il n'est pas gardé sur l'appareil. Ouverte avec `?termines` dans son adresse, la page montre d'emblée les championnats terminés. La page d'une équipe (adresse `?equipe=…`) n'est jamais masquée, quel que soit l'état de son championnat.

#### Scenario: Ouvrir Parties après les finales
- **WHEN** les séries 1 et 2 sont terminées et qu'un visiteur ouvre Parties
- **THEN** aucune de leurs parties n'est affichée, et la page dit « 2 championnats terminés masqués · Afficher »

#### Scenario: Revoir les résultats
- **WHEN** le visiteur touche « Afficher »
- **THEN** les parties des séries 1 et 2 reviennent, et la ligne propose « Masquer »

#### Scenario: Visite suivante
- **WHEN** le visiteur a touché « Afficher », puis revient le lendemain
- **THEN** les championnats terminés sont de nouveau masqués

#### Scenario: Lien vers un palmarès
- **WHEN** un visiteur ouvre `classement.html?termines`
- **THEN** les classements des championnats terminés sont affichés

#### Scenario: Lien partagé vers une équipe
- **WHEN** un visiteur ouvre la page d'une équipe de Série 1 après la finale
- **THEN** la page de l'équipe s'affiche normalement

### Requirement: Séries et spécialités reconnues
Le site SHALL reconnaître les séries 1, 2 et 3 et les spécialités « Trinquet / P.G Pleine Masculin » (2) et « Xare » (6). Chaque série a sa couleur, en thème clair et sombre. Les filtres de série des pages Parties, Classement et Équipes MUST être construits d'après les séries présentes dans les données, sans en lister qui n'y sont pas.

#### Scenario: Équipe de Xare
- **WHEN** une équipe est engagée en spécialité 6
- **THEN** le site nomme sa spécialité « Xare »

#### Scenario: Série 3
- **WHEN** la Série 3 apparaît dans les données
- **THEN** elle a sa pastille de filtre, sa couleur et son libellé « Série 3 »

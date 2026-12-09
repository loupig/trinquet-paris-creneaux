# Spec Delta

## MODIFIED Requirements

### Requirement: Barre d'onglets
La barre d'onglets SHALL compter cinq entrées sur les sept pages du site (la page de redirection `equipes.html` exceptée), dans cet ordre : Accueil, Équipes, Parties, Classement, Créneaux, chacune avec une icône et un libellé. L'onglet de la page consultée apparaît comme onglet courant. Les pages Report et Compteur, qui ne sont pas des onglets, n'ont pas d'onglet courant. Sur un écran de 390 px de large, les cinq libellés MUST tenir sans être coupés et sans défilement horizontal, ce qui exclut d'ajouter une sixième entrée.

Quand le site est sans championnat en cours (spec `etat-championnats`), la barre SHALL se réduire à Accueil, Équipes et Créneaux, dans cet ordre : Parties et Classement n'ont plus rien de courant à montrer, alors que les créneaux du Trinquet Paris restent utiles. L'onglet de la page consultée MUST rester affiché, à sa place, même s'il fait partie des onglets retirés. La barre se décide à l'ouverture de la page, d'après l'état gardé sur l'appareil lors du dernier chargement des données, sans attendre l'API ni apparaître d'abord complète. Elle se met à jour quand de nouvelles données changent cet état. Sans état gardé, la barre compte ses cinq entrées. Les pages retirées de la barre restent ouvertes à qui en a l'adresse.

#### Scenario: Aller sur la page Équipes depuis une autre page
- **WHEN** un visiteur sur la page Classement touche l'onglet « Équipes »
- **THEN** la liste de toutes les équipes s'ouvre et l'onglet « Équipes » est marqué comme courant

#### Scenario: Page hors onglets
- **WHEN** un visiteur est sur la page Compteur ou sur la page Report
- **THEN** la barre d'onglets est présente, sans onglet marqué comme courant

#### Scenario: Écran étroit
- **WHEN** une page du site est affichée sur un écran de 390 px de large
- **THEN** les cinq onglets sont visibles, libellés entiers, sans défilement horizontal

#### Scenario: Entre deux saisons
- **WHEN** un visiteur ouvre l'accueil alors que le site est sans championnat en cours
- **THEN** la barre ne montre que « Accueil », « Équipes » et « Créneaux »

#### Scenario: Page retirée ouverte par un lien
- **WHEN** un visiteur ouvre le Classement par le palmarès de l'accueil alors que le site est sans championnat en cours
- **THEN** la barre montre « Accueil », « Équipes », « Classement », marqué comme courant, et « Créneaux »

#### Scenario: Première visite
- **WHEN** un visiteur ouvre le site pour la première fois, sans rien de gardé sur l'appareil
- **THEN** la barre montre ses cinq onglets tant que les données ne sont pas chargées

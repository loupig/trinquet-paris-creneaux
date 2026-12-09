# Spec Delta

## MODIFIED Requirements

### Requirement: Équipe affichée
La page SHALL porter sur l'équipe désignée dans l'adresse de la page. Sans équipe dans l'adresse, la page MUST montrer la liste de toutes les équipes (spec `liste-equipes`), et non la dernière équipe consultée ni une équipe suivie. Une équipe désignée qui n'existe ni dans les rencontres publiées ni dans les engagements est traitée comme absente : la page montre la liste, sans message d'erreur.

#### Scenario: Lien partagé
- **WHEN** un visiteur ouvre un lien de la page qui désigne une équipe
- **THEN** la page montre cette équipe, même s'il ne la suit pas et ne l'a jamais consultée

#### Scenario: Retour par l'onglet
- **WHEN** un visiteur a consulté une équipe, puis revient plus tard sur la page par l'onglet, sans équipe dans l'adresse
- **THEN** la page montre la liste de toutes les équipes

#### Scenario: Première visite d'un visiteur qui suit des équipes
- **WHEN** un visiteur qui suit deux équipes ouvre la page pour la première fois, sans équipe dans l'adresse
- **THEN** la page montre la liste de toutes les équipes, sous les pastilles de ses deux équipes suivies

#### Scenario: Première visite sans équipe suivie
- **WHEN** un visiteur qui ne suit aucune équipe ouvre la page pour la première fois, sans équipe dans l'adresse
- **THEN** la page montre la liste de toutes les équipes, sans pastilles

#### Scenario: Équipe introuvable
- **WHEN** l'adresse désigne une équipe absente des rencontres publiées et des engagements
- **THEN** la page montre la liste de toutes les équipes, sans message d'erreur

#### Scenario: Équipe seulement engagée
- **WHEN** l'adresse désigne une équipe engagée en Série 3, sans partie publiée
- **THEN** la page montre cette équipe

## ADDED Requirements

### Requirement: Équipe sans partie publiée
La page d'une équipe engagée sans aucune partie publiée SHALL montrer son en-tête (nom, série, spécialité quand les données en comptent plus d'une), le bouton « Suivre », sa composition (« Composition de l'équipe ») et le contact de son responsable (« Contact du responsable de l'équipe »), puis « Calendrier pas encore publié par la ligue. » à la place de la prochaine partie, du bilan, du rang, de l'objectif de qualification, du reste à jouer et de la liste des parties. Elle MUST NOT proposer « Prévenir l'équipe », faute de partie à annoncer.

#### Scenario: Équipe de Série 3 avant le calendrier
- **WHEN** un visiteur ouvre la page d'une équipe engagée en Série 3, sans partie publiée
- **THEN** il voit son nom, « Série 3 », « Suivre », ses joueurs et « Calendrier pas encore publié par la ligue. », sans bilan, sans rang et sans « Prévenir l'équipe »

#### Scenario: Calendrier publié
- **WHEN** la ligue publie les parties de cette équipe
- **THEN** la page montre sa prochaine partie et ses parties, comme pour toute équipe

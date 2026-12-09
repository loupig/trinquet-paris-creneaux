# Spec Delta

## ADDED Requirements

### Requirement: Composition rattachée à sa spécialité
La composition et le contact du responsable d'une équipe SHALL être retrouvés dans les engagements par sa spécialité, son club, sa série et son numéro d'équipe. Deux équipes d'un même club, de même série et de même numéro, mais de spécialités différentes, MUST garder chacune sa composition et son contact, sur toutes les pages qui les montrent.

#### Scenario: Même club en pala et en Xare
- **WHEN** l'équipe 1 d'un club est engagée en Série 1 de pala et en Série 1 de Xare, avec des joueurs différents
- **THEN** chaque équipe montre ses propres joueurs, et ses boutons de contact joignent son propre responsable

### Requirement: État de la saison gardé sur l'appareil
Après chaque chargement réussi des rencontres de toutes les séries, les pages qui les lisent SHALL garder sur l'appareil le seul fait que le site soit, ou non, sans championnat en cours (spec `etat-championnats`), pour que toutes les pages décident de leur barre d'onglets avant tout appel à l'API. Cet état MUST NOT contenir de donnée de joueur, d'équipe ni de responsable. Un état illisible est ignoré, comme s'il n'y en avait pas.

#### Scenario: Ouvrir le Compteur entre deux saisons
- **WHEN** un visiteur a ouvert l'accueil sans championnat en cours, puis ouvre le Compteur
- **THEN** la barre du Compteur ne montre que « Accueil », « Équipes » et « Créneaux », sans appel à l'API

#### Scenario: État abîmé
- **WHEN** l'état gardé sur l'appareil est illisible
- **THEN** la barre compte ses cinq onglets

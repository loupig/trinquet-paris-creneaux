# Proposal

## Why

Les finales de la Série 1 (4 décembre) et de la Série 2 (6 décembre) sont jouées. Le site continue pourtant de les montrer comme si la saison durait : barres d'avancement, calendrier, classements et listes d'équipes qui ne servent plus à personne.

Le prochain championnat se construit déjà dans les données de la ligue, dans la même compétition (20270301) :
- deux équipes sont engagées en **Série 3** de la spécialité 2 (pala gomme pleine) ;
- une équipe est engagée en **Xare** (spécialité 6).

Le site n'en montre rien, parce qu'il construit ses équipes à partir des parties publiées, et seulement pour les séries 1 et 2. Un joueur ne peut donc pas vérifier que son équipe est inscrite ni qui la compose.

Ces engagements révèlent aussi une erreur déjà en ligne. Les compositions et les contacts sont rangés par club, série et numéro d'équipe, **sans la spécialité**. Or l'équipe 1 du club 03-750-022 est engagée à la fois en Série 1 de pala et en Série 1 de Xare. L'une des deux compositions écrase l'autre, si bien qu'une équipe peut afficher les joueurs et le responsable de l'autre.

## What Changes

**Un état par championnat**, déduit des données, sans réglage. Un championnat, c'est une série d'une spécialité (« Série 1 » de pala, « Série 1 » de Xare…).
- **Engagements en cours** : des équipes engagées, aucune partie publiée.
- **En cours** : au moins une partie publiée, et pas terminé.
- **Terminé** : le score de la finale est publié. Sans finale au calendrier, toutes les parties ont un score et la dernière remonte à plus de 30 jours.

Le changement est livré en trois lots, chacun utile seul.

**Lot 1. Les engagements en cours, et la correction des compositions**
- Les compositions et les contacts sont rattachés aussi à la spécialité, sur les cinq pages qui les lisent.
- Le site reconnaît la Série 3 (avec sa couleur, en clair et en sombre) et la spécialité 6, « Xare ».
- Équipes montre une carte « Engagements en cours » par championnat en construction, avec ses équipes, leurs joueurs au toucher et de quoi joindre le responsable.
- La page d'une équipe sans partie publiée montre son en-tête, le bouton Suivre, sa composition et son contact, et dit « Calendrier pas encore publié par la ligue ».

**Lot 2. Les championnats terminés, repliés et consultables à la demande**
- Sur Parties, Classement et Équipes, les championnats terminés sont masqués par défaut. Une ligne « 2 championnats terminés masqués · Afficher » les fait revenir, le temps de la visite. L'adresse `?termines` ouvre la page avec eux.
- Sur l'accueil, un championnat terminé tient en une ligne (« Série 1 · Terminé · 🏆 Champion : … »), qui mène à son classement. Un championnat dont les engagements sont en cours tient lui aussi en une ligne (« Série 3 · Engagements en cours · 2 équipes inscrites »).
- Une équipe suivie d'un championnat terminé affiche « saison terminée », avec 🏆 si elle est championne. Une équipe suivie dont les engagements sont en cours affiche « calendrier à venir ».

**Lot 3. Quand aucun championnat n'est en cours**
- L'accueil remplace le bloc de la semaine par une carte « Aucun championnat en cours ». Elle donne les championnats dont les engagements sont en cours, avec un lien vers les équipes inscrites, puis le palmarès de la saison terminée.
- La barre d'onglets se réduit à **Accueil**, **Équipes** et **Créneaux**. Parties et Classement restent ouvertes à qui en a l'adresse, ou le lien du palmarès. L'onglet de la page consultée reste toujours affiché. Sans données en mémoire (première visite), les cinq onglets s'affichent.
- **BREAKING (navigation)** : la barre n'a plus toujours cinq entrées.

## Capabilities

### New Capabilities
- `etat-championnats` : l'état d'un championnat et du site, les séries et spécialités reconnues, et l'affichage à la demande des championnats terminés, communs à toutes les pages.

### Modified Capabilities
- `accueil` : « Composition de l'accueil » (la carte « Aucun championnat en cours ») et « Avancement des championnats » (une ligne pour un championnat terminé ou dont les engagements sont en cours).
- `navigation` : « Barre d'onglets », réduite quand aucun championnat n'est en cours.
- `liste-equipes` : « Liste de toutes les équipes » (les cartes « Engagements en cours », les championnats terminés masqués) et « Filtres de la liste » (les séries prises dans les données).
- `mon-equipe` : une équipe sans partie publiée.
- `mes-equipes` : « Bloc Mes équipes de l'accueil », pour une équipe d'un championnat terminé ou dont les engagements sont en cours.
- `programme` : « Périmètre du calendrier » et « Filtres du calendrier ».
- `classement` : « Filtres du classement », et les championnats terminés masqués.
- `donnees-api` : la composition rattachée à sa spécialité.

## Impact

- **Pages** :
  - `index.html`, `equipe.html`, `programme.html`, `classement.html` : le calcul de l'état et l'affichage de chaque lot ;
  - `creneaux.html` : la clé des compositions, la Série 3 et la barre d'onglets ;
  - `report.html` et `compteur.html` : la barre d'onglets seulement ;
  - chaque page modifiée change son `Version AAAA.MM.JJ`.
- **Constantes dupliquées** : `SERIE_LABELS` reçoit `"3"` et `SPEC_LABELS` reçoit `"6": "Xare"`, à l'identique dans chaque page qui les porte.
- **Couleurs** : `--serie3-bg`, `--serie3-text` et `--serie3-border`, avec leurs valeurs sombres dans les deux blocs (spec `apparence`).
- **`localStorage`** : une clé nouvelle, `lidfpb_etat_saison_v1`. Elle sert à décider de la barre d'onglets avant tout chargement de données. README à jour.
- **Tests** : des jeux de données propres à chaque scénario (engagements seuls, finale jouée, saison finie, même équipe en pala et en Xare), servis par une route comme « Classement : phases finales jouées ».
- **Revue** : `/code-review`, et `/security-review`, car le changement touche aux données de l'API (compositions et contacts) et au `localStorage`.
- **Hors champ** :
  - archiver à la main, ou par une liste dans le code ;
  - lire une autre compétition que celle que l'API sert par défaut. Quand le propriétaire du script passera à la compétition suivante, les championnats de 2026-2027 disparaîtront, comme aujourd'hui ;
  - un palmarès détaillé (demi-finalistes, parcours) au-delà du champion ;
  - le Compteur et le Report, qui ne changent que par la barre d'onglets.

## Hypothèses à valider

1. **Les joueurs cherchent leur équipe pendant les inscriptions.** On le saura par les retours des responsables après le partage de la page Équipes, faute de statistiques sur le site.
2. **Masquer les championnats terminés ne gêne personne.** Si plusieurs joueurs demandent où est passé le classement de la Série 1, on les rendra visibles par défaut et repliés.
3. **Trois onglets suffisent entre deux saisons.** Le lien du palmarès sur l'accueil doit suffire pour revoir les résultats.
4. **La règle des 30 jours convient aux championnats sans finale.** Retenue le 9 décembre ; le format du Xare (avec ou sans finale) reste inconnu, la règle le couvre dans les deux cas.

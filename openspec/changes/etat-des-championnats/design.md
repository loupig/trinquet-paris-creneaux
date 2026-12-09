# Design

## Context

Constats faits le 9 décembre 2026, sur le code et sur les données de l'API (en agrégats) :

- **Données** : la compétition servie par défaut (20270301) compte 88 rencontres, toutes en spécialité 2, séries 1 et 2, et les deux finales ont un score. Les engagements comptent 29 lignes, dont 2 en spécialité 2 série 3 et 1 en spécialité 6 série 1. Ces trois engagements ont `Poule` à `"0"` et aucune rencontre.
- **Séries filtrées** : six pages (`index`, `equipe`, `programme`, `classement`, `report`, `creneaux`) écartent toute rencontre dont la catégorie n'est pas une clé de `SERIE_LABELS` (`{ "1", "2" }`). `SPEC_LABELS` ne connaît que `"2"`.
- **Équipes construites à partir des rencontres** : `buildTeams` (`equipe.html`) ne crée une équipe qu'à partir d'une rencontre. Une équipe seulement engagée n'existe donc nulle part. Le nom de son club est pourtant connu, par la table `clubs` (`buildClubMap`, `buildNumeroClubMap`).
- **Clé des engagements** : `buildEngagementsIndex` (`equipe`, `programme`, `creneaux`), et le même index en ligne dans `index` et `classement`, utilisent `Numéro club|Catégorie|Equipe`, sans la spécialité. Aujourd'hui, `03-750-022|1|1` existe en spécialité 2 et en spécialité 6. La dernière ligne lue gagne.
- **Barre d'onglets** : du HTML statique, cinq `<a>` dans `<nav class="tab-bar">`, recopiés dans les sept pages.
- **Cache partagé** : `lidfpb_api_v1:<url>`. La page Créneaux demande des rencontres filtrées par lieu (une autre URL), et le Compteur n'appelle pas l'API.
- **Ce qui existe déjà** : le Classement sait déjà qu'une série est terminée et qui est son champion (`tableau.champion`, « Terminées »). La spec `donnees-api` impose de ne rien afficher de partiel en cas d'échec sans données gardées.

Contraintes : pages autonomes, sans build, avec leurs constantes dupliquées à l'identique. Pas de fenêtre surgissante. Une couleur nouvelle se déclare en clair et dans les deux blocs sombres. Une clé `localStorage` nouvelle porte le préfixe `lidfpb_`, le suffixe `_v1` et une ligne dans le README. Dépôt public, donc des données de test inventées.

## Goals / Non-Goals

**Goals :**
- Une seule règle d'état, recopiée à l'identique dans chaque page, qui ne demande aucune intervention à la fin d'un championnat.
- Montrer les équipes inscrites avant la publication du calendrier.
- Corriger la confusion des compositions entre spécialités.
- Trois lots livrables et utiles séparément.

**Non-Goals :**
- Lire une compétition autre que celle servie par défaut (`no_compet`).
- Un palmarès au-delà du champion.
- Garder sur l'appareil le choix « Afficher les championnats terminés ».
- Factoriser du code entre pages.

## Decisions

### 1. Une fonction `etatsChampionnats(rencontres, engagements, aujourdhui)`, recopiée

Elle renvoie un objet indexé par `spec|cat`, et une valeur globale :

```
{ par: { "2|1": { etat: "termine", champion: { club, equipe } | null },
         "2|3": { etat: "engagements", nbEquipes: 2 }, … },
  enCours: false }
```

- Elle travaille sur les rencontres **brutes**, avant `masquerFinalesPrematurees`, et ne garde que les lignes avec `oid`.
- **`termine`** : une rencontre de phase `"12"` a un score (`hasScore`, forfait compris). Sinon, si le championnat n'a aucune phase 12, toutes ses rencontres ont un score et la plus récente date effective (`effectiveDate`) est antérieure à `aujourdhui - 30 jours`.
- **`engagements`** : au moins un engagement `spec|cat`, et aucune rencontre. `nbEquipes` compte les triplets distincts club, équipe, spécialité.
- **`enCours`** vaut `true` dès qu'un championnat est `en_cours`.
- **Le champion** est le côté vainqueur de la finale. Un forfait non chiffré donne un champion `null` : la ligne dit alors « Terminé », sans nom.

La fonction tient en une quarantaine de lignes et se recopie dans `index`, `equipe`, `programme` et `classement`. `report` en recopie seulement le calcul de `enCours` (décision 4).

*Écarté* : une liste `ARCHIVES` dans le code, qu'il faudrait mettre à jour à la main dans quatre pages ; et la seule règle « finale jouée », qui laisserait pour toujours « en cours » un championnat sans finale.

### 2. Séries et spécialités reconnues

- `SERIE_LABELS` passe à `{ "1": "Série 1", "2": "Série 2", "3": "Série 3" }` et `SPEC_LABELS` reçoit `"6": "Xare"`, dans chaque page qui porte ces constantes.
- Nouvelles variables `--serie3-bg`, `--serie3-text` et `--serie3-border`. Proposition : un violet, pour rester distinct du vert de la série 1, de l'orange de la série 2 et des couleurs du podium. Valeur claire `#f1ecfd` / `#6d28d9` / `#d9cdf7`, valeur sombre `#241a3d` / `#c4b5fd` / `#3b2d63`. Contraste à vérifier au test « même palette sombre » et sur capture. Les classes `.serie-3` suivent celles des séries 1 et 2 partout où elles existent.
- Les pastilles de série des filtres sont déjà construites d'après les données sur Parties ; on vérifie, lors de l'implémentation, qu'il en va de même sur Classement et Équipes, et on les aligne sinon.
- Une Série 1 de Xare garde la couleur de la série 1 ; c'est le nom de la spécialité, dans l'en-tête des cartes, qui la distingue. Cela suffit tant qu'il n'y a qu'une équipe de Xare.

### 3. Clé des engagements avec la spécialité

La clé devient `Spécialité|Numéro club|Catégorie|Equipe` dans les cinq index. Les appels (`engagementDe`, `getRoster`, `getContact` et leurs équivalents en ligne) reçoivent la spécialité de la rencontre. C'est un correctif autonome, testé à part : il ouvre le lot 1.

### 4. État de la saison gardé : `lidfpb_etat_saison_v1`

- **Contenu** : `{"enCours": true|false, "lastSync": "<ISO>"}`. Ni équipe, ni joueur, ni contact.
- **Qui l'écrit** : `index`, `equipe`, `programme`, `classement` et `report` (quand elle a chargé ses rencontres), après chaque chargement réussi, gardé ou frais. Ce sont les pages qui lisent les rencontres de tous les lieux.
- **Qui le lit** : les sept pages, par un petit script **synchrone placé juste après `<nav class="tab-bar">`**. Il ajoute l'attribut `hidden` aux onglets Parties, Classement et Créneaux, sauf à l'onglet courant (`aria-current="page"`), avant le premier affichage. Il n'y a donc pas de saut.
- **Quand des données fraîches changent l'état**, la page réapplique la même fonction, `appliquerBarre(enCours)`.
- **Lecture protégée** : `try/catch`, et toute valeur autre qu'un booléen `enCours` vaut « en cours ».

*Écarté* : lire la clé du cache de l'API (il faut l'URL exacte, `API_BASE` compris, dans le Compteur, et recalculer l'état à chaque page) ; une barre décidée après le chargement (un saut à chaque visite).

### 5. « Afficher les championnats terminés » : un état de visite et `?termines`

- Chaque page concernée a une variable `voirTermines`, initialisée par la présence de `termines` dans `location.search`.
- La ligne « N championnat(s) terminé(s) masqué(s) · Afficher » est un `<button>` dans la page, placé au-dessus des résultats, sous le bloc Filtres. Le toucher bascule `voirTermines` et redessine sans appel réseau.
- Le masquage s'applique **avant** les filtres : les pastilles (spécialité, série, lieu, phase) restent construites sur toutes les rencontres, pour qu'afficher les championnats terminés retrouve les filtres choisis.
- `?equipe=…` passe outre, comme le demande la spec.

### 6. Équipes seulement engagées (lot 1)

- `buildTeams` reçoit aussi les engagements. Pour chaque engagement `spec|cat|numéroClub|equipe` sans équipe déjà créée, il crée une équipe sans parties. Le code de club concaténé se retrouve par l'inverse de `buildNumeroClubMap`, et le nom du club par `buildClubMap`.
- Un engagement dont le club est introuvable dans `clubs` est ignoré : on ne sait pas l'écrire. C'est un cas à surveiller, pas à traiter.
- La carte « Engagements en cours » est rendue par le même code que les cartes de poule, triée par nom court, avec « – » à la place du rang.
- **Communications du mode organisateur** : une équipe sans partie n'a ni « prochaine partie » ni phase finale. Les communications qui en dépendent l'ignorent déjà, et seule « Perso » peut lui être envoyée. On le vérifie par un scénario.
- **Accueil, Mes équipes** : l'index des équipes suivies se construit de la même façon, pour qu'une équipe inscrite et suivie ne soit pas prise pour une « équipe disparue des données ».

### 7. Accueil sans championnat en cours (lot 3)

- La carte « Aucun championnat en cours » remplace le bloc de la semaine, au même endroit de la grille. Sur ordinateur, elle prend sa colonne (spec `apparence`).
- Le bloc « Championnats » montre alors les seules lignes des championnats terminés et de ceux dont les engagements sont en cours.

## Risks / Trade-offs

- **Faux « terminé »** : un forfait en finale saisi sans score chiffré compte comme un score, et c'est voulu. Une finale publiée puis annulée ferait au plus revenir le championnat à « en cours ». → Scénarios dédiés.
- **Règle des 30 jours** : arbitraire. Un championnat sans finale dont la dernière partie est reportée de plus de 30 jours passerait « terminé ». → Hypothèse 4 de la proposition, à confirmer pour le Xare.
- **Barre réduite et perte de repères** : un joueur habitué à Parties ne trouve plus l'onglet entre deux saisons. → L'onglet courant n'est jamais retiré, et les adresses et le lien du palmarès restent.
- **Six pages à toucher, et de la duplication** : c'est la règle du dépôt. → Une fonction recopiée à l'identique, avec un test qui compare l'état calculé par chaque page sur les mêmes données.
- **Changement de compétition côté script** : les championnats terminés disparaîtront alors des données, et leur archive avec. → Hors champ, dit dans la proposition.

## Migration Plan

Trois PR, une par lot, chacune avec ses tests et ses captures :
1. Clé des engagements, Série 3 et Xare, engagements en cours dans Équipes. **Utile dès maintenant.**
2. Championnats terminés masqués et consultables, et lignes de l'accueil.
3. « Aucun championnat en cours » et barre réduite, avec la clé `lidfpb_etat_saison_v1`.

Retour arrière : chaque lot se défait par un `git revert` de sa PR. La clé `lidfpb_etat_saison_v1` laissée sur les appareils est sans effet une fois que plus personne ne la lit.

## Open Questions

- Le Xare a-t-il une finale (phase 12) ? Sinon, la règle des 30 jours convient-elle ?
- Le violet proposé pour la Série 3 convient-il ? À valider sur capture.
- Faut-il, au lot 3, garder l'onglet Créneaux pour des parties amicales ? La spec `creneaux` dit que la grille est réservée au championnat. On propose donc de le retirer.

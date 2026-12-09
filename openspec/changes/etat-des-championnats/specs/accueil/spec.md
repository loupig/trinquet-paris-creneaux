# Spec Delta

## MODIFIED Requirements

### Requirement: Composition de l'accueil
L'accueil SHALL présenter, dans cet ordre, le bloc « Mes équipes », le bloc de la semaine puis le bloc « Championnats » (avancement de la saison), et aucun autre bloc de contenu. Seuls des bandeaux peuvent les précéder : l'appel à donner son avis, le temps d'une campagne, puis l'échec des données (spec `donnees-api`) et les parties en double (ci-dessous). Le bloc de la semaine réunit, sous deux onglets, les résultats depuis vendredi (spec `derniers-resultats`) et les parties d'ici dimanche (spec `affiche-week-end`).

Quand le site est sans championnat en cours (spec `etat-championnats`), une carte « Aucun championnat en cours » SHALL prendre la place du bloc de la semaine. Elle nomme chaque championnat dont les engagements sont en cours avec son nombre d'équipes inscrites (« Série 3 · 2 équipes inscrites »), puis donne un lien « Voir les équipes inscrites → » vers la page Équipes. Sans engagement en cours, elle dit seulement « Le prochain championnat n'est pas encore ouvert. ». Le bloc « Championnats » donne alors le palmarès des championnats terminés (ci-dessous, « Avancement des championnats »).

#### Scenario: Ouverture de l'accueil
- **WHEN** un visiteur ouvre l'accueil et que les données sont chargées
- **THEN** il voit « Mes équipes », le bloc de la semaine puis « Championnats », et rien d'autre entre l'en-tête et le pied de page

#### Scenario: Entre deux saisons
- **WHEN** les séries 1 et 2 sont terminées et que deux équipes sont engagées en Série 3
- **THEN** l'accueil montre « Mes équipes », la carte « Aucun championnat en cours » avec « Série 3 · 2 équipes inscrites » et le lien « Voir les équipes inscrites → », puis « Championnats »

#### Scenario: Rien en préparation
- **WHEN** tous les championnats sont terminés et qu'aucune équipe n'est engagée ailleurs
- **THEN** la carte « Aucun championnat en cours » dit « Le prochain championnat n'est pas encore ouvert. »

### Requirement: Avancement des championnats
Le bloc « Championnats » SHALL donner le nombre de parties jouées sur le total, toutes phases confondues, puis, par spécialité et par série, deux lignes avec leur barre : « Poules » et « Phases finales », chacune avec ses parties jouées sur son total. Une ligne sans aucune partie dans les données n'apparaît pas. Sous chaque série, un encart rappelle les dates des 1/4, 1/2 et finale de cette série, lues dans ses parties, sans les créneaux ; il reste affiché jusqu'au jour de la dernière de ces dates inclus.

Une série terminée (spec `etat-championnats`) SHALL tenir en une seule ligne, sans barre ni encart : « Série 1 · Terminé », suivi de « 🏆 Champion : » et du nom court du vainqueur de la finale quand il est connu. Cette ligne est un lien vers le Classement, ouvert avec les championnats terminés (`classement.html?termines`). Une série dont les engagements sont en cours tient aussi en une ligne, sans barre : « Série 3 · Engagements en cours · 2 équipes inscrites », qui mène à la page Équipes. Le total de parties jouées en tête du bloc ne compte que les championnats en cours ; sans championnat en cours, il n'apparaît pas.

#### Scenario: Phase de poules en cours
- **WHEN** la série 1 a joué 24 de ses 30 parties de poule et aucune de ses 7 parties de phase finale
- **THEN** elle affiche « Poules 24 / 30 » et « Phases finales 0 / 7 », suivies de l'encart « Phases finales : 1/4 sam. 14/11 · 1/2 dim. 29/11 · finale dim. 6/12 »

#### Scenario: Saison terminée
- **WHEN** la finale de la série 1 a un score publié
- **THEN** la série 1 tient en une ligne « Série 1 · Terminé · 🏆 Champion : » suivie du nom court du vainqueur, sans barre ni encart des phases finales

#### Scenario: Revoir un classement terminé
- **WHEN** le visiteur touche la ligne de la série 1 terminée
- **THEN** le Classement s'ouvre avec les championnats terminés affichés

#### Scenario: Inscriptions ouvertes
- **WHEN** deux équipes sont engagées en Série 3, sans partie publiée
- **THEN** le bloc montre « Série 3 · Engagements en cours · 2 équipes inscrites », qui mène à la page Équipes

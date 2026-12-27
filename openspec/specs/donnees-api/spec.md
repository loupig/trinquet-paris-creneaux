# donnees-api Specification

## Purpose

Fixer comment les pages obtiennent les données de la ligue, comment elles réagissent quand ces données manquent, et quelles données personnelles elles peuvent montrer.

## Requirements

### Requirement: Source des données
Les pages Accueil, Équipes, Parties, Classement, Créneaux et Report SHALL lire, en lecture seule, une copie synchronisée des données publiées par la ligue, et indiquer dans leur en-tête la source (« site de la ligue », avec un lien) et la date de la dernière synchronisation de cette copie. Quand cette date est inconnue, l'en-tête indique « information indisponible ». La page Report ouverte sans partie désignée ne lit rien et indique « sans objet ». Aucune page ne modifie quoi que ce soit sur le site de la ligue.

#### Scenario: Date de synchronisation
- **WHEN** un visiteur ouvre la page Classement et que les données sont chargées
- **THEN** l'en-tête indique la date et l'heure de la dernière synchronisation

### Requirement: Données réutilisées d'une page à l'autre
Les données déjà obtenues SHALL être gardées dans le navigateur et réutilisées par les pages qui font la même demande (la page Créneaux fait ses propres demandes de rencontres, filtrées par lieu), pour que passer d'une page à l'autre n'impose pas d'attendre de nouveau la réponse de la ligue, qui prend environ deux secondes par appel. Une page affiche d'abord ce qu'elle a déjà, puis, si ces données ont plus de cinq minutes, les redemande en arrière-plan. Elle ne se redessine que si une nouvelle synchronisation a eu lieu depuis les données affichées ou si le nombre de lignes a changé, pour ne pas refermer ce que le visiteur vient d'ouvrir. Sinon, seule la date de l'en-tête est mise à jour. Sans données gardées, un squelette de chargement s'affiche pendant l'attente.

#### Scenario: Enchaîner deux pages
- **WHEN** un visiteur passe de la page Parties à la page Report deux minutes après avoir ouvert Parties
- **THEN** la page Report s'affiche sans attendre de nouvel appel pour les données déjà obtenues

#### Scenario: Données inchangées
- **WHEN** un visiteur a déplié une partie et que la revalidation en arrière-plan ne trouve ni nouvelle synchronisation ni changement du nombre de lignes
- **THEN** la partie reste dépliée

### Requirement: Rafraîchir
Le bouton « Rafraîchir » SHALL redemander toutes les données, quel que soit leur âge. Il obtient la copie de la dernière synchronisation, sans déclencher de nouvelle lecture du site de la ligue.

#### Scenario: Forcer la mise à jour
- **WHEN** un visiteur touche « Rafraîchir » une minute après son arrivée sur la page
- **THEN** la page redemande les données au lieu de se contenter de celles gardées

### Requirement: Échec avec des données gardées
Quand les données ne peuvent pas être obtenues, ou arrivent inexploitables, alors que la page dispose de données gardées, la page SHALL afficher ces données avec un bandeau « Données non rafraîchies » qui donne la cause de l'échec et la date à laquelle les données affichées ont été obtenues, en prévenant qu'elles peuvent être obsolètes.

#### Scenario: Source muette après une première visite
- **WHEN** un visiteur rouvre la page Parties alors que la source des données ne répond pas, après l'avoir consultée la veille
- **THEN** il voit le programme de la veille et le bandeau « Données non rafraîchies » daté

### Requirement: Échec sans données gardées
Quand les données ne peuvent pas être obtenues et que la page ne dispose d'aucune donnée gardée, la page MUST NOT afficher de contenu partiel. Elle affiche un bandeau d'erreur qui dit pourquoi rien n'est affiché, et l'en-tête indique « échec du chargement ». Afficher un calendrier, un classement ou des créneaux incomplets induirait en erreur : une grille vide serait lue comme « tout est libre ».

#### Scenario: Premier chargement impossible
- **WHEN** la page Classement est ouverte pour la première fois et que la source des données ne répond pas
- **THEN** la page n'affiche aucun classement, seulement un bandeau d'erreur

### Requirement: Compositions et contacts facultatifs
Les compositions d'équipe et les contacts des responsables SHALL être des données facultatives : si elles ne peuvent pas être obtenues, la page s'affiche sans elles, sans bandeau d'erreur.

#### Scenario: Compositions indisponibles
- **WHEN** les rencontres sont obtenues mais pas les compositions
- **THEN** la page Parties affiche le calendrier, et le détail des parties indique « composition non disponible »

### Requirement: Noms de joueurs seuls
Les noms de joueurs SHALL n'apparaître qu'aux endroits suivants, sous la forme « Prénom Nom » :
- sur l'accueil, au détail d'une partie du bloc de la semaine et au toucher d'une équipe suivie ;
- sur la page d'une équipe (page Équipes), sous chaque équipe ;
- sur la liste de toutes les équipes (page Équipes) et sur le Classement, au toucher de la ligne d'une équipe ;
- sur Parties et Créneaux, au détail d'une partie ;
- dans les communications du mode organisateur de la page Équipes (spec `communications-equipes`), dont le message des phases finales (spec `liste-equipes`), pour les équipes qu'elles nomment.

En dehors de ces communications, ils MUST NOT entrer dans un texte ou une image à partager. Une page MUST NOT afficher de numéro de licence, d'adresse, de date de naissance ni aucune autre coordonnée d'un joueur. Le nom du responsable d'une équipe, qui n'est pas un joueur à ce titre, peut apparaître : en clair sur Report, en info-bulle sur Report, dans les communications « Prochaine partie » et « Perso » de la page Équipes, et dans le même message de vérification, envoyé de Parties en mode organisateur ; ces messages peuvent aussi donner le nom et le numéro du responsable adverse. Le message des phases finales ne contient ni nom ni numéro de responsable.

#### Scenario: Détail d'une partie
- **WHEN** un visiteur déplie une partie dont les équipes ont déclaré leurs joueurs
- **THEN** il voit les noms et prénoms des joueurs, et aucun autre renseignement sur eux

#### Scenario: Pages sans joueurs
- **WHEN** un visiteur consulte le Report ou le Compteur, ou partage les parties de l'accueil
- **THEN** aucun nom de joueur issu des données de la ligue n'y apparaît

#### Scenario: Message des phases finales
- **WHEN** le visiteur partage le message des phases finales d'une demie dont les équipes ont déclaré leurs joueurs
- **THEN** le message nomme ces joueurs, et ne contient ni licence, ni nom ou numéro de responsable

#### Scenario: Liste repliée
- **WHEN** un visiteur ouvre la liste de toutes les équipes sans toucher aucune ligne ni le bouton « Message aux équipes »
- **THEN** aucun nom de joueur n'est visible

#### Scenario: Communication « Prochaine partie »
- **WHEN** l'organisateur envoie « Prochaine partie » à une équipe dont l'adversaire a déclaré ses joueurs et son responsable
- **THEN** le message nomme le responsable adverse avec son numéro, et ne contient ni joueur ni licence

### Requirement: Numéro des responsables jamais écrit
Les pages qui permettent de joindre le responsable d'une équipe SHALL le faire par des boutons ou icônes (Appeler, SMS, WhatsApp) qui ouvrent l'application correspondante. Le numéro du responsable MUST NOT être écrit dans le texte d'aucune page : l'aperçu d'une communication de la page Équipes le masque sauf ses deux derniers chiffres, et seul le message envoyé ou partagé le porte en entier. Sans numéro exploitable, la page ne propose pas ces boutons.

#### Scenario: Contacts sur une page
- **WHEN** un visiteur consulte une page qui propose de joindre un responsable
- **THEN** aucun numéro de téléphone n'est lisible dans la page

#### Scenario: Aperçu d'une communication
- **WHEN** l'organisateur affiche l'aperçu de « Prochaine partie » pour une équipe dont l'adversaire a un responsable joignable
- **THEN** le numéro de ce responsable n'est lisible dans la page que masqué, sauf ses deux derniers chiffres

### Requirement: Phases finales à désigner tant que les poules ne sont pas finies
Tant qu'une série a encore au moins une partie de poule sans score, le site SHALL traiter les équipes de ses phases finales (1/32e à finale) comme « Equipe à désigner », même si la ligue les a déjà renseignées : sur toutes les pages, ces parties MUST NOT afficher de nom d'équipe, de joueurs, de contact ni de lien, et elles MUST NOT figurer parmi les parties des équipes renseignées. Les dates, heures et lieux restent affichés.

#### Scenario: Quart renseigné avant la fin des poules
- **WHEN** la ligue a inscrit deux équipes sur un 1/4 de la série 1 et qu'une partie de poule de la série 1 n'a pas encore de score
- **THEN** ce 1/4 s'affiche entre « Equipe à désigner » et « Equipe à désigner », sans joueurs, et n'apparaît pas dans la page Équipes de ces deux équipes

#### Scenario: Poules terminées
- **WHEN** toutes les parties de poule de la série ont un score
- **THEN** les équipes renseignées sur ses phases finales s'affichent normalement

### Requirement: Préférences gardées sur l'appareil
Ce que le site retient d'une visite à l'autre (équipes suivies, filtres, état des blocs repliables, partie du compteur, texte de la communication « Perso », données de la ligue) SHALL rester dans le navigateur du visiteur. Il n'y a pas de compte, rien de tout cela n'est envoyé, et ces préférences ne suivent pas le visiteur d'un appareil à l'autre.

#### Scenario: Autre appareil
- **WHEN** un visiteur qui suit deux équipes sur son téléphone ouvre le site sur un ordinateur
- **THEN** l'ordinateur ne connaît pas ses équipes suivies

### Requirement: Composition rattachée à sa spécialité
La composition et le contact du responsable d'une équipe SHALL être retrouvés dans les engagements par sa spécialité, son club, sa série et son numéro d'équipe. Deux équipes d'un même club, de même série et de même numéro, mais de spécialités différentes, MUST garder chacune sa composition et son contact, sur toutes les pages qui les montrent.

#### Scenario: Même club en pala et en Xare
- **WHEN** l'équipe 1 d'un club est engagée en Série 1 de pala et en Série 1 de Xare, avec des joueurs différents
- **THEN** chaque équipe montre ses propres joueurs, et ses boutons de contact joignent son propre responsable

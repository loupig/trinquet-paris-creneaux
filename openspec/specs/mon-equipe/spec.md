# mon-equipe Specification

## Purpose

Donner à chaque équipe engagée une page qui réunit tout ce qui la concerne : ses parties, son classement de poule, son bilan, sa forme et sa composition. La page est accessible par l'onglet « Équipes », se partage par un lien, et c'est là que le visiteur choisit les équipes qu'il suit (spec `mes-equipes`).

## Requirements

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

### Requirement: Équipe sans partie publiée
La page d'une équipe engagée sans aucune partie publiée SHALL montrer son en-tête (nom, série, spécialité quand les données en comptent plus d'une), le bouton « Suivre », sa composition (« Composition de l'équipe ») et le contact de son responsable (« Contact du responsable de l'équipe »), puis « Calendrier pas encore publié par la ligue. » à la place de la prochaine partie, du bilan, du rang, de l'objectif de qualification, du reste à jouer et de la liste des parties. Elle MUST NOT proposer « Prévenir l'équipe », faute de partie à annoncer.

#### Scenario: Équipe de Série 3 avant le calendrier
- **WHEN** un visiteur ouvre la page d'une équipe engagée en Série 3, sans partie publiée
- **THEN** il voit son nom, « Série 3 », « Suivre », ses joueurs et « Calendrier pas encore publié par la ligue. », sans bilan, sans rang et sans « Prévenir l'équipe »

#### Scenario: Calendrier publié
- **WHEN** la ligue publie les parties de cette équipe
- **THEN** la page montre sa prochaine partie et ses parties, comme pour toute équipe

### Requirement: Prochaine partie
La page SHALL mettre en avant la prochaine partie à venir de l'équipe, toutes phases confondues : jour, heure, adversaire et lieu. Quand cette partie n'a pas de score et se joue au Trinquet Paris, elle MUST porter le bouton « Chercher une date de report », qui mène à la page de report de cette partie. Elle porte aussi le bouton « Compter cette partie », qui ouvre le compteur de points avec les deux équipes déjà nommées, l'équipe qui reçoit en premier, en 40 points, et la série avec la poule ou la phase. Une équipe sans partie à venir est indiquée « plus de partie programmée ».

#### Scenario: Prochaine partie au Trinquet Paris
- **WHEN** la prochaine partie de l'équipe se joue dimanche à 16h au Trinquet Paris
- **THEN** la page la met en avant avec son jour, son heure, son adversaire et son lieu, et le bouton de report ouvre la page de report de cette partie

#### Scenario: Prochaine partie ailleurs
- **WHEN** la prochaine partie de l'équipe se joue dans un autre trinquet
- **THEN** elle est mise en avant sans bouton de report

#### Scenario: Plus de partie
- **WHEN** l'équipe n'a plus aucune partie à venir
- **THEN** la page indique « plus de partie programmée » à la place de la prochaine partie

#### Scenario: Compter la prochaine partie
- **WHEN** le visiteur touche « Compter cette partie » sur la prochaine partie de Charlie 1, qui reçoit Foxtrot 1 en poule 1 de la série 1
- **THEN** le compteur s'ouvre sur Charlie 1 contre Foxtrot 1, en 40, avec « Série 1 · Poule 1 »

### Requirement: Ajouter la prochaine partie à l'agenda
La carte « Prochaine partie » SHALL porter un bouton « Ajouter à mon agenda ». Ce bouton fait télécharger un fichier agenda (format iCalendar, `.ics`), construit dans le navigateur à partir des données déjà chargées, sans appel réseau. Le fichier contient un seul événement :
- son titre nomme les deux équipes, celle qui reçoit en premier, et la série ;
- il commence au jour et à l'heure de la partie, en heure de Paris, au jour du report quand la partie a été reportée, et dure 1 h 30 ;
- son lieu est celui de la partie ;
- sa description donne la série et la poule ou la phase, et un lien vers la page Équipes de l'équipe affichée ;
- il porte un rappel 24 heures avant ;
- son identifiant est tiré de celui de la partie, pour qu'un nouvel ajout de la même partie remplace l'événement dans les agendas qui le permettent.

Le fichier MUST NOT contenir de nom de joueur, ni le nom ou le numéro d'un responsable. Sans prochaine partie (« plus de partie programmée »), le bouton n'apparaît pas.

#### Scenario: Ajouter la prochaine partie
- **WHEN** le visiteur touche « Ajouter à mon agenda » sur la prochaine partie de Charlie 1, qui reçoit Foxtrot 1 en poule 1 de la série 1, jeudi à 19h30 au Trinquet Paris
- **THEN** l'appareil reçoit un fichier `.ics` dont l'événement s'intitule « Charlie 1 – Foxtrot 1 · Série 1 », commence jeudi à 19h30 heure de Paris, finit à 21h, a pour lieu le Trinquet Paris et porte un rappel 24 heures avant

#### Scenario: Partie reportée
- **WHEN** la prochaine partie a été reportée du mardi au jeudi suivant, à la même heure
- **THEN** l'événement commence le jeudi

#### Scenario: Aucune donnée personnelle
- **WHEN** le visiteur ajoute à son agenda une partie dont les deux équipes ont une composition et un responsable déclarés
- **THEN** le fichier ne contient ni nom de joueur, ni nom ou numéro de responsable

#### Scenario: Pas d'appel réseau
- **WHEN** le visiteur touche « Ajouter à mon agenda »
- **THEN** aucun appel réseau n'est émis

#### Scenario: Plus de partie programmée
- **WHEN** l'équipe n'a plus aucune partie à venir
- **THEN** le bouton « Ajouter à mon agenda » n'apparaît pas

### Requirement: Parties de l'équipe
La page SHALL lister toutes les parties de l'équipe, toutes phases confondues, dans l'ordre chronologique : date et heure, adversaire, phase ou poule, lieu, et score du point de vue de l'équipe, en vert si elle l'emporte et en rouge sinon. Une partie sans score est marquée « à venir », ou « à reprogrammer », en rouge, quand sa date est passée sans résultat publié. Les parties sans score au Trinquet Paris portent le bouton de report, comme dans la page Parties.

#### Scenario: Partie gagnée
- **WHEN** l'équipe a gagné une partie 40 à 32 en tant que visiteur
- **THEN** la ligne affiche « 40 - 32 » en vert

#### Scenario: Date passée sans score
- **WHEN** une partie de l'équipe était prévue hier et n'a pas de score
- **THEN** la ligne affiche « à reprogrammer » en rouge au lieu de « à venir »

#### Scenario: Partie sans date lisible
- **WHEN** une partie de l'équipe n'a pas de date lisible
- **THEN** elle figure en fin de liste, avec « date à venir »

### Requirement: Aller à l'équipe adverse
Dans la carte « Prochaine partie » et dans la liste des parties, le nom de l'adversaire SHALL être un lien vers la page Équipes de cet adversaire. Le lien ouvre une nouvelle page, pour que le bouton Retour ramène à l'équipe d'où l'on vient. Un adversaire pas encore désigné (club fictif de la ligue, « Equipe à désigner ») n'a pas de lien.

#### Scenario: Consulter un adversaire
- **WHEN** le visiteur, sur la page de son équipe, touche le nom d'un adversaire dans la liste des parties
- **THEN** la page Équipes s'affiche pour cet adversaire, et Retour ramène à son équipe

#### Scenario: Adversaire à désigner
- **WHEN** une partie de phase finale oppose l'équipe à « Equipe à désigner »
- **THEN** ce nom n'est pas un lien

### Requirement: Bilan et forme
La page SHALL donner le bilan de l'équipe sur toutes ses parties jouées, toutes phases confondues : nombre de parties jouées, gagnées, perdues, à venir, et points marqués et encaissés. Elle SHALL aussi montrer sa forme : le résultat (V pour victoire, D pour défaite) de ses cinq dernières parties jouées, de la plus ancienne à la plus récente. Une équipe qui n'a encore rien joué est indiquée « aucune partie jouée », sans forme.

#### Scenario: Équipe en cours de saison
- **WHEN** l'équipe a joué sept parties, gagné les deux dernières et perdu les trois précédentes
- **THEN** la forme affiche D, D, D, V, V

#### Scenario: Moins de cinq parties jouées
- **WHEN** l'équipe a joué deux parties
- **THEN** la forme n'affiche que ces deux résultats

#### Scenario: Aucune partie jouée
- **WHEN** l'équipe n'a encore joué aucune partie
- **THEN** le bilan indique « aucune partie jouée » et la forme n'apparaît pas

### Requirement: Objectif de qualification
Quand l'équipe joue en phase de poules, la carte Bilan SHALL indiquer ce qu'il lui faut pour finir parmi les 4 premiers de sa poule, qualifiés pour les quarts. Le calcul MUST tenir compte de toutes les issues possibles (victoire ou défaite) des parties de poule restantes, celles de l'équipe comme celles des autres, avec le barème et le critère de la page Classement (points par partie jouée). Le goal average ne se prévoit pas : une égalité de moyenne avec une concurrente compte contre l'équipe pour dire qu'une qualification est assurée, et pour elle pour dire qu'elle est possible. La page indique selon le cas :
- « qualifiée quoi qu'il arrive », quand aucune issue ne la sort des 4 premiers ;
- « éliminée », quand même en gagnant toutes ses parties restantes aucune issue ne la met dans les 4 premiers ;
- sinon, le nombre de victoires sur ses parties restantes qui assure la qualification, s'il existe, et le nombre minimum de victoires qui la laisse possible.

Quand la poule est terminée, la page indique « qualifiée » ou « éliminée » d'après le classement final. Au-delà de 20 parties de poule restantes, la page indique seulement le nombre de parties restantes, le calcul étant trop long. Une équipe sans partie de poule n'a pas cette ligne.

#### Scenario: Seuils de victoires
- **WHEN** l'équipe a 3 parties de poule à jouer, et que 2 victoires la mettent dans les 4 premiers quels que soient les autres résultats, alors qu'une seule victoire ne la qualifie que pour certains résultats des autres
- **THEN** la page indique que 2 victoires sur 3 assurent la qualification et qu'avec 1 victoire elle reste possible

#### Scenario: Qualifiée quoi qu'il arrive
- **WHEN** même en perdant toutes ses parties restantes, l'équipe reste dans les 4 premiers quelle que soit l'issue des autres parties
- **THEN** la page indique « qualifiée quoi qu'il arrive »

#### Scenario: Éliminée
- **WHEN** même en gagnant toutes ses parties restantes, au moins 4 équipes finissent devant elle dans toutes les issues
- **THEN** la page indique « éliminée »

#### Scenario: Qualification jamais assurée
- **WHEN** même en gagnant toutes ses parties restantes, l'équipe peut encore finir 5e selon les autres résultats
- **THEN** la page n'annonce aucun nombre de victoires qui assure la qualification, et donne le minimum de victoires qui la laisse possible

#### Scenario: Égalité de moyenne
- **WHEN** dans une issue, l'équipe termine à égalité de moyenne avec la 4e
- **THEN** cette issue ne compte pas pour une qualification assurée, mais compte pour une qualification possible, signalée « au goal average »

#### Scenario: Poule terminée
- **WHEN** toutes les parties de la poule ont un score et que l'équipe est 3e
- **THEN** la page indique « qualifiée »

#### Scenario: Trop de parties restantes
- **WHEN** il reste 21 parties à jouer dans la poule
- **THEN** la page indique le nombre de parties restantes, sans seuil de victoires

### Requirement: Rang dans la poule
Quand l'équipe a joué ou doit jouer en phase de poules, la page SHALL donner son rang en clair dans la carte du haut (par exemple « 3e sur 6, poule 2 », ou « pas encore classée »), calculé comme sur la page Classement : même barème, même ordre, mêmes équipes non classées. La page MUST NOT afficher la table complète de la poule, que donne la page Classement. Une équipe sans partie de poule n'a pas de rang.

#### Scenario: Même rang que la page Classement
- **WHEN** le visiteur compare le rang affiché avec la position de l'équipe dans sa poule sur la page Classement, vue par poule
- **THEN** les deux rangs et la taille de la poule sont identiques

#### Scenario: Équipe pas encore classée
- **WHEN** l'équipe n'a encore joué aucune partie de poule
- **THEN** la carte du haut indique « pas encore classée »

#### Scenario: Pas de table de poule
- **WHEN** le visiteur parcourt la page d'une équipe en phase de poules
- **THEN** aucune table listant les équipes de la poule n'apparaît

### Requirement: Composition de l'équipe
La page SHALL afficher la composition déclarée à la ligue, avec les noms des joueurs seuls. Elle MUST ne jamais afficher de numéro de licence ni de coordonnées. Une équipe sans composition déclarée l'indique explicitement. Si la composition ne peut pas être chargée, le reste de la page s'affiche normalement.

#### Scenario: Composition déclarée
- **WHEN** l'équipe a une composition déclarée
- **THEN** la page en liste les noms de joueurs, sans licence ni contact

#### Scenario: Composition non déclarée
- **WHEN** l'équipe n'a pas de composition déclarée
- **THEN** la page indique « Composition non déclarée à la ligue »

#### Scenario: Composition indisponible
- **WHEN** le chargement des compositions échoue
- **THEN** les parties, le bilan et le classement s'affichent, sans la composition

### Requirement: Reste à jouer dans la poule
Quand la poule de l'équipe compte encore des parties sans score qui ne l'impliquent pas, la page SHALL les lister dans l'ordre chronologique : date et heure, et les deux équipes. Sinon, la section n'apparaît pas.

#### Scenario: Parties restantes dans la poule
- **WHEN** il reste trois parties de poule à jouer entre d'autres équipes de la poule
- **THEN** la page liste ces trois parties, et pas celles de l'équipe, déjà listées dans ses parties

#### Scenario: Poule terminée
- **WHEN** toutes les autres parties de la poule ont un score
- **THEN** la section n'apparaît pas

### Requirement: Fiche de l'adversaire
Pour chaque partie sans score de l'équipe, toutes phases confondues, la page SHALL présenter une fiche de l'adversaire : son rang dans sa poule (calculé comme sur la page Classement, ou « pas encore classée »), sa forme (résultats de ses cinq dernières parties jouées, de la plus ancienne à la plus récente) et sa composition déclarée, avec les noms seuls. La fiche apparaît sous la partie dans la liste des parties, et dans la carte « Prochaine partie ». Un adversaire pas encore désigné (club fictif de la ligue, « Equipe à désigner ») n'a pas de fiche. Si les compositions ne peuvent pas être chargées, la fiche s'affiche sans elles.

#### Scenario: Prochain adversaire
- **WHEN** l'équipe joue dimanche contre une équipe 2e de sa poule, qui a gagné ses deux dernières parties
- **THEN** la carte « Prochaine partie » et la ligne de cette partie montrent « 2e sur 7, poule 2 », sa forme et ses joueurs

#### Scenario: Adversaire à désigner
- **WHEN** l'équipe a une partie de phase finale contre « Equipe à désigner »
- **THEN** cette partie n'a pas de fiche d'adversaire

#### Scenario: Partie jouée
- **WHEN** une partie de l'équipe a un score
- **THEN** elle n'a pas de fiche d'adversaire

### Requirement: Contact du responsable de l'équipe
Sous la composition de l'équipe affichée, la page SHALL proposer trois boutons pour joindre le responsable de l'équipe déclaré à la ligue : Appeler, SMS et WhatsApp, comme ceux de la fiche de l'adversaire. C'est là que mènent les noms d'équipe de Parties et « Voir l'équipe → » du Classement. WhatsApp MUST s'ouvrir sur une conversation vide, sans message prérempli. La page MUST NOT afficher le numéro ni le nom du responsable. Sans numéro exploitable, aucun bouton n'apparaît, sans message d'erreur.

#### Scenario: Responsable joignable
- **WHEN** un visiteur arrive sur la page d'Alpha 1 depuis Parties, et que son responsable a un numéro déclaré à la ligue
- **THEN** la carte de l'équipe porte les boutons Appeler, SMS et WhatsApp vers ce numéro, sans numéro ni nom écrit

#### Scenario: Pas de numéro
- **WHEN** l'équipe affichée n'a pas de numéro de responsable exploitable
- **THEN** sa carte s'affiche sans boutons de contact

### Requirement: Contact du responsable adverse
Sur la fiche de l'adversaire, la page SHALL proposer trois boutons pour joindre le responsable de l'équipe adverse déclaré à la ligue : Appeler, SMS et WhatsApp. WhatsApp MUST s'ouvrir sur une conversation vide, sans message prérempli. La page MUST NOT afficher le numéro ni le nom du responsable. Sans numéro exploitable, aucun bouton n'apparaît, sans message d'erreur.

#### Scenario: Responsable joignable
- **WHEN** le responsable de l'équipe adverse a un numéro déclaré à la ligue
- **THEN** la fiche porte les boutons Appeler, SMS et WhatsApp vers ce numéro, et le bouton WhatsApp ouvre une conversation sans texte

#### Scenario: Pas de numéro
- **WHEN** l'équipe adverse n'a pas de numéro de responsable exploitable
- **THEN** la fiche s'affiche sans boutons de contact

#### Scenario: Numéro non affiché
- **WHEN** le visiteur lit la fiche d'un adversaire joignable
- **THEN** ni le numéro ni le nom du responsable n'apparaissent en clair dans la page

### Requirement: Prévenir l'équipe de ses parties à jouer
Sous la liste de ses parties, la page SHALL proposer un bloc « Prévenir l'équipe » quand l'équipe affichée a au moins une partie sans score contre un adversaire connu. Le bloc annonce le nombre de parties à jouer, dont celles à reprogrammer, et prépare un message qui donne, en tête, les parties dont la date est passée sans résultat publié, chacune avec la mention qu'une date est à trouver au plus vite ; puis les parties à venir, avec date, heure, adversaire et lieu, ou « date à fixer ». Sous chaque partie, quand la ligue a un numéro exploitable pour le responsable de l'équipe adverse, le message donne son nom et son numéro, lisible au téléphone, pour fixer la date avec lui. Le message se termine par un rappel des dates des 1/4, 1/2 et finale qui ne sont pas encore passées, une date par phase, fixée chaque saison d'après la ligue (les quarts diffèrent selon la série). Le message MUST NOT contenir de lien. Quand la ligue a un numéro exploitable pour le responsable de l'équipe, un bouton WhatsApp lui ouvre une conversation avec ce message prérempli, sans afficher son nom ni son numéro. Un second bouton confie le message à la feuille de partage de l'appareil, ou le copie quand il n'y en a pas. Rien n'est envoyé par le site lui-même.

#### Scenario: Partie à la date passée
- **WHEN** une partie de l'équipe était prévue avant aujourd'hui et n'a pas de score
- **THEN** le message la place sous « À reprogrammer au plus vite », avec sa date d'origine et la mention qu'une date est à trouver au plus vite

#### Scenario: Responsable adverse dans le message
- **WHEN** le responsable d'une équipe adverse a un numéro déclaré à la ligue
- **THEN** le message donne, sous la partie contre cette équipe, le nom et le numéro de ce responsable, et aucun lien

#### Scenario: Dates des phases finales
- **WHEN** des quarts, demies ou finale de la saison sont encore à venir
- **THEN** le message se termine par « Rappel des phases finales » avec la date de chacune, celle des quarts étant propre à la série de l'équipe

#### Scenario: Responsable joignable
- **WHEN** le responsable de l'équipe affichée a un numéro déclaré à la ligue
- **THEN** le bouton « Au responsable » ouvre WhatsApp vers ce numéro avec le message prérempli

#### Scenario: Toutes les parties jouées
- **WHEN** toutes les parties de l'équipe ont un score
- **THEN** le bloc « Prévenir l'équipe » n'apparaît pas

### Requirement: Retour à la liste des équipes
La page d'une équipe SHALL porter en tête un lien « ← Toutes les équipes », qui montre la liste sans recharger les données et retire l'équipe de l'adresse.

#### Scenario: Revenir à la liste
- **WHEN** le visiteur, sur la page de Charlie 1, touche « ← Toutes les équipes »
- **THEN** la liste de toutes les équipes s'affiche, l'adresse ne désigne plus d'équipe, et aucun appel réseau n'est émis

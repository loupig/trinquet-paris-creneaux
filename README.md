# Trinquet Paris & championnats — LIDFPB

Site statique qui suit les championnats d'Île-de-France de Trinquet Pala
Gomme Pleine : calendrier, classement des poules, page de chaque équipe,
créneaux libres au Trinquet Paris (75016), aide au report d'une partie et
compteur de points.

**Site en ligne :** https://loupig.github.io/trinquet-paris-creneaux/

## Pages

Sept pages statiques indépendantes, plus une page de présentation et une
redirection, sans build ni
dépendance, chacune avec son CSS et son JS inline. La navigation est celle
d'une application mobile plutôt que celle d'un site : une barre d'onglets en
bas, des boutons flottants en haut, là où se posent les pouces (spec
[`navigation`](openspec/specs/navigation/spec.md)). Sur un écran d'ordinateur (dès
1000 px), les blocs se rangent côte à côte (spec
[`apparence`](openspec/specs/apparence/spec.md)).

Le comportement de chaque page est décrit par sa spec, dans
[`openspec/specs/`](openspec/specs/). Le README ne le répète pas.

- [`index.html`](index.html) — l'accueil : mes équipes suivies, la semaine
  en deux onglets (résultats depuis vendredi, parties d'ici dimanche) et
  l'avancement de la saison. Specs
  [`accueil`](openspec/specs/accueil/spec.md),
  [`mes-equipes`](openspec/specs/mes-equipes/spec.md),
  [`derniers-resultats`](openspec/specs/derniers-resultats/spec.md) et
  [`affiche-week-end`](openspec/specs/affiche-week-end/spec.md).
- [`equipe.html`](equipe.html) — « Équipes » : la liste de toutes les
  équipes, avec de quoi joindre chaque responsable ; puis, au toucher, tout
  ce qui concerne une équipe, partageable par un lien, et le choix des
  équipes suivies. Par le lien « Mode organisateur » de son pied de page (ou
  en `equipe.html?orga`), la page passe en **mode organisateur**, gardé dans
  le navigateur jusqu'à « Quitter le mode organisateur », et commun avec
  Parties : un bloc pour
  choisir la communication à envoyer (phases finales, prochaine partie, ou un
  texte perso à balises) et un avion en papier sur chaque ligne pour
  l'envoyer sur WhatsApp. Ce mode n'est pas une protection, aucun code n'est
  demandé : il évite seulement d'encombrer la page des joueurs.
  Specs
  [`liste-equipes`](openspec/specs/liste-equipes/spec.md),
  [`communications-equipes`](openspec/specs/communications-equipes/spec.md),
  [`mon-equipe`](openspec/specs/mon-equipe/spec.md) et
  [`mes-equipes`](openspec/specs/mes-equipes/spec.md).
- [`programme.html`](programme.html) — « Parties », le calendrier complet,
  avec compositions, WhatsApp et SMS vers les responsables (plus, en mode
  organisateur, l'avion en papier qui envoie le message de vérification de
  la partie) et, par le nom de chaque équipe, sa page. Spec
  [`programme`](openspec/specs/programme/spec.md).
- [`classement.html`](classement.html) — le classement des poules. Specs
  [`classement`](openspec/specs/classement/spec.md) et
  [`calcul-classement`](openspec/specs/calcul-classement/spec.md), la règle
  de classement commune à l'accueil, à la page Équipes et au Classement.
- [`creneaux.html`](creneaux.html) — les créneaux libres au Trinquet Paris.
  Spec [`creneaux`](openspec/specs/creneaux/spec.md).
- [`report.html`](report.html) — l'aide au choix d'une date de report, ouverte
  depuis une partie. Spec [`report`](openspec/specs/report/spec.md).
- [`compteur.html`](compteur.html) — le compteur de points, seule page qui
  n'appelle pas l'API. Spec [`compteur`](openspec/specs/compteur/spec.md).
- [`decouvrir.html`](decouvrir.html) — la page de présentation, à partager à
  un joueur qui ne connaît pas le site : une seule action, ouvrir l'accueil.
  Hors barre d'onglets, sans appel à l'API. Spec
  [`decouvrir`](openspec/specs/decouvrir/spec.md). Son image de partage
  est [`icons/og-decouvrir.png`](icons/og-decouvrir.png), une capture du
  haut de la page à refaire si l'accroche change.
- [`404.html`](404.html) — la page « introuvable » que GitHub Pages sert
  pour toute adresse inconnue, en chemins absolus pour marcher depuis
  n'importe quel dossier.
- [`equipes.html`](equipes.html) — simple redirection vers `equipe.html`,
  gardée pour les anciens favoris.

Toutes les pages partagent la police Manrope, servie depuis
[`fonts/`](fonts/) (licence OFL), et des icônes
[Phosphor](https://phosphoricons.com) dont les tracés sont recopiés dans
chaque page (licence MIT, [`icons/phosphor-LICENSE.txt`](icons/phosphor-LICENSE.txt)).
Aucune requête ne part vers un tiers pour l'une ou l'autre.

Chargement des données, cache partagé, bandeaux d'échec et données
personnelles affichées : spec [`donnees-api`](openspec/specs/donnees-api/spec.md).

## Installation sur l'écran d'accueil

Le site s'installe comme une application (PWA) : une icône sur l'écran
d'accueil, et une ouverture en plein écran, sans barre de navigateur. Sur
Android, Chrome propose « Installer l'application » ; sur iPhone, il n'y a
pas de bouton, il faut passer par Partager → Sur l'écran d'accueil.

- [`manifest.webmanifest`](manifest.webmanifest) donne le nom (« LIDFPB »
  sous l'icône), la page de départ (`./index.html`) et la portée (`./`) en
  chemins relatifs, le site étant servi sous `/trinquet-paris-creneaux/`.
- [`icons/`](icons/) : une ikurriña carrée, déclinée du favicon, en 192 et
  512 px (la 512 sert aussi de version « maskable », le motif supportant
  d'être recadré en rond par Android) et en 180 px pour l'iPhone
  (`apple-touch-icon`), qui ignore les icônes du manifeste.
- Chaque page porte le lien vers le manifeste, la couleur de thème, l'icône
  iPhone et `viewport-fit=cover` : sans ce dernier, `env(safe-area-inset-*)`
  vaut 0 et la barre d'onglets passerait sous la barre de geste de l'iPhone
  en mode installé. `equipes.html`, simple redirection, n'en a pas besoin.

En mode installé, il n'y a plus de bouton Retour du navigateur : la barre
d'onglets en tient lieu.

## Mettre à jour le site

```
git add <fichiers modifiés>
git commit -m "description du changement"
git push
```

GitHub Pages redéploie automatiquement (~30s à 2min) à chaque push sur
`main`. Penser à mettre à jour le numéro de version dans le pied de page
(`Version AAAA.MM.JJ`, suffixée `.2`, `.3`… pour une deuxième mise en ligne
le même jour) de chaque page modifiée : pas de build ici pour le faire
automatiquement. Quand un script partagé (`.js` à la racine) change, changer aussi
son `?v=` dans chaque page qui le charge : GitHub Pages laisse les
navigateurs garder les fichiers une dizaine de minutes, et une page à jour
tournerait sinon avec l'ancien script.

Une couleur nouvelle passe par une variable du `:root` de la page, avec sa
valeur sombre dans le bloc `@media (prefers-color-scheme: dark)` qui le
suit, recopiée dans le bloc `:root[data-theme="dark"]` d'après (thème
sombre choisi sur le site). Une variable sombre garde la même valeur dans chaque page qui la
porte : le test « même palette sombre » le vérifie pour les sept pages de
l'application.

## Tests

Pas de build ici : sans contrôle, une erreur dans une page partirait en
production dès la fusion. Une GitHub Action ([`tests.yml`](.github/workflows/tests.yml))
lance donc sur chaque PR, et à chaque push sur `main` :

- **la syntaxe** du JavaScript de chaque page, compilé sans être exécuté
  ([`tests/syntaxe.mjs`](tests/syntaxe.mjs)) ;
- **aucun commentaire** dans le JavaScript, le CSS et le HTML, sauf s'il
  contient une URL : le code se corrige, il ne s'explique pas (règle ESLint
  [`lint/aucun-commentaire.mjs`](lint/aucun-commentaire.mjs)). Ce que le
  code ne peut pas dire va dans les specs ou dans
  [« Pièges connus »](#pièges-connus) ;
- **les pages** dans Chromium, sur un écran de téléphone, avec des données
  fictives servies à la place de l'API ([`tests/donnees.mjs`](tests/donnees.mjs),
  clubs et joueurs inventés) : chaque page s'ouvre sans erreur JavaScript ni
  bandeau d'échec et affiche son contenu, et le Classement est testé de bout
  en bout (ordre des cartes, quarts croisés, simulation)
  ([`tests/pages.spec.mjs`](tests/pages.spec.mjs)).

En local (Node 24 et Python 3) :

```
npm install
npx playwright install chromium
npm test
```

Les tests ne joignent jamais la vraie API. Ils ne couvrent ni l'exactitude
des données de la ligue ni le rendu fin de chaque page : une nouvelle
fonctionnalité ajoute son scénario dans `tests/pages.spec.mjs`.

## Revue de code

Claude écrit l'essentiel du code : la lecture ligne à ligne passe aux
machines, l'attention humaine va à ce qu'elles ne peuvent pas juger.

1. **Avant la PR**, Claude lance les contrôles de [`CLAUDE.md`](CLAUDE.md)
   et en montre la sortie.
2. **Sur chaque PR**, les tests ci-dessus, et une revue Claude
   ([`revue-claude.yml`](.github/workflows/revue-claude.yml)) qui suit
   [`REVIEW.md`](REVIEW.md) : constats bloquants sur leurs lignes, résumé
   qui dit ce qu'un humain doit encore regarder. Une PR qui modifie
   `revue-claude.yml` n'est pas relue : l'action exige un workflow
   identique à celui de `main`, pour qu'une PR ne puisse pas réécrire la
   consigne de sa propre revue.
3. **La décision reste humaine** : la personne qui a demandé le changement
   coche la rubrique « Décision humaine » du
   [modèle de PR](.github/pull_request_template.md), fusionne, et en répond
   une fois en ligne.
4. **Après la fusion**, un revert suffit à revenir en arrière. Un bug passé
   en production fait se demander quelle étape aurait dû l'attraper, et
   ajoute la règle qui manquait dans `CLAUDE.md` ou `REVIEW.md`.

Réglages GitHub, hors du dépôt :

- **Secret** `CLAUDE_CODE_OAUTH_TOKEN` (jeton d'un abonnement Claude, donné
  par `claude setup-token`) ou `ANTHROPIC_API_KEY`, dans Settings → Secrets
  and variables → Actions. Sans lui, la revue Claude est sautée. Seul un
  compte administrateur du dépôt voit l'onglet Settings : depuis un autre
  compte GitHub, la page des secrets répond 404. Un seul des deux secrets,
  pour savoir ce qui est facturé.
- **Règle sur `main`** (Settings → Rules → Rulesets) : passage par une PR,
  check `tests` obligatoire, conversations résolues avant fusion, pas de
  force push. Pas d'approbation obligatoire : les PR sont ouvertes au nom
  du mainteneur, qui ne peut pas approuver la sienne ; sa fusion vaut
  approbation.

## Configuration

Chaque page porte ses propres réglages en tête de son `<script>`. Les
principaux :

| Constante | Pages | Rôle |
|---|---|---|
| `API_BASE` | toutes sauf le compteur | URL de l'API Apps Script |
| `CACHE_TTL_MS` | toutes sauf le compteur | Au-delà de cette ancienneté, une entrée de cache est revalidée |
| `API_CACHE_PREFIX` | toutes sauf le compteur | Préfixe des clés `localStorage` du cache d'appels API |
| `SERIE_LABELS` | toutes sauf le compteur | Correspondance Catégorie → Série affichée |
| `SPEC_LABELS` | accueil, Équipes, Parties, Classement | Libellés des spécialités (« Trinquet / P.G Pleine Masculin »), pour les filtres et les en-têtes : à garder identiques dans les quatre pages |
| `PHASE_LABELS` | accueil, Équipes, Parties, Créneaux, Report | Libellés des phases (Poules, Barrage, 1/32e… Finale), mapping communiqué par la ligue |
| `FIN_DE_POULE` | Classement | Sort des non-qualifiés par série, pour les zones du Classement : le dernier descend (Série 1 → 2, Série 2 → 3), l'avant-dernier de Série 2 joue un barrage. À tenir à jour si la ligue change la règle |
| `PTS_VICTOIRE`, `PHASE_POULES`, `QUALIFIES_PAR_POULE` | accueil, Équipes, Classement | Barème, phase classée et nombre de qualifiés : à garder identiques dans les trois pages |
| `CLUBS_ABREGES` | accueil, Équipes, Classement, Parties | Noms courts des clubs (« MPBA 1 »), tels que les fixe la spec [`noms-clubs`](openspec/specs/noms-clubs/spec.md) : à changer dans la spec et dans les quatre pages à la fois, un test compare les cinq |
| `PHASE_QUARTS`, `PHASE_DEMIES`, `PHASE_FINALE` | Classement | Numéros de phase des 1/4, 1/2 et de la finale (« 10 », « 11 », « 12 »), comme dans `PHASE_LABELS`, pour le tableau final |
| `QUARTS`, `DEMIES` | Classement | Croisement des rangs des deux poules d'une série pour la prévision des quarts |
| `AVIS` | accueil, Équipes | Lien du questionnaire d'avis (`url`, une adresse `https://`) et dernier jour de la campagne (`jusquAu`, `AAAA-MM-JJ`). Lien vide ou date passée : la carte « Votre avis sur la saison » ne s'affiche pas, et le message des phases finales n'a pas le lien. Identique dans les deux pages, un test les compare |
| `GRID` | Créneaux, Report | Grille de créneaux du trinquet, par jour de semaine |
| `WEEKS_AHEAD` | Créneaux | Horizon d'affichage |
| `LIEU_VARIANTS` | Créneaux | Libellés `lieu_renc` interrogés côté API pour ce trinquet. L'API ne filtre que par égalité exacte : un nouveau libellé est à ajouter ici |
| `matchesTrinquetParis()` | Équipes, Parties, Créneaux, Report | Reconnaît le Trinquet Paris dans un libellé de lieu |
| `prenomDuResponsable()` | Parties, Équipes | Isole le prénom d'un responsable saisi librement, pour les « Bonjour » des messages : identique dans les deux pages, un test les compare |
| `MAX_DATES_MESSAGE` | Report | Nombre de dates dans le message de report |
| `PALETTE` | Compteur | Couleurs d'équipe autorisées |

Clés `localStorage` :

| Clé | Page | Contenu |
|---|---|---|
| `lidfpb_api_v1:<url>` | toutes sauf le compteur | Cache d'appels API |
| `lidfpb_mes_equipes_v1` | Équipes (lue aussi par l'accueil et le Classement) | Équipes suivies |
| `lidfpb_message_perso_v1` | Équipes, mode organisateur | Texte de la communication « Perso », avec ses balises |
| `lidfpb_orga_v1` | Équipes, Parties | Mode organisateur gardé (`1`), commun aux deux pages ; absente, ce sont les pages des joueurs |
| `lidfpb_programme_filters_v1`, `lidfpb_parties_filters_v1` | Parties | Filtres (la seconde, héritée de l'ancienne vue par équipe) |
| `lidfpb_classement_filters_v1` | Classement | Filtres |
| `lidfpb_equipes_filters_v1` | Équipes | Filtres de la liste (spécialité, série) |
| `lidfpb_trinquet_paris_filters_v1` | Créneaux | Filtres |
| `lidfpb_filters_open_v1` | Parties, Classement, Créneaux, Équipes | Pli du bloc Filtres, commun aux quatre pages : `1` ouvert à la main, `0` replié à la main ; absente, le bloc est replié |
| `lidfpb_compteur_v1` | Compteur | Partie en cours |
| `lidfpb_decouvert_v1` | Accueil, Découvrir | Présentation déjà vue : l'accueil n'y renvoie plus |
| `lidfpb_avis_vu_v1` | Accueil | Carte « Votre avis sur la saison » fermée ou suivie : elle ne revient plus |
| `lidfpb_theme_v1` | toutes (bouton sur les six pages qui ont Rafraîchir) | Thème choisi, `clair` ou `sombre` ; absente, le téléphone décide |

## Pièges connus

Le code ne porte pas de commentaire : ces contraintes n'y sont pas
expliquées, et une simplification de bonne foi les casserait.

**Téléphones et navigateurs**

- **Partage sur Safari** : la feuille de partage ne s'ouvre que dans le geste
  même. L'accueil prépare donc l'image avant le toucher, et le compteur
  l'encode avec `toDataURL`, synchrone, et non `toBlob`.
- **WhatsApp sur iPhone** ne garde souvent que l'image d'un partage : le
  compteur copie aussi le texte.
- **Liens WhatsApp avec message** (Équipes, Parties, Créneaux) :
  `api.whatsapp.com`, et non `wa.me`, dont la redirection remplace les émojis
  par « � » sur ordinateur. Report emploie encore `wa.me`.
- **Noms d'équipe du compteur** : iOS propose sa saisie automatique dès qu'un
  libellé contient « nom », d'où l'étiquette neutre et les attributs du champ.
- **Champs de saisie à 16 px au moins** : en dessous, iOS zoome au toucher.
- **Fichier d'agenda** (Équipes) : Safari le lit après le clic, son adresse
  est donc libérée plus tard. Une ligne iCalendar ne dépasse pas 75 octets.
- **« Aller au contenu »** donne le focus sans passer par `#contenu`, qui
  ajouterait une entrée d'historique et tromperait le retour à la liste. Le
  contenu n'est focusable que le temps du saut.
- **Script de thème** : dans l'en-tête, avant l'affichage, pour ne pas
  montrer l'autre thème un instant.
- **Première visite** : l'accueil pose sa marque puis la relit avant de
  renvoyer vers Découvrir ; sans stockage, pas de renvoi, donc pas de boucle.
- **Grille des Créneaux** : les panneaux de détail s'ajoutent après toutes
  les cases de leur ligne, sinon un détail ouvert décale les suivantes.
- **Simulateur du Classement** : construit une fois par rendu complet ; le
  reconstruire à chaque chiffre ferait perdre le champ en cours de saisie.

**Données de la ligue** (formats dans [`API.md`](API.md))

- **Clubs fictifs** : les codes en `999…` (« Equipe à désigner » est `9998`)
  ne sont pas de vrais clubs et n'entrent dans aucun classement.
- **Phases finales inscrites trop tôt** : la ligue y place parfois des équipes
  avant la fin des poules. Elles sont remplacées par « Equipe à désigner »
  tant qu'une partie de poule de la série est sans score.
- **`&nbsp;` dans les noms de colonnes** : construit avec `fromCharCode`,
  pour qu'un éditeur ne le transforme pas en espace insécable.
- **Aucune rencontre au Trinquet Paris** : c'est une panne ou un filtre faux,
  jamais « tout est libre ». La page Créneaux le traite en erreur.
- **`Responsable`** est une saisie libre : « NOM Prénom », « Prénom Nom » ou le
  nom seul. Dans le doute, la valeur brute plutôt qu'un mauvais prénom.
- **Lieux** : libellés libres, parfois tronqués (« PARIS (Trinquet de Paris -
  750 »). D'autres lieux parisiens (Cavalerie, Fronton, Chiquito de Cambo) ne
  sont pas le Trinquet Paris.

**Code recopié d'une page à l'autre, à garder identique**

- Calcul du classement : Classement, accueil et Équipes. Dans `equipe.html`,
  `teamKey` s'appelle `cleClassement`.
- Script de thème : toutes les pages. Lecture des dates, grille `GRID`,
  `lieuCourt()` et mise en forme des téléphones : les pages qui les portent.
- Occupation du trinquet : Report diffère exprès de Créneaux. Elle reçoit tous
  les lieux et doit filtrer, et la partie à reporter n'occupe pas son créneau.

**À mettre à jour chaque saison** : `PHASES_FINALES` dans `equipe.html`, les
dates des 1/4, 1/2 et finales données par la ligue.

**Tests** : dans `tests/donnees.mjs`, une seule partie par heure au Trinquet
Paris, sinon l'accueil affiche son alerte de parties en double. La CI utilise
le Chrome de la machine GitHub : télécharger Chromium l'a déjà bloquée.

## Temps de chargement

L'API Apps Script met environ **2 secondes** à répondre avant même de
transmettre les données : c'est le temps d'exécution du script côté Google
(démarrage à froid, lecture des fichiers sur Drive), et rien côté navigateur
ne peut le réduire. Seul un cache côté Apps Script (`CacheService`)
attaquerait ce plancher. Le navigateur compense par le cache partagé décrit
dans la spec `donnees-api`.

## RGPD et données joueurs

La table `licencies` de l'API contient, à la source, des données sensibles
(date de naissance, adresse postale, y compris pour des mineurs). Le
scraper Apps Script (voir plus bas) filtre ça **avant** l'écriture sur
Drive : seuls `Numéro club`, `Licence`, `nom`, `prenom` sont conservés, et
uniquement pour les clubs du comité et pour les joueurs d'autres clubs
déclarés dans la composition d'une de leurs équipes — jamais l'adresse ou
la date de naissance, à aucun moment exposées par l'API.

- **Noms de joueurs** : au toucher d'une partie ou d'une équipe suivie sur
  l'accueil, sous chaque équipe sur la page d'une équipe, au toucher de la ligne
  d'une équipe sur la liste des équipes et sur le Classement, et au détail
  d'une partie sur Parties et Créneaux. Jamais dans un texte ou une image
  partagés, sauf les communications du mode organisateur de la page
  Équipes (phases finales, prochaine partie, texte perso), adressées aux
  équipes du championnat (choix du demandeur, spec `donnees-api`). Noms
  seuls, sans numéro de licence ni coordonnées.
- **Contacts des responsables d'équipe** (Appeler, SMS, WhatsApp), dont les
  numéros sont déjà publiés en clair sur le site de la ligue : sur Équipes
  (liste, page d'une équipe et fiche de son adversaire), Parties (WhatsApp
  et SMS) et Report. Le Classement mène à la page de l'équipe.
  Le numéro n'est jamais écrit dans les pages. Le nom
  du responsable n'apparaît pas sur Équipes et figure en clair sur Report ;
  les communications « Prochaine partie » et « Perso » de la page Équipes,
  et le même message envoyé de Parties en mode organisateur, contiennent
  le nom et le numéro du responsable adverse. Leur
  aperçu masque le numéro (« 06 •• •• •• 78 »), seul le message envoyé le
  porte en entier.
- **Rien n'est envoyé** : ce que le site retient (équipes suivies, filtres,
  partie du compteur, texte perso et mode de l'organisateur, cache des données)
  reste dans le navigateur.

Restent ouvertes : la base légale permettant de republier les noms de
joueurs, l'alignement des pages sur la page Équipes pour le nom du responsable, et
la durée de conservation du cache des données sur l'appareil.

## Backend (Apps Script)

Le scraper + l'API REST tournent sur un script Google Apps Script séparé,
**volontairement non versionné** dans ce dépôt public (le fichier contient
par endroits des identifiants de connexion au site de la ligue). Il vit en
local sur la machine de développement, dans `apps-script/Code.gs` (ignoré
par `.gitignore`). À versionner séparément, dans un dépôt privé, le jour où
c'est fait proprement.

L'API REST qu'il expose est documentée dans [`API.md`](API.md), pour qui
voudrait construire autre chose avec les mêmes données.

## Choix assumés

- **Pas de fenêtre surgissante** : un popup d'accueil et un popup d'aide ont
  été retirés, leur bouton de fermeture restant bloqué chez au moins un
  utilisateur, cause jamais identifiée.
- **Thème du téléphone, bouton en plus** : chaque page suit le réglage clair
  ou sombre du téléphone. Un bouton soleil/lune, à côté de Rafraîchir, force
  l'autre thème sur tout le site ; revenir au thème du téléphone efface le
  choix, sans troisième état « automatique » à expliquer. Le plein écran du
  compteur garde son propre bouton Clair/Sombre, pour un tableau de score
  lisible à distance.
- **Pas de service worker** : jamais de fonctionnement hors connexion, pour ne
  pas laisser un joueur bloqué sur une ancienne version mise en cache.
- **Palette du compteur** : le rouge et le vert de l'ikurriña, plus une
  couleur libre en dernier choix pour les couleurs d'un club : deux teintes voisines ne sont
  pas interdites, mais signalées, le graphe devenant difficile à lire.
- **Pas de compte** : aucune connexion, rien n'est enregistré au nom d'un
  visiteur ; les préférences ne suivent pas d'un appareil à l'autre.

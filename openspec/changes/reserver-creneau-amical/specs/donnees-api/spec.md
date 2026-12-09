# Spec Delta

## MODIFIED Requirements

### Requirement: Source des données
Les pages Accueil, Équipes, Parties, Classement, Créneaux et Report SHALL lire, en lecture seule, une copie synchronisée des données publiées par la ligue, et indiquer dans leur en-tête la source (« site de la ligue », avec un lien) et la date de la dernière synchronisation de cette copie. Quand cette date est inconnue, l'en-tête indique « information indisponible ». La page Report ouverte sans partie désignée ne lit rien et indique « sans objet ». Aucune page ne modifie quoi que ce soit sur le site de la ligue.

Seule exception à la lecture seule : la page Créneaux enregistre, confirme et annule des réservations d'amicaux auprès du script du site (spec `reservation-amicale`). Ces réservations ne sont jamais transmises au site de la ligue. Créneaux et Report lisent les réservations à chaque chargement, sans les garder dans le navigateur, parce qu'une réservation périmée ferait croire un créneau libre ou pris à tort.

#### Scenario: Date de synchronisation
- **WHEN** un visiteur ouvre la page Classement et que les données sont chargées
- **THEN** l'en-tête indique la date et l'heure de la dernière synchronisation

#### Scenario: Réservation d'un amical
- **WHEN** un licencié réserve un créneau depuis la page Créneaux
- **THEN** la réservation est enregistrée par le script du site, et rien ne change sur le site de la ligue

### Requirement: Préférences gardées sur l'appareil
Ce que le site retient d'une visite à l'autre (équipes suivies, filtres, état des blocs repliables, partie du compteur, texte de la communication « Perso », données de la ligue) SHALL rester dans le navigateur du visiteur. Il n'y a pas de compte, rien de tout cela n'est envoyé, et ces préférences ne suivent pas le visiteur d'un appareil à l'autre.

Seule la réservation d'un amical (spec `reservation-amicale`) envoie quelque chose : le numéro de licence et l'e-mail saisis, au script du site, au moment de réserver. La page ne les garde pas dans le navigateur.

#### Scenario: Autre appareil
- **WHEN** un visiteur qui suit deux équipes sur son téléphone ouvre le site sur un ordinateur
- **THEN** l'ordinateur ne connaît pas ses équipes suivies

#### Scenario: Après une réservation
- **WHEN** un licencié a réservé un créneau puis recharge la page Créneaux
- **THEN** les champs de licence et d'e-mail sont vides, et le navigateur ne garde ni la licence ni l'e-mail

# Spec Delta

## MODIFIED Requirements

### Requirement: Créneaux disponibles
La page SHALL présenter, en tableau par week-end, les créneaux de la grille de championnat du Trinquet Paris (vendredi 21h et 22h, dimanche 14h à 17h et 20h à 22h) qui ne sont pas déjà pris, marqués « Libre ». Le créneau actuel de la partie est marqué « Créneau actuel ». Une heure ou un week-end sans case libre ni créneau actuel n'est pas affiché. Sur une ligne affichée, un créneau pris est barré, sans dire par qui, de la même façon qu'une heure absente de la grille ce jour-là : la page Créneaux donne ce détail. Quand le tableau n'a aucune case libre ni créneau actuel à montrer, la page l'indique.

Un créneau réservé pour un amical (spec `reservation-amicale`) reste « Libre », avec la mention « amical réservé, sera annulé ». Quand les réservations ne peuvent pas être lues, la page s'affiche sans cette mention, sans message d'erreur : elles ne changent pas ce qui est disponible pour le championnat.

#### Scenario: Créneau pris
- **WHEN** le dimanche suivant à 21h est déjà pris par une autre partie et que le vendredi 21h du même week-end est libre
- **THEN** la case du dimanche 21h est barrée, sans nom d'équipe

#### Scenario: Heure entièrement prise
- **WHEN** le dimanche suivant à 15h est déjà pris
- **THEN** la ligne 15h de ce week-end n'apparaît pas, le vendredi n'ayant pas de créneau à 15h

#### Scenario: Aucun créneau
- **WHEN** tous les créneaux de la grille sont pris jusqu'à la fin de l'horizon, et que le créneau actuel de la partie n'y figure pas (date passée ou heure hors grille)
- **THEN** la page indique qu'aucun créneau n'est disponible, sans tableau

#### Scenario: Amical réservé
- **WHEN** le dimanche suivant à 15h n'a pas de partie de championnat mais une réservation d'amical confirmée
- **THEN** la case est « Libre », avec la mention « amical réservé, sera annulé », et la date reste proposable dans le message à l'adversaire

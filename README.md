# Health-Time

Application web mobile de nutrition et de sport (interface en français).

- **Jour** : journal des repas (petit-déjeuner, déjeuner, dîner, collation) avec les calories et les macronutriments.
- **Programme** : prise de masse, prise de poids, sèche, perte de poids, rééquilibrage, calculés selon le poids, la taille, l'âge et l'activité (formule de Mifflin-St Jeor).
- **Menus** : menus sur 7 jours, de 1 à 4 repas par jour, 3 propositions par repas, style halal (sans porc), style digestion douce (pauvre en FODMAP, pour le côlon irritable), en tenant compte des aliments en stock.
- **Sport** : séances de running, poids du corps et salle de sport, illustrées, avec échauffement et étirements.
- **Suivi** : courbe du poids, tour de taille, calendrier de régularité et bilan de la semaine.

## Fichiers

- `index.html` : l'application (HTML, CSS et JavaScript, sans étape de compilation).
- `fig.js` : les dessins des exercices, générés en SVG.
- `manifest.webmanifest`, `sw.js` et les icônes `*.png` : ce qui rend l'application installable et utilisable hors connexion.

## Installer sur un téléphone

L'application est en ligne sur GitHub Pages : https://carpentierpaul937.github.io/Health-Time/

- **iPhone** : ouvrez le lien dans Safari, bouton Partager, puis « Sur l'écran d'accueil ».
- **Android** : ouvrez le lien dans Chrome, menu ⋮, puis « Installer l'application » (ou « Ajouter à l'écran d'accueil »).

Elle s'ouvre alors en plein écran et fonctionne hors connexion. Les données restent dans le téléphone.

Pour publier une mise à jour, changez `VERSION` dans `sw.js`.

## Lancer en local

Ouvrez `index.html` dans un navigateur. Hors de claude.ai, les données sont enregistrées dans le navigateur (localStorage).

Les calculs sont des estimations et ne remplacent pas l'avis d'un médecin ou d'un diététicien.

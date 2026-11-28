# Morphoz •° — DreamMorph

React + Vite, rendu WebGL avec secours Canvas 2D. Importer les photos, tracer des lignes de résonance entre deux images, régler Souvenir ↔ Rêve, ajouter une musique facultative et exporter. Les guides sont échantillonnés à 24 points et combinés aux correspondances automatiques. Le projet JSON et IndexedDB conservent les guides, pas la musique. Les changements de format peuvent invalider les tracés hors cadre. Les vidéos sont exportées en temps réel dans un format compatible avec le navigateur.

## Développement

npm install
npm run dev
npm test
npm run build

## Archives

Le fichier historique est dans public/original/Morphoz.html. Centration minute reste sur morphoz-projectif. Les anciens prototypes ne font pas partie du moteur actif.

Les tests unitaires couvrent les fonctions de correspondance ; ils ne valident ni le rendu GPU ni la capture vidéo sur appareil réel.

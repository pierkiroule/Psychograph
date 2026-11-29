# Morpho•° — 4.7.0

Le Studio photo-vidéo de vos créations résonantes !

Conception : Pierre-Henri Garnier — https://www.linkedin.com/in/pierrehenrigarnier

## Parcours
- Tuto : accueil, logo animé, aide contextuelle.
- Photo : 7 pellicules créatives + mode naturel, 11 réglages, pelures N−1 Formes/Couleurs/Matières, échos visuels heuristiques.
- Morpho : montage, lignes de résonance, flux et ancrages, OrganicMorph WebGL, aperçu, musique, export vidéo.
- Mémo : bibliothèque IndexedDB, favoris, tri, reprise, exports.

## Développement
Node 22, npm install, npm test, npm run build. Déploiement Vercel HTTPS. PWA hors ligne après chargement initial. Pas de serveur de données personnelles.

## Limites
WebGL et MediaRecorder dépendent du navigateur. MP4 si pris en charge, sinon WebM. Le moteur de secours Canvas ne reproduit pas tous les effets GPU. Les effets optiques photo utilisent une résolution de travail limitée. Bokeh simulé, pas de segmentation de profondeur. La musique source n’est pas conservée avec le projet modifiable, mais peut être intégrée au film. Le stockage local est lié à l’origine web : utiliser une adresse stable et exporter les créations importantes. Tests sur appareil réel recommandés.

Le rendu vidéo affiche une progression et bloque les commandes jusqu’à la fin ou l’annulation. L’atelier possède un aperçu flottant réductible. Les raccords utilisent une enveloppe de zoom atténuée.

Identité Dark Studio : anthracite, texte clair, verre discret et bleu froid. Le flou est réservé aux panneaux de navigation et d’édition ; les surfaces de rendu restent sombres et mates.

Photo 4.7 : vidéo native sans filtre, analyse indépendante à faible résolution, effets adaptatifs dans le laboratoire avancé. L’aperçu des effets complexes est approximatif ; la capture emploie une résolution de travail supérieure.

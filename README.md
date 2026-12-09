# Machine Lab — Digitakt V0.1

Prototype web pédagogique, non officiel, pour la Digitakt originale. Le modèle glTF fourni est inclus avec son fichier binaire. Vérifier la licence de ce modèle (notamment avant publication d'un dépôt public ou déploiement commercial).

## Démarrage local

Node.js 22 ou supérieur. Dans le dossier du projet :

```sh
npm install
npm run dev
```

Ouvrir l'adresse locale affichée par Vite. `npm test` teste la logique du séquenceur. `npm run build` génère `dist/` ; `npm run preview` permet de vérifier le build.

## GitHub

Créer un dépôt vide, sans README ni .gitignore automatiques, puis depuis le dossier :

```sh
git init
git add .
git commit -m "Initial educational simulator"
git branch -M main
git remote add origin https://github.com/VOTRE-COMPTE/VOTRE-DEPOT.git
git push -u origin main
```

Après `npm install`, conserver le package-lock.json généré et le versionner. Garder le dépôt privé jusqu'à clarification des droits du modèle.

## Vercel (plus tard)

Importer le dépôt GitHub. Framework : Vite. Build : `npm run build`. Output : `dist`. Install : `npm install`. Node 22.x. Pas de variables d'environnement nécessaires.

## Architecture

- `src/core/state.js` : état et actions du séquenceur (8 pistes / 16 pas pour cette V1).
- `src/core/audio.js` : synthèse Web Audio et horloge avec anticipation.
- `src/core/viewer.js` : scène Three.js, glTF et zones de commandes projetées.
- `src/machines/digitakt.js` : modèle, coordonnées issues de la géométrie, descriptions et leçon.
- `src/main.js` : interface et orchestration.
- `public/machines/digitakt/` : fichiers 3D d'origine.

Les modules de machine peuvent être étendus ; le séquenceur et le mapping des actions restent spécifiques à une famille de machines à ce stade. Pour ajouter un synthétiseur, il faudra généraliser l'état, les actions et l'audio, et fournir un mapping adapté.

## Périmètre et limites

Découverte, apprentissage et pratique, 5 étapes de création d'un beat, 8 pistes de percussion de synthèse, 16 pas, REC/TRK/PLAY/STOP, tempo et volumes. La sélection TRK se fait en deux clics plutôt qu'en combinaison maintenue. Les coordonnées des zones interactives viennent des maillages ; alignement visuel à valider dans un navigateur. Les potentiomètres changent les valeurs par glisser/molette mais leur géométrie ne tourne pas. L'écran est une surimpression pédagogique simplifiée, en vue de dessus. Les autres commandes, paramètres du firmware, MIDI, import samples et sauvegarde des patterns ne sont pas implémentés. La validation finale est inscrite dans le stockage local mais n'est pas restaurée dans l'interface. Le manuel français fourni (sections 3.1 et 10.2.2) sert de référence pour le parcours. Aucun fichier du manuel n'est redistribué ici.

Les dépendances npm n'ont pas pu être téléchargées dans l'environnement de création ; le rendu WebGL, le son réel et le build restent à vérifier localement. Les tests de logique sont indépendants des dépendances.

## V0.2 — Parcours débutant

Le mode Comprendre s'ouvre par défaut : cinq notions, puis le guide des commandes du panneau avant (manuel français, section 3.1). Les commandes simulées peuvent être localisées sur la machine ; les autres sont documentées sans prétendre reproduire leur comportement. Le premier beat indique le prochain bouton attendu. La V0.2 conserve le moteur V0.1. Le guide est isolé dans `src/machines/guide.js` pour faciliter les extensions. Le rendu WebGL et les interactions tactiles restent à tester dans un navigateur.

### V0.3 — écran pédagogique
Écran Canvas 128×64 intégré à la scène et affichage agrandi. Pages SRC (Oneshot), FLTR, AMP, LFO et TRIG inspirées du manuel officiel OS 1.54 (chapitres 6 et 11). Reconstitution graphique approximative, pas un firmware. Les encodeurs fonctionnent en mode Libre ; seuls le volume, la fréquence et la résonance du filtre et la hauteur des percussions tonales ont un effet audio partiel. Les autres paramètres sont des démonstrations visuelles. Les sous-pages, menus, plages exactes et glyphes restent à compléter. Le rendu WebGL doit être vérifié sur navigateur.

## V0.4 — Interface atelier
Sur ordinateur : scène 3D fixe, panneaux indépendants, commandes auxiliaires repliables. Sur mobile : défilement naturel. Le catalogue conserve ses éléments DOM pendant la sélection. Validation visuelle WebGL encore nécessaire.

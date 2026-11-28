# Moussa.dev — l'archipel

Portfolio de Moussa Diallo : un archipel en 3D (Three.js) qu'on parcourt en défilant. Chaque île présente un projet.

## Lancer en local

```bash
python -m http.server 8000
```

Puis ouvrir http://localhost:8000.

## Modifier la scène 3D

Le code source est dans `src/` : `world.js` (l'archipel) et `arcade.js` (le casse-briques 3D). Les fichiers servis au navigateur, dans `assets/`, sont générés :

```bash
npm install
npm run build   # ou npm run dev pour recompiler à chaque sauvegarde
```

Le texte des panneaux se modifie directement dans `index.html`, le style dans `world.css`.
Les pages de détail des projets (`projet-*.html`) utilisent `styles.css` et `script.js`.

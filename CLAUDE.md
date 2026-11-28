# Portfolio Moussa.dev — contexte pour Claude Code

Portfolio de Moussa Diallo (GitHub : DImoussa/Portfolio). Refonte faite avec Claude le 28/11/2026,
sur la branche `refonte-2026` (pas encore poussée sur GitHub au moment de l'écriture).

## Concept
- `index.html` : « l'archipel », une scène 3D Three.js qu'on parcourt en défilant. 11 îles = 11 étapes :
  Accueil (phare + portrait), Parcours, Mindairy, Spectra CRM, SSD Drive Sync, Kubiq, DB Mapper,
  GestTravaux, Arcade, Compétences, Contact. Chaque île a un diorama animé + un panneau HTML lisible.
- `projet-arcade.html` : casse-briques 3D plein écran (Three.js + bloom, physique à pas fixe 240 Hz,
  bonus, combos, sons Web Audio, meilleur score en localStorage).
- `projet-*.html` : anciennes pages de détail, restylées (utilisent `styles.css` + `script.js`).

## Structure
- `src/world.js` → source de l'archipel ; `src/arcade.js` → source du jeu
- `assets/world.js`, `assets/arcade.js` → fichiers GÉNÉRÉS (ne pas éditer à la main)
- `world.css` (archipel), `arcade.css` (jeu), `styles.css` (pages projet)
- `fonts/` (Funnel Display / Funnel Sans, OFL), `vendor/fontawesome/` (icônes en local, pas de CDN)
- `Image/avatar-moussa.jpg` (visage centré), `Image/portrait-moussa.jpg` (intégré au build en data URL)

## Build
    npm install
    npm run build      # ou npm run dev
Le site doit marcher en double-cliquant sur index.html (file://), sans serveur ni internet :
pas d'import ES modules, pas de CDN, images des textures 3D intégrées au bundle.

## Décisions à respecter
- Textes en français, lisibles (panneaux opaques), mobile + desktop + tablette portrait testés.
- Montrer le niveau par des faits concrets (chiffres, architecture), jamais par des adjectifs.
- AWS doit apparaître (parcours, compétences, orbite 3D).
- Mindairy : badge « Disponible sur l'App Store » SANS lien.
- Kubiq : badge App Store AVEC lien (apps.apple.com/fr/app/kubiq-news/id6755930874) + site kubiq.net.
- Mindairy et Spectra CRM : titre « X × Fantasmagorie » style vidéo Fantasmagorie
  (glow blanc, franges RGB, rideau de lumière multicolore animé) ; « Fantasmagorie » → https://fantasmagorie.com/projets
- DB Mapper : installations Packagist chargées en direct (fallback « 50+ »).
- Jeu : bonus Ralenti = 3 s, rare (~1 bonus sur 12).
- Infos CRM / SSD Sync restent générales (outils internes Fantasmagorie, rien de confidentiel).

## À vérifier / à faire
- Chiffres Kubiq (11 sem., 15+ bugs) et Mindairy (28 tests) à confirmer.
- Lien site Kubiq : kubiq.net ou kubiq.app ?
- Pousser la branche `refonte-2026` puis la fusionner sur la branche principale.

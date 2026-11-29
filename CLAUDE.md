# Cours 6e

Site statique de révision (synthèses de cours, QCM, exercices) pour Alexandre, élève de 6e. Pas de build, pas de serveur : tout le site est dans `docs/` (HTML/CSS/JS simples), utilisé surtout sur iPad.

## Structure

- `docs/index.html` + `docs/assets/app.js` + `style.css` : accueil (choix du profil, matières, liste des leçons, suivi parent).
- `docs/cours.js` : sommaire — matières et leçons. **Toute nouvelle leçon doit y être déclarée.**
- `docs/assets/commun.js` : profil courant et notes (localStorage, propre à chaque appareil), barre « Retour » des leçons.
- `docs/<matiere>/<lecon>.html` : une leçon = un fichier HTML autonome (cours, QCM, exercices sur papier + corrections, bilan). Modèle : `docs/mathematiques/revision-jour01-nombres-entiers-decimaux.html`.

## Ajouter une leçon

1. Déposer le fichier dans `docs/<matiere>/` (nom sans accent ni espace).
2. Y inclure avant son script : `<script src="../assets/commun.js" data-lecon></script>`.
3. À la fin du QCM, appeler `Cours6e.enregistrerScore(note, sur)` pour que la note apparaisse sur l'accueil.
4. Ajouter la leçon dans `docs/cours.js` (`fichier`, `titre`, `description`).

## Conventions

- Interface et contenu en français, niveau 6e, gros boutons tactiles (iPad).
- Tester en local : `python -m http.server 8000 --directory docs`.
- Git : remote `origin` en SSH ; commit + push sur `main`.

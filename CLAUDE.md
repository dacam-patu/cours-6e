# Cours 6e

Site statique de révision (synthèses de cours, QCM, exercices) pour deux frères : Alexandre (6e) et Dévan (3e A). Pas de build, pas de serveur : tout le site est dans `docs/` (HTML/CSS/JS simples), utilisé surtout sur iPad.

## Structure

- `docs/index.html` + `docs/assets/app.js` + `style.css` : accueil (choix du profil, matières, liste des leçons, suivi parent).
- `docs/cours.js` : sommaire — `COURS.classes` (6e pour le profil `alexandre`, 3e A pour le profil `devan`), chacune avec ses matières et ses leçons. **Toute nouvelle leçon doit y être déclarée.**
- `docs/assets/commun.js` : profil courant, notes et données par profil (localStorage, propre à chaque appareil).
- `docs/<matiere>/…` : les leçons de la matière.

## Deux classes

- Profils (`commun.js`) : `alexandre` (6e), `devan` (3e A), `parent` (voit les deux classes, choix mémorisé, suivi de chaque enfant). Un élève ne voit que les matières de sa classe.
- Les matières de 6e sont dans `docs/<matiere>/`. Celles de 3e sont dans `docs/3e/<matiere>/`, avec dans `cours.js` un `id` préfixé (`3e-mathematiques`) et un `dossier` (`3e/mathematiques`).
- Leçon de 3e avec le moteur commun : chemins en `../../assets/…`, et `<body data-ch="…" data-matiere="3e-…" data-nom="…" data-eleve="devan">`. `chapitre.js` détecte le dossier `3e/` (lien « retour », mention « 3e »). `data-qcm="20"` donne un QCM de 20 questions noté sur 20. Les leçons autonomes (`commun.js` avec `data-lecon`) gèrent déjà le dossier `3e/`.
- La liste des matières de 3e est une liste standard, à ajuster avec l'emploi du temps réel de Dévan.

## Parcours de maths (`docs/mathematiques/parcours/`)

Parcours quotidien du 29/11 au 14/12/2026 vers le devoir du 15 décembre (chapitres 1 à 6), avec répétition espacée.

- `index.html` : tableau de bord. `seance.html?j=N` : séance du jour N. `parcours.js` : moteur. `figures.js` : figures SVG (`FIG.nom`).
- `donnees/planning.js` : les 16 jours et leur type (`decouverte`, `consolidation`, `test`, `devoir`, `leger`).
- `donnees/ch*.js` : un fichier par chapitre — `cours`, `memo`, `competences`, `questions`, `exercicesA` (découverte), `exercicesB` (consolidation).
- `donnees/devoirs.js` : les deux devoirs blancs avec barème sur 20.
- Notations dans les textes : `7//10` = fraction, `{ABC}` = angle avec chapeau. Pas d'espace dans un numérateur (`17635//1000`).
- Les questions sont identifiées par leur position : **ajouter les nouvelles à la fin** de la liste, ne pas réordonner.
- Le contenu suit le vocabulaire et les notations du professeur. Ses PDF sont dans `docs/mathematiques/Chap N/` et ne sont **jamais** commités (`*.pdf` dans `.gitignore`, dépôt public).
- Tester un autre jour : `index.html?date=2026-12-05`. Profil Parent = aperçu de la progression d'Alexandre, sans enregistrement.

## Physique-chimie (`docs/physique-chimie/`)

Une page par chapitre (`ch1.html`… : cours, mémo, QCM de 15 questions, exercices, bilan) et `revision.html` (QCM mélangé sur tous les chapitres).

- `../assets/chapitre.js` : moteur commun, piloté par `<body data-ch="ch1">` (ou `"ch1,ch2,ch3"` pour la révision). Style : `parcours.css` des maths + `chapitre.css`.
- `donnees/chN.js` : `cours`, `memo`, `competences`, `questions`, `exercices` (même format que les maths ; nouvelles questions **à la fin**).
- `figures.js` : schémas SVG (`FIGPC.v('becher')`, `FIGPC.picto('toxique')`, `FIGPC.filtration(...)`…).
- Nouveau chapitre : créer `donnees/chN.js`, copier `ch1.html` en `chN.html`, l'ajouter à `revision.html` et à `docs/cours.js`.
- `figures.js` contient aussi les animations (SVG animé : `densite`, `solubilite`, `decantation`, `evaporation`, `filtration`…) et le circuit interactif (`circuit`, géré par `chapitre.js`).
- `images/` : photos et schémas découpés dans les PDF du professeur (`FIGPC.photo('nom')`), commités avec l'accord de l'utilisateur (29/11/2026).
- PDF du professeur dans `Ch-0N/`, jamais commités.

## Physique-chimie 3e (`docs/3e/physique-chimie/`)

Moteur commun (`assets/chapitre.js`), données dans `window.LECONS` : `ch2.html` + `donnees/ch2.js` (L'infiniment petit : atome, tableau périodique, terres rares, courant dans les métaux), `ch3.html` + `donnees/ch3.js` (Les ions), `revision.html` (QCM mélangé ; y ajouter chaque nouveau chapitre).

- `outils.js` (`PC3`) + `pc3.css` : notation `PC3.n(12, 6, 'C')`, schémas interactifs (`PC3.modeles`, `PC3.atome`, `PC3.tableau`, `PC3.courant`), entraînement sans fin (`PC3.entrainement`), atome à identifier (`PC3.mystere(7)`).
- Schémas redessinés en SVG : les documents du professeur (extraits de manuel) ne sont pas repris en image. PDF dans `CH2/`, `CH3/`, jamais commités.
- Chapitre 3 : formule d'un ion `PC3.f('SO4', '2−')`, `PC3.conductivite`, `PC3.ion`, `PC3.tests`, entraînements `PC3.jeu('ion')` et `PC3.jeu('solution')`.
- Le professeur appelle « ion chromate » l'ion Cr³⁺ (exercice 2 du chapitre 3) : son vocabulaire est conservé.

## Anglais (`docs/anglais/`)

Même moteur que la physique-chimie (`docs/assets/chapitre.js` + `chapitre.css`, communs aux deux matières) : une page par leçon (`u1.html`… `u10.html`) et `revision.html`, avec `<body data-ch="u1" data-matiere="anglais" data-nom="Anglais">`.

- `donnees/u*.js` : les leçons (`LECONS.chapitres.uN`). `outils.js` : `EN.mots`, `EN.dialogue`, `EN.phrase` (tout élément `data-dire` est prononcé en anglais par synthèse vocale), `EN.photo`, `EN.couleurs`, `EN.unionJack`, `EN.iles`.
- `images/` : découpes des fiches du professeur. Les PDF, la photo et le cahier de texte d'origine ne sont pas commités.
- Units 1, 2, 4, 5, 6 : d'après les fiches du professeur. Units 3, 7, 8, 9, 10 : d'après le cahier de texte seulement (contenu standard de 6e, à ajuster si les fiches arrivent).

## SVT (`docs/svt/`)

Même moteur commun (`assets/chapitre.js`) : `s1.html`… `s5.html` et `revision.html`, avec `<body data-ch="s1" data-matiere="svt" data-nom="SVT">`.

- `donnees/s*.js` : les leçons. `outils.js` : `SV.photo` et les animations (`SV.demarche`, `SV.systemeSolaire`, `SV.effetSerre`, `SV.oceans`, `SV.fossilisation`, `SV.frise`, `SV.boites`, `SV.hybride`).
- `images/` : découpes des activités du professeur. Les PDF, le cahier de texte et l'image Phylogène d'origine ne sont pas commités.
- L'activité 2b (histoire de la vie) n'a pas de document : seule sa conclusion (cahier de texte) est reprise. L'activité 3-A n'a pas de corrigé du professeur.

## Histoire-géographie (`docs/histoire-geographie/`)

Même moteur commun (`assets/chapitre.js`) : `g1.html` (Habiter New York et Mumbai), `g2.html` (Métropoles et urbanisation dans le monde), `revision.html`, avec `<body data-ch="g1" data-matiere="histoire-geographie" data-nom="Histoire-Géographie" data-qcm="20">`.

- `donnees/g*.js` : les leçons. Les phrases que le professeur écrit en rouge (à savoir par cœur) sont en `<b class="rouge">`.
- `outils.js` (`HG`) + `hg.css` : planisphère redessiné en SVG (`VILLES`, `PAYS` en longitude/latitude ; carte du monde + zoom Asie ; frontières des pays dans `monde.js`, fichier généré d'après Natural Earth 1:110m, domaine public), `HG.cartes()` (métropoles / + pays / muette), `HG.glisser()` (étiquettes à glisser-déposer, au doigt), `HG.jeu()` (nom puis pays, sur 20), `HG.liste()`, `HG.croissance()`, `HG.newYork()`, `HG.mumbai()`.
- `devoir.html` + `devoir.js` : devoir blanc sur 20 (page autonome, `commun.js data-lecon`) — 8 questions tirées de `g1`/`g2` (6 points), 4 cartes en mode devoir (`HG.exoGlisser(z, code, true)`, `HG.corriger(z)`) : métropoles (5 points), pays (4 points), puis 5 métropoles dont on écrit le nom et le pays au clavier (5 points ; accents et majuscules non pénalisés mais signalés, anciens noms acceptés : `AUTRES`). Pas de correction avant la fin.
- Les métropoles sont celles de la carte du manuel (p. 198-199), qui n'est pas reprise en image. Captures du cours et PDF d'origine non commités (`.gitignore`).

## Ajouter une leçon autonome (autres matières)

1. Déposer le fichier HTML dans `docs/<matiere>/` (nom sans accent ni espace).
2. Y inclure avant son script : `<script src="../assets/commun.js" data-lecon></script>` (barre « Retour »).
3. À la fin du QCM, appeler `Cours6e.enregistrerScore(note, sur)` pour que la note apparaisse sur l'accueil.
4. Ajouter la leçon dans `docs/cours.js` (`fichier`, `titre`, `description`).

## Déploiement

- Site en production : https://cours.mypatuelec.cloud (VPS Hostinger `72.62.250.136`, Ubuntu, Dokploy + Traefik).
- Monté comme l'inventaire, hors Dokploy : code dans `/opt/cours-6e/src`, conteneur `cours-6e` (image nginx construite depuis `Dockerfile`), routage dans `/etc/dokploy/traefik/dynamic/cours-6e.yml`.
- Après chaque `git push`, mettre le VPS à jour : `ssh root@72.62.250.136 /opt/cours-6e/mettre-a-jour.sh`.
- GitHub Pages (`dacam-patu.github.io/cours-6e`) sert aussi `docs/` tant qu'il n'est pas désactivé.

## Conventions

- Interface et contenu en français, niveau 6e, gros boutons tactiles (iPad).
- Tester en local : `python -m http.server 8000 --directory docs`.
- Git : remote `origin` en SSH ; commit + push sur `main`.

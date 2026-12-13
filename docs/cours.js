// Sommaire du site : les classes, leurs matières et leurs leçons.
// Une classe = { id, nom, eleve (profil de commun.js), matieres }. Une matière peut avoir un "dossier" différent de son id (classe de 3e).
// Pour ajouter une leçon : déposer le fichier HTML dans le dossier de la matière,
// puis ajouter une ligne dans "lecons" (fichier = nom du fichier dans ce dossier).
window.COURS = {
  classes: [
  {
  id: '6e', nom: '6e', eleve: 'alexandre',
  matieres: [
    { id: 'allemand', nom: 'Allemand LV1', couleur: '#b8974f', icone: '🇩🇪', lecons: [] },
    {
      id: 'anglais', nom: 'Anglais LV1', couleur: '#e07b39', icone: '🇬🇧',
      lecons: [
        { fichier: 'u1.html', titre: 'Unit 1 — Greetings', description: 'Saluer selon le moment de la journée, « How are you? », dire au revoir.' },
        { fichier: 'u2.html', titre: 'Unit 2 — Colours', description: 'Les couleurs, « What colour is it? », sa couleur préférée.' },
        { fichier: 'u3.html', titre: 'Unit 3 — The alphabet and animals', description: 'Épeler, les sons des lettres, les animaux.' },
        { fichier: 'u4.html', titre: 'Unit 4 — Numbers', description: 'Les nombres de 1 à 100 et les nombres ordinaux (1st, 2nd, 3rd…).' },
        { fichier: 'u5.html', titre: 'Unit 5 — Days, months and seasons', description: 'Les jours, les mois, les saisons, hier et demain, Halloween.' },
        { fichier: 'u6.html', titre: 'Unit 6 — What’s the date?', description: 'Écrire et dire la date, l’anniversaire, les questions pour se présenter.' },
        { fichier: 'u7.html', titre: 'Unit 7 — What time is it?', description: 'L’heure digitale, o’clock, a.m. et p.m.' },
        { fichier: 'u8.html', titre: 'Unit 8 — What’s the weather like?', description: 'La météo et les adjectifs du temps.' },
        { fichier: 'u9.html', titre: 'Unit 9 — The classroom', description: 'La classe, les affaires scolaires, l’anglais de la classe, les questions en WH-.' },
        { fichier: 'u10.html', titre: 'Unit 10 — The United Kingdom', description: 'Great Britain, the United Kingdom, the British Isles, les capitales, le Union Jack.' },
        { fichier: 'revision.html', titre: 'Révision générale — units 1 à 10', description: 'Un QCM de 20 questions mélangées sur toutes les leçons, et les fiches mémo.' },
      ],
    },
    { id: 'arts-plastiques', nom: 'Arts plastiques', couleur: '#d9482b', icone: '🎨', lecons: [] },
    { id: 'devoirs-faits', nom: 'Devoirs faits', couleur: '#1f4e9c', icone: '📝', lecons: [] },
    { id: 'education-musicale', nom: 'Éducation musicale', couleur: '#e0526a', icone: '🎵', lecons: [] },
    { id: 'francais', nom: 'Français', couleur: '#b8123a', icone: '📖', lecons: [] },
    {
      id: 'histoire-geographie', nom: 'Histoire-Géographie', couleur: '#e9825c', icone: '🌍',
      lecons: [
        { fichier: 'g1.html', titre: 'Géographie — Habiter une métropole : New York et Mumbai', description: 'Définitions (métropole, bidonville), habiter New York, habiter Mumbai, ressemblances et différences : résumé, QCM de 20 questions noté sur 20, exercices.' },
        { fichier: 'g2.html', titre: 'Géographie — Métropoles et urbanisation dans le monde', description: 'Les chiffres de l’urbanisation, le planisphère des grandes métropoles et leur pays : cartes, étiquettes à glisser-déposer, entraînement, QCM noté sur 20.' },
        { fichier: 'devoir.html', titre: 'Devoir blanc — les métropoles (sur 20)', description: 'Comme l’évaluation : 8 questions de connaissances, le planisphère (placer les 34 métropoles en noir et les pays en majuscules rouges), puis 5 métropoles dont il faut écrire le nom et le pays au clavier. Note sur 20 et correction à la fin.' },
        { fichier: 'revision.html', titre: 'Révision générale — les métropoles', description: 'Un QCM de 20 questions mélangées sur les deux leçons, et les fiches mémo.' },
      ],
    },
    {
      id: 'mathematiques', nom: 'Mathématiques', couleur: '#e02045', icone: '📐',
      lecons: [
        {
          fichier: 'parcours/index.html',
          titre: 'Parcours de révision — devoir du 15 décembre',
          description: 'Chapitres 1 à 6 : une séance par jour du 29 novembre au 14 décembre (cours, QCM, exercices, devoirs blancs).',
        },
        {
          fichier: 'ds3-entrainement.html',
          titre: 'DS 3 (entraînement)',
          description: 'Le sujet d’entraînement du professeur : proportionnalité, abscisses, conversion, ordre croissant, droites, cercle et triangles, avec correction et barème sur 20.',
        },
        {
          fichier: 'tables-multiplication.html',
          titre: 'Tables de multiplication',
          description: 'Les tables de 1 à 10 à consulter, puis un entraînement de 20 calculs (QCM ou réponse à taper) sur les tables de son choix.',
        },
      ],
    },
    {
      id: 'physique-chimie', nom: 'Physique-Chimie', couleur: '#3fb5a3', icone: '⚗️',
      lecons: [
        {
          fichier: 'ch1.html',
          titre: 'Chapitre 1 — Expérimenter en chimie',
          description: 'Le matériel de chimie à reconnaître et à schématiser, les règles de sécurité et les pictogrammes de danger.',
        },
        {
          fichier: 'ch2.html',
          titre: 'Chapitre 2 — La matière',
          description: 'Masse et volume, verre doseur, densité, solubilité, conductivité électrique, fusion et dissolution.',
        },
        {
          fichier: 'ch3.html',
          titre: 'Chapitre 3 — Les mélanges',
          description: 'Mélanges homogènes et hétérogènes, décantation, filtration, évaporation, mélanges dangereux.',
        },
        {
          fichier: 'revision.html',
          titre: 'Révision générale — chapitres 1 à 3',
          description: 'Un QCM de 20 questions mélangées sur les trois chapitres, et les fiches mémo.',
        },
      ],
    },
    {
      id: 'svt', nom: 'Sciences Vie & Terre', couleur: '#3aa655', icone: '🌱',
      lecons: [
        { fichier: 's1.html', titre: 'Objectif 1 — La démarche scientifique', description: 'SVT, biologiste et géologue, les 7 étapes de la démarche scientifique.' },
        { fichier: 's2.html', titre: 'Objectif 1 — Mon environnement proche', description: 'Éléments naturels ou créés par l’Homme, vivant ou non vivant, composantes de l’environnement.' },
        { fichier: 's3.html', titre: 'Panorama du monde vivant I — L’apparition de la vie sur Terre', description: 'Système solaire, température et atmosphère, formation des océans, premières bactéries.' },
        { fichier: 's4.html', titre: 'Panorama du monde vivant II — Les fossiles et l’histoire de la vie', description: 'Fossilisation, 3,5 milliards d’années d’évolution, groupes emboîtés, les oiseaux sont des dinosaures.' },
        { fichier: 's5.html', titre: 'Panorama du monde vivant III — La notion d’espèce', description: 'Biodiversité, définition de l’espèce, l’âne et le cheval, les hybrides.' },
        { fichier: 'revision.html', titre: 'Révision générale', description: 'Un QCM de 20 questions mélangées sur toutes les leçons, et les fiches mémo.' },
      ],
    },
  ],
  },
  {
  // Classe de Dévan. Les leçons se rangent dans docs/3e/<matiere>/ (id préfixé par "3e-").
  id: '3e', nom: '3e A', eleve: 'devan',
  matieres: [
    { id: '3e-francais', dossier: '3e/francais', nom: 'Français', couleur: '#b8123a', icone: '📖', lecons: [] },
    { id: '3e-mathematiques', dossier: '3e/mathematiques', nom: 'Mathématiques', couleur: '#e02045', icone: '📐', lecons: [] },
    { id: '3e-histoire-geographie', dossier: '3e/histoire-geographie', nom: 'Histoire-Géographie-EMC', couleur: '#e9825c', icone: '🌍', lecons: [] },
    { id: '3e-anglais', dossier: '3e/anglais', nom: 'Anglais', couleur: '#e07b39', icone: '🇬🇧', lecons: [] },
    { id: '3e-allemand', dossier: '3e/allemand', nom: 'Allemand', couleur: '#b8974f', icone: '🇩🇪', lecons: [] },
    { id: '3e-tamoul', dossier: '3e/tamoul', nom: 'Tamoul', couleur: '#c2185b', icone: '🪔',
      lecons: [
        { fichier: 'alphabet.html', titre: 'L’alphabet tamoul', description: 'Les 12 voyelles, les 18 consonnes, le grand tableau des 216 lettres combinées, et un quiz pour les reconnaître.' },
      ] },
    { id: '3e-physique-chimie', dossier: '3e/physique-chimie', nom: 'Physique-Chimie', couleur: '#3fb5a3', icone: '⚗️',
      lecons: [
        { fichier: 'ch2.html', titre: 'Chapitre 2 — L’infiniment petit', description: 'Histoire du modèle de l’atome, structure de l’atome, tableau périodique, terres rares, courant dans les métaux : résumé animé, QCM de 20 questions noté sur 20, exercices corrigés.' },
        { fichier: 'ch3.html', titre: 'Chapitre 3 — Les ions', description: 'Solutions conductrices, formation des ions, cations et anions, formules, tests de reconnaissance (soude, nitrate d’argent), solutions ioniques équilibrées : résumé animé, QCM de 20 questions noté sur 20, exercices corrigés.' },
        { fichier: 'revision.html', titre: 'Révision générale — chapitres 2 et 3', description: 'Un QCM de 20 questions mélangées sur l’atome et les ions, et les fiches mémo.' },
      ] },
    { id: '3e-svt', dossier: '3e/svt', nom: 'Sciences Vie & Terre', couleur: '#3aa655', icone: '🌱', lecons: [] },
    { id: '3e-technologie', dossier: '3e/technologie', nom: 'Technologie', couleur: '#5b6ee1', icone: '⚙️', lecons: [] },
    { id: '3e-arts-plastiques', dossier: '3e/arts-plastiques', nom: 'Arts plastiques', couleur: '#d9482b', icone: '🎨', lecons: [] },
    { id: '3e-education-musicale', dossier: '3e/education-musicale', nom: 'Éducation musicale', couleur: '#e0526a', icone: '🎵', lecons: [] },
    { id: '3e-bia', dossier: '3e/bia', nom: 'BIA', couleur: '#0b7fc2', icone: '✈️',
      lecons: [
        { fichier: 'manuel.html', titre: 'Le manuel du BIA', description: 'Le manuel du CIRAS de Toulouse (édition 2021) à lire chapitre par chapitre : aéronefs, aérodynamique, météo, navigation, histoire.' },
      ] },
    { id: '3e-brevet', dossier: '3e/brevet', nom: 'Objectif brevet', couleur: '#1f4e9c', icone: '🏆', lecons: [] },
  ],
  },
  ],
};

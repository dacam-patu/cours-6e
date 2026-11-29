// Sommaire du site : la liste des matières et de leurs leçons.
// Pour ajouter une leçon : déposer le fichier HTML dans le dossier de la matière,
// puis ajouter une ligne dans "lecons" (fichier = nom du fichier dans ce dossier).
window.COURS = {
  matieres: [
    { id: 'allemand', nom: 'Allemand LV1', couleur: '#b8974f', icone: '🇩🇪', lecons: [] },
    { id: 'anglais', nom: 'Anglais LV1', couleur: '#e07b39', icone: '🇬🇧', lecons: [] },
    { id: 'arts-plastiques', nom: 'Arts plastiques', couleur: '#d9482b', icone: '🎨', lecons: [] },
    { id: 'devoirs-faits', nom: 'Devoirs faits', couleur: '#1f4e9c', icone: '📝', lecons: [] },
    { id: 'education-musicale', nom: 'Éducation musicale', couleur: '#e0526a', icone: '🎵', lecons: [] },
    { id: 'francais', nom: 'Français', couleur: '#b8123a', icone: '📖', lecons: [] },
    { id: 'histoire-geographie', nom: 'Histoire-Géographie', couleur: '#e9825c', icone: '🌍', lecons: [] },
    {
      id: 'mathematiques', nom: 'Mathématiques', couleur: '#e02045', icone: '📐',
      lecons: [
        {
          fichier: 'parcours/index.html',
          titre: 'Parcours de révision — devoir du 15 décembre',
          description: 'Chapitres 1 à 6 : une séance par jour du 29 novembre au 14 décembre (cours, QCM, exercices, devoirs blancs).',
        },
        {
          fichier: 'tables-multiplication.html',
          titre: 'Tables de multiplication',
          description: 'Les tables de 1 à 10 à consulter, puis un entraînement de 20 calculs (QCM ou réponse à taper) sur les tables de son choix.',
        },
      ],
    },
    { id: 'physique-chimie', nom: 'Physique-Chimie', couleur: '#3fb5a3', icone: '⚗️', lecons: [] },
    { id: 'svt', nom: 'Sciences Vie & Terre', couleur: '#3aa655', icone: '🌱', lecons: [] },
  ],
};

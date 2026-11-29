// Accueil : choix du profil, grille des matières de la classe, liste des leçons, suivi parent.
(function () {
  const C = window.Cours6e;
  const classes = window.COURS.classes;
  const vue = document.getElementById('vue');
  const SEUIL = 0.8; // leçon "réussie" à partir de 16/20

  function el(tag, attrs, ...enfants) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === 'class') e.className = v;
      else if (k === 'style') e.style.cssText = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v);
    }
    e.append(...enfants.filter((x) => x !== null && x !== undefined));
    return e;
  }

  // Chemin d'une leçon depuis l'accueil, et identifiant de sa note ("dossier-matiere/fichier", comme dans commun.js).
  const chemin = (m, l) => (m.dossier || m.id) + '/' + l.fichier;
  const idLecon = (m, l) => chemin(m, l).split('?')[0].split('/').slice(-2).join('/');
  const reussie = (s) => s && s.meilleur / s.sur >= SEUIL;
  const pluriel = (n, mot) => n + ' ' + mot + (n > 1 ? 's' : '');
  const de = (nom) => (/^[aeiouyéèAEIOUYÉÈ]/.test(nom) ? 'd’' : 'de ') + nom;

  // Classe affichée : celle de l'élève ; le parent choisit (choix mémorisé sur l'appareil).
  function classeCourante() {
    const profil = C.profil();
    return classes.find((c) => c.eleve === profil)
      || classes.find((c) => c.id === C.donnees('classe', 'parent'))
      || classes[0];
  }

  function entete(titre, sousTitre, retour) {
    const profil = C.profil();
    return el('header', { class: 'entete' },
      el('div', { class: 'entete-haut' },
        retour ? el('a', { href: '#/', class: 'retour' }, '← Toutes les matières') : el('span', {}, 'Cours du collège'),
        el('button', { class: 'discret', onclick: () => { C.choisirProfil(null); location.hash = '#/'; afficher(); } },
          '👤 ' + C.PROFILS[profil] + ' · changer')),
      el('h1', {}, titre),
      sousTitre ? el('p', {}, sousTitre) : null);
  }

  function vueProfil() {
    const icone = { parent: '🧑‍🏫', alexandre: '🎒', devan: '🎓' };
    vue.replaceChildren(
      el('div', { class: 'profil' },
        el('h1', {}, 'Cours du collège'),
        el('p', {}, 'Qui travaille aujourd’hui ?'),
        el('div', { class: 'profil-choix' },
          ...Object.entries(C.PROFILS).map(([id, nom]) => {
            const classe = classes.find((c) => c.eleve === id);
            return el('button', { class: 'profil-bouton', onclick: () => { C.choisirProfil(id); afficher(); } },
              el('span', { class: 'profil-icone' }, icone[id] || '🎒'), nom,
              el('small', {}, classe ? 'Classe de ' + classe.nom : 'Suivi des deux classes'));
          }))));
  }

  function vueAccueil() {
    const profil = C.profil(), classe = classeCourante();
    const scores = C.scores(profil);
    const cartes = classe.matieres.map((m) => {
      const n = m.lecons.length;
      const ok = m.lecons.filter((l) => reussie(scores[idLecon(m, l)])).length;
      return el('a', { class: 'carte', href: '#/matiere/' + m.id, style: '--c:' + m.couleur },
        el('span', { class: 'carte-icone' }, m.icone),
        el('span', { class: 'carte-nom' }, m.nom),
        el('span', { class: 'carte-info' }, n ? pluriel(n, 'leçon') + ' · ' + ok + ' réussie' + (ok > 1 ? 's' : '') : 'Bientôt'),
        n ? el('progress', { max: n, value: ok }) : null);
    });
    const choixClasse = profil === 'parent' ? el('div', { class: 'choix-classe' },
      ...classes.map((c) => el('button', {
        class: c === classe ? 'actif' : '',
        onclick: () => { C.sauver('classe', c.id); afficher(); },
      }, c.nom + ' · ' + C.PROFILS[c.eleve]))) : null;
    vue.replaceChildren(
      entete('Bonjour ' + C.PROFILS[profil] + ' !',
        profil === 'parent' ? 'Choisissez une classe, puis une matière.' : 'Classe de ' + classe.nom + ' · choisis une matière pour réviser.'),
      el('main', {},
        choixClasse,
        el('div', { class: 'grille' }, ...cartes),
        profil === 'parent' ? suiviParent(classe) : null));
  }

  function suiviParent(classe) {
    const prenom = C.PROFILS[classe.eleve], scores = C.scores(classe.eleve);
    const lignes = [];
    classe.matieres.forEach((m) => m.lecons.forEach((l) => {
      const s = scores[idLecon(m, l)];
      lignes.push(el('tr', {},
        el('td', {}, m.nom),
        el('td', {}, l.titre),
        el('td', { class: s ? (reussie(s) ? 'bon' : 'faible') : '' }, s ? s.meilleur + ' / ' + s.sur : '—'),
        el('td', {}, s ? s.dernier + ' / ' + s.sur : '—'),
        el('td', {}, s ? String(s.essais) : '0'),
        el('td', {}, s ? new Date(s.date).toLocaleDateString('fr-FR') : '—')));
    }));
    return el('section', { class: 'bloc' },
      el('h2', {}, 'Suivi ' + de(prenom) + ' · ' + classe.nom),
      el('p', { class: 'aide' }, 'Notes des QCM faits par ' + prenom + ' sur cet appareil (elles ne sont pas partagées entre les appareils).'),
      lignes.length
        ? el('div', { class: 'defile' },
          el('table', {},
            el('thead', {}, el('tr', {}, ...['Matière', 'Leçon', 'Meilleure note', 'Dernière note', 'Essais', 'Dernier essai'].map((t) => el('th', {}, t)))),
            el('tbody', {}, ...lignes)))
        : el('p', { class: 'vide' }, 'Pas encore de leçon dans cette classe.'),
      lignes.length ? el('button', {
        class: 'discret sombre',
        onclick: () => { if (confirm('Effacer toutes les notes ' + de(prenom) + ' sur cet appareil ?')) { C.effacerScores(classe.eleve); afficher(); } },
      }, 'Effacer les notes') : null);
  }

  function vueMatiere(m, classe) {
    const scores = C.scores(C.profil());
    const lecons = m.lecons.map((l, i) => {
      const s = scores[idLecon(m, l)];
      return el('a', { class: 'lecon', href: chemin(m, l) },
        el('span', { class: 'lecon-num' }, String(i + 1)),
        el('span', { class: 'lecon-texte' },
          el('strong', {}, l.titre),
          l.description ? el('span', {}, l.description) : null),
        el('span', { class: 'note ' + (s ? (reussie(s) ? 'bon' : 'faible') : '') },
          s ? s.meilleur + ' / ' + s.sur : 'À faire'));
    });
    vue.replaceChildren(
      el('div', { style: '--c:' + m.couleur, class: 'page-matiere' },
        entete(m.icone + ' ' + m.nom, classe.nom + ' · ' + pluriel(m.lecons.length, 'leçon'), true),
        el('main', {},
          lecons.length
            ? el('div', { class: 'lecons' }, ...lecons)
            : el('p', { class: 'vide' }, 'Pas encore de leçon dans cette matière. Elles arrivent bientôt !'))));
  }

  function afficher() {
    if (!C.profil()) { vueProfil(); return; }
    const r = location.hash.match(/^#\/matiere\/(.+)$/);
    const id = r && decodeURIComponent(r[1]);
    // Un élève ne voit que les matières de sa classe ; le parent peut ouvrir celles des deux.
    const visibles = C.profil() === 'parent' ? classes : [classeCourante()];
    const classe = id && visibles.find((c) => c.matieres.some((x) => x.id === id));
    if (classe) {
      if (C.profil() === 'parent' && classe !== classeCourante()) C.sauver('classe', classe.id);
      vueMatiere(classe.matieres.find((x) => x.id === id), classe);
    } else vueAccueil();
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', afficher);
  window.addEventListener('pageshow', afficher); // rafraîchit les notes au retour d'une leçon
})();

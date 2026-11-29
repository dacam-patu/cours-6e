// Accueil : choix du profil, grille des matières, liste des leçons, suivi parent.
(function () {
  const C = window.Cours6e;
  const matieres = window.COURS.matieres;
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

  const idLecon = (m, l) => m.id + '/' + l.fichier;
  const reussie = (s) => s && s.meilleur / s.sur >= SEUIL;
  const pluriel = (n, mot) => n + ' ' + mot + (n > 1 ? 's' : '');

  function entete(titre, sousTitre, retour) {
    const profil = C.profil();
    return el('header', { class: 'entete' },
      el('div', { class: 'entete-haut' },
        retour ? el('a', { href: '#/', class: 'retour' }, '← Toutes les matières') : el('span', {}, 'Cours de 6e'),
        el('button', { class: 'discret', onclick: () => { C.choisirProfil(null); afficher(); } },
          '👤 ' + C.PROFILS[profil] + ' · changer')),
      el('h1', {}, titre),
      sousTitre ? el('p', {}, sousTitre) : null);
  }

  function vueProfil() {
    vue.replaceChildren(
      el('div', { class: 'profil' },
        el('h1', {}, 'Cours de 6e'),
        el('p', {}, 'Qui travaille aujourd’hui ?'),
        el('div', { class: 'profil-choix' },
          ...Object.entries(C.PROFILS).map(([id, nom]) =>
            el('button', { class: 'profil-bouton', onclick: () => { C.choisirProfil(id); afficher(); } },
              el('span', { class: 'profil-icone' }, id === 'parent' ? '🧑‍🏫' : '🎒'), nom)))));
  }

  function vueAccueil() {
    const profil = C.profil();
    const scores = C.scores(profil);
    const cartes = matieres.map((m) => {
      const n = m.lecons.length;
      const ok = m.lecons.filter((l) => reussie(scores[idLecon(m, l)])).length;
      return el('a', { class: 'carte', href: '#/matiere/' + m.id, style: '--c:' + m.couleur },
        el('span', { class: 'carte-icone' }, m.icone),
        el('span', { class: 'carte-nom' }, m.nom),
        el('span', { class: 'carte-info' }, n ? pluriel(n, 'leçon') + ' · ' + ok + ' réussie' + (ok > 1 ? 's' : '') : 'Bientôt'),
        n ? el('progress', { max: n, value: ok }) : null);
    });
    vue.replaceChildren(
      entete('Bonjour ' + C.PROFILS[profil] + ' !', 'Choisis une matière pour réviser.'),
      el('main', {},
        el('div', { class: 'grille' }, ...cartes),
        profil === 'parent' ? suiviParent() : null));
  }

  function suiviParent() {
    const scores = C.scores('alexandre');
    const lignes = [];
    matieres.forEach((m) => m.lecons.forEach((l) => {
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
      el('h2', {}, 'Suivi d’Alexandre'),
      el('p', { class: 'aide' }, 'Notes des QCM faits par Alexandre sur cet appareil (elles ne sont pas partagées entre l’iPad et l’ordinateur).'),
      el('div', { class: 'defile' },
        el('table', {},
          el('thead', {}, el('tr', {}, ...['Matière', 'Leçon', 'Meilleure note', 'Dernière note', 'Essais', 'Dernier essai'].map((t) => el('th', {}, t)))),
          el('tbody', {}, ...lignes))),
      el('button', {
        class: 'discret sombre',
        onclick: () => { if (confirm('Effacer toutes les notes d’Alexandre sur cet appareil ?')) { C.effacerScores('alexandre'); afficher(); } },
      }, 'Effacer les notes'));
  }

  function vueMatiere(m) {
    const scores = C.scores(C.profil());
    const lecons = m.lecons.map((l, i) => {
      const s = scores[idLecon(m, l)];
      return el('a', { class: 'lecon', href: m.id + '/' + l.fichier },
        el('span', { class: 'lecon-num' }, String(i + 1)),
        el('span', { class: 'lecon-texte' },
          el('strong', {}, l.titre),
          l.description ? el('span', {}, l.description) : null),
        el('span', { class: 'note ' + (s ? (reussie(s) ? 'bon' : 'faible') : '') },
          s ? s.meilleur + ' / ' + s.sur : 'À faire'));
    });
    vue.replaceChildren(
      el('div', { style: '--c:' + m.couleur, class: 'page-matiere' },
        entete(m.icone + ' ' + m.nom, pluriel(m.lecons.length, 'leçon'), true),
        el('main', {},
          lecons.length
            ? el('div', { class: 'lecons' }, ...lecons)
            : el('p', { class: 'vide' }, 'Pas encore de leçon dans cette matière. Elles arrivent bientôt !'))));
  }

  function afficher() {
    if (!C.profil()) { vueProfil(); return; }
    const r = location.hash.match(/^#\/matiere\/(.+)$/);
    const m = r && matieres.find((x) => x.id === decodeURIComponent(r[1]));
    if (m) vueMatiere(m); else vueAccueil();
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', afficher);
  window.addEventListener('pageshow', afficher); // rafraîchit les notes au retour d'une leçon
})();

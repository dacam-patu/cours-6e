// Moteur commun des matières à chapitres (physique-chimie, anglais…).
// <body data-matiere="anglais" data-nom="Anglais" …> : identifiant et nom de la matière (physique-chimie par défaut).
// <body data-ch="ch1"> : cours, mémo, QCM, exercices du chapitre.
// <body data-ch="ch1,ch2,ch3"> : révision générale (QCM mélangé + fiches mémo).
// Le contenu vient de donnees/*.js (window.LECONS.chapitres, ou window.PC.chapitres en physique-chimie).
(function () {
  const C = window.Cours6e, P = window.LECONS || window.PC;
  const CLE = document.body.dataset.matiere || 'physique-chimie', NOM = document.body.dataset.nom || 'Physique-Chimie';
  const profil = C.profil() || 'alexandre';
  const apercu = profil === 'parent'; // le parent voit la progression de l'élève ; ses réponses ne la modifient pas
  const eleve = apercu ? (document.body.dataset.eleve || 'alexandre') : profil; // <body data-eleve="devan"> pour une leçon de 3e
  const etat = Object.assign({ q: {}, comp: {} }, C.donnees(CLE, eleve) || {});
  const chs = document.body.dataset.ch.split(',');
  const racine = document.getElementById('page');

  function melange(a) {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function el(tag, attrs, ...enfants) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === 'class') e.className = v;
      else if (k === 'html') e.innerHTML = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v);
    }
    e.append(...enfants.filter((x) => x !== null && x !== undefined && x !== false));
    return e;
  }
  const sauver = () => { if (!apercu) C.sauver(CLE, etat); };
  const nbEtoiles = (ratio) => (ratio >= 0.85 ? 3 : ratio >= 0.7 ? 2 : ratio >= 0.5 ? 1 : 0);
  const etoiles = (n) => el('span', { class: 'etoiles' }, ...[0, 1, 2].map((i) => el('span', { class: i < n ? '' : 'off' }, '⭐')));

  // ---------- Questions : les ratées reviennent en premier, les sues de moins en moins souvent ----------
  const Q = {};
  chs.forEach((k) => {
    Q[k] = P.chapitres[k].questions.map((q, i) => ({ id: k + '-' + i, ch: k, q: q[0], bonne: q[1], faux: q[2], exp: q[3] }));
  });
  const priorite = (q) => { const s = etat.q[q.id]; return !s ? 1 : s.s === 0 ? 0 : 1 + s.s; };
  function choisir(n) {
    const listes = chs.map((k) => melange(Q[k]).sort((a, b) => priorite(a) - priorite(b)));
    const tirage = [];
    for (let tour = 0; tirage.length < n && listes.some((l) => l.length > tour); tour++) {
      listes.forEach((l) => { if (l[tour] && tirage.length < n) tirage.push(l[tour]); });
    }
    return melange(tirage);
  }
  function noter(q, ok) {
    if (apercu) return;
    const s = etat.q[q.id] || { n: 0, s: 0 };
    etat.q[q.id] = { n: s.n + 1, s: ok ? s.s + 1 : 0 };
    sauver();
  }

  function qcm(zone, n) {
    let qs, i, bons, rates;
    function debut() {
      qs = choisir(n).map((q) => ({ ...q, textes: [q.bonne, ...q.faux], ordre: melange([0, 1, 2, 3]) }));
      i = 0; bons = 0; rates = [];
      question();
    }
    function question() {
      zone.replaceChildren();
      if (i === qs.length) { bilan(); return; }
      const q = qs[i], retour = el('div', {});
      const boutons = q.ordre.map((k) => el('button', { class: 'option', html: q.textes[k], onclick: (ev) => repondre(k, ev.currentTarget) }));
      function repondre(k, bouton) {
        const ok = k === 0;
        boutons.forEach((b, j) => { b.disabled = true; if (q.ordre[j] === 0) b.classList.add('juste'); });
        if (ok) bons++; else { bouton.classList.add('faux'); rates.push(q); }
        noter(q, ok);
        retour.append(
          el('p', { class: ok ? 'bon' : 'faible', html: (ok ? '✓ Bravo ! ' : '✗ Pas tout à fait. ') + (q.exp || '') }),
          el('button', { onclick: () => { i++; question(); } }, i === qs.length - 1 ? 'Voir mon résultat' : 'Question suivante'));
      }
      zone.append(el('progress', { max: qs.length, value: i }), el('p', { class: 'compteur' }, 'Question ' + (i + 1) + ' / ' + qs.length),
        el('div', { class: 'enonce', html: q.q }), ...boutons, retour);
    }
    function bilan() {
      const tot = qs.length, ratio = bons / tot;
      C.enregistrerScore(bons, tot);
      zone.append(
        el('p', { class: 'note-finale ' + (ratio >= 0.7 ? 'bon' : 'faible') }, bons + ' / ' + tot),
        el('p', {}, 'Soit ' + Math.round(ratio * 20) + ' / 20. ', etoiles(nbEtoiles(ratio))),
        el('p', {}, ratio >= 0.85 ? 'Excellent, c’est maîtrisé !' : ratio >= 0.7 ? 'Bien joué ! Regarde tes erreurs ci-dessous.'
          : 'Relis le cours et tes erreurs, puis refais une série : les questions ratées reviendront.'));
      if (chs.length > 1) {
        zone.append(el('div', { class: 'defile' }, el('table', {},
          el('tr', {}, el('th', {}, 'Chapitre'), el('th', {}, 'Réussite')),
          ...chs.filter((k) => qs.some((q) => q.ch === k)).map((k) => {
            const t = qs.filter((q) => q.ch === k).length, ko = rates.filter((q) => q.ch === k).length;
            return el('tr', {}, el('td', {}, P.chapitres[k].titre), el('td', { class: ko > t / 3 ? 'faible' : 'bon' }, (t - ko) + ' / ' + t));
          }))));
      }
      if (rates.length) {
        zone.append(el('h3', {}, 'Mes erreurs à revoir'), ...rates.map((q) => el('details', { open: '' },
          el('summary', { html: q.q }), el('p', { html: 'Bonne réponse : <b>' + q.bonne + '</b>' + (q.exp ? ' — ' + q.exp : '') }))));
      }
      zone.append(el('button', { class: 'secondaire', onclick: debut }, 'Refaire une série'));
    }
    debut();
  }

  // ---------- Page ----------
  const titreCh = (k) => P.chapitres[k].numero + ' – ' + P.chapitres[k].titre;
  const sections = [];
  const ajouter = (id, nav, ...contenu) => sections.push({ nav, noeud: el('section', { id }, ...contenu) });
  const zoneQcm = (n) => { const z = el('div', {}); qcm(z, n); return z; };
  const memo = (k, ouvert) => el('details', ouvert ? { open: '' } : {},
    el('summary', {}, titreCh(k)), el('ul', {}, ...P.chapitres[k].memo.map((m) => el('li', { html: m }))));
  const imprimer = () => el('button', { class: 'secondaire', onclick: () => window.print() }, 'Imprimer la fiche');
  let titre, sousTitre;

  if (chs.length === 1) {
    const k = chs[0], D = P.chapitres[k];
    titre = D.titre; sousTitre = D.numero + ' · cours, QCM et exercices';
    ajouter('cours', 'Cours', el('h2', {}, 'Je révise le cours'), el('div', { html: D.cours }));
    ajouter('memo', 'Mémo', el('h2', {}, 'L’essentiel à retenir'),
      el('p', {}, 'Cache la fiche, essaie de tout redire à voix haute, puis vérifie.'), memo(k, true));
    ajouter('qcm', 'QCM', el('h2', {}, 'Je teste mes connaissances'),
      el('p', {}, '15 questions tirées au hasard. Tu vois tout de suite si ta réponse est juste, avec une explication.'), zoneQcm(15));
    ajouter('exercices', 'Exercices', el('h2', {}, 'Je m’entraîne sur papier'),
      el('p', {}, 'Réponds sur ton cahier avec des phrases. Regarde la correction seulement après avoir cherché.'),
      ...D.exercices.flatMap((x, i) => [
        el('h3', {}, 'Exercice ' + (i + 1) + ' – ' + x.t),
        el('div', { html: x.e }),
        el('details', {}, el('summary', {}, 'Voir la correction'), el('div', { html: x.c })),
      ]));
    ajouter('bilan', 'Bilan', el('h2', {}, 'Mon bilan'), el('p', {}, 'Coche ce que tu sais faire sans aide :'),
      ...D.competences.map((c, i) => {
        const id = k + '-' + i, cc = el('input', { type: 'checkbox' });
        cc.checked = !!etat.comp[id];
        cc.addEventListener('change', () => { etat.comp[id] = cc.checked; sauver(); });
        return el('label', { class: 'case' }, cc, c);
      }),
      imprimer());
  } else {
    titre = 'Révision générale'; sousTitre = chs.map((k) => P.chapitres[k].numero).join(', ') + ' · QCM mélangé et fiches mémo';
    ajouter('qcm', 'QCM', el('h2', {}, 'QCM sur tous les chapitres'),
      el('p', {}, '20 questions, sans regarder le cours. Celles que tu avais ratées reviennent en priorité.'), zoneQcm(20));
    ajouter('memo', 'Mémos', el('h2', {}, 'Les fiches mémo'),
      el('p', {}, 'Après le QCM, relis la fiche des chapitres où tu as fait le plus d’erreurs.'), ...chs.map((k) => memo(k, false)), imprimer());
  }

  racine.replaceChildren(
    el('div', { class: 'barre' }, el('a', { href: '../index.html#/matiere/' + CLE }, '← ' + NOM), el('span', {}, '👤 ' + C.PROFILS[profil])),
    el('header', { class: 'entete' }, el('small', {}, NOM.toUpperCase() + ' • 6e'), el('h1', {}, titre), el('p', {}, sousTitre)),
    el('main', {},
      apercu && el('p', { class: 'apercu' }, 'Mode parent : vos réponses ne modifient pas la progression ' + (/^[aeiouy]/i.test(C.PROFILS[eleve]) ? 'd’' : 'de ') + C.PROFILS[eleve] + ' (questions à revoir, compétences cochées).'),
      el('nav', { class: 'ancres' }, ...sections.map((s) => el('a', { href: '#' + s.noeud.id }, s.nav))),
      ...sections.map((s) => s.noeud)));
  document.title = titre + ' – ' + NOM + ' 6e';

  // Schémas interactifs (ex. test de conductivité) : un bouton place l'objet, la lampe réagit.
  // Prononciation : tout élément avec data-dire est lu à voix haute en anglais quand on le touche.
  function dire(texte) {
    if (!window.speechSynthesis) return;
    const u = new SpeechSynthesisUtterance(texte);
    u.lang = 'en-GB'; u.rate = 0.85;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }
  racine.addEventListener('click', (ev) => {
    const m = ev.target.closest('[data-dire]');
    if (m) { dire(m.dataset.dire || m.textContent); return; }
    // Schémas à choix (ex. carte du Royaume-Uni) : le bouton change l'état du schéma et le texte affiché.
    const v = ev.target.closest('.choisir [data-val]');
    if (v) {
      const z = v.closest('.choisir');
      z.dataset.etat = v.dataset.val;
      z.querySelectorAll('[data-val]').forEach((x) => x.classList.toggle('actif', x === v));
      if (v.dataset.msg) z.querySelector('.resultat').innerHTML = v.dataset.msg;
      return;
    }
    const b = ev.target.closest('.anim [data-on]');
    if (!b) return;
    const a = b.closest('.anim');
    a.dataset.etat = b.dataset.on === '1' ? 'on' : 'off';
    a.querySelectorAll('[data-on]').forEach((x) => x.classList.toggle('actif', x === b));
    a.querySelector('.echantillon').classList.add('pose');
    a.querySelector('.resultat').innerHTML = b.dataset.msg;
  });
})();

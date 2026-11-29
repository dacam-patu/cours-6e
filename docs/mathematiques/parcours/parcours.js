// Moteur du parcours de révision : tableau de bord (index.html) et séances (seance.html?j=N).
// Le contenu vient de donnees/*.js (window.PARCOURS).
(function () {
  const C = window.Cours6e, P = window.PARCOURS, CLE = 'parcours-maths';
  const profil = C.profil() || 'alexandre';
  const apercu = profil === 'parent'; // le parent voit la progression d'Alexandre, sans rien enregistrer
  const etat = Object.assign({ q: {}, jours: {}, comp: {} }, C.donnees(CLE, apercu ? 'alexandre' : profil) || {});
  const params = new URLSearchParams(location.search);
  const racine = document.getElementById('page');

  // ---------- Outils ----------
  const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const AUJ = params.get('date') || iso(new Date()); // ?date=2026-12-03 pour tester un autre jour
  const dateLongue = (s) => new Date(s + 'T12:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  const suite = params.get('date') ? '&date=' + AUJ : '';

  function melange(a) {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  // Mise en forme : {ABC} = angle avec chapeau, 7//10 = fraction, "<" isolé protégé.
  function fmt(s) {
    return String(s)
      .replace(/<(?![a-zA-Z\/!])/g, '&lt;')
      .replace(/\{([^}]+)\}/g, '<span class="ang">$1</span>')
      .replace(/([0-9a-zA-Z…]+)\/\/([0-9a-zA-Z…]+)/g, '<span class="fr"><span>$1</span><span>$2</span></span>');
  }
  function el(tag, attrs, ...enfants) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === 'class') e.className = v;
      else if (k === 'html') e.innerHTML = fmt(v);
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v);
    }
    e.append(...enfants.filter((x) => x !== null && x !== undefined && x !== false));
    return e;
  }
  // Demi-droites graduées : <svg class="axe" data-axe="0,2" data-points="4:A;13:B"></svg> (positions en dixièmes)
  function axes(zone) {
    zone.querySelectorAll('svg[data-axe]').forEach((s) => {
      const [debut, fin] = s.dataset.axe.split(',').map(Number), n = (fin - debut) * 10, pas = 580 / n;
      let h = '<path d="M20 50 H625 l-9 -5 m9 5 l-9 5" class="t fin"/>';
      for (let j = 0; j <= n; j++) {
        const x = 20 + j * pas;
        h += `<line x1="${x}" x2="${x}" y1="${j % 10 ? 45 : 39}" y2="${j % 10 ? 55 : 61}" class="t fin"/>`;
        if (j % 10 === 0) h += `<text x="${x}" y="80" text-anchor="middle">${debut + j / 10}</text>`;
      }
      (s.dataset.points || '').split(';').filter(Boolean).forEach((p) => {
        const [j, nom] = p.split(':'), x = 20 + j * pas;
        h += `<circle cx="${x}" cy="50" r="5" fill="#16836b"/><text x="${x}" y="27" text-anchor="middle" style="fill:#16836b">${nom}</text>`;
      });
      s.setAttribute('viewBox', '0 0 640 95');
      s.innerHTML = h;
    });
  }

  // ---------- Progression ----------
  const nbFaits = () => P.planning.filter((j) => etat.jours[j.j]).length;
  function sauver() {
    if (apercu) return;
    C.sauver(CLE, etat);
    C.definirScore('mathematiques/parcours/index.html', nbFaits(), P.planning.length);
  }
  const nbEtoiles = (ratio) => (ratio >= 0.85 ? 3 : ratio >= 0.7 ? 2 : ratio >= 0.5 ? 1 : 0);
  const etoiles = (n) => el('span', { class: 'etoiles' }, ...[0, 1, 2].map((i) => el('span', { class: i < n ? '' : 'off' }, '⭐')));
  function finJour(J, note, sur) {
    if (apercu) return;
    const avant = etat.jours[J.j];
    if (!avant || note / sur >= avant.note / avant.sur) etat.jours[J.j] = { note, sur, date: avant ? avant.date : iso(new Date()) };
    sauver();
  }

  // ---------- Questions et répétition espacée ----------
  const Q = {};
  P.ordre.forEach((k) => {
    Q[k] = P.chapitres[k].questions.map((q, i) => ({ id: k + '-' + i, ch: k, q: q[0], bonne: q[1], faux: q[2], exp: q[3] }));
  });
  // Priorité : 0 = ratée la dernière fois, 1 = jamais vue, puis de moins en moins souvent si elle est sue.
  const priorite = (q) => { const s = etat.q[q.id]; return !s ? 1 : s.s === 0 ? 0 : 1 + s.s; };
  function choisir(chapitres, n) {
    const listes = chapitres.map((k) => melange(Q[k]).sort((a, b) => priorite(a) - priorite(b)));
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
  const maitrise = (k) => Q[k].filter((q) => etat.q[q.id] && etat.q[q.id].s > 0).length / Q[k].length;

  function qcm(zone, tirage, fin) {
    let qs, i, bons, rates;
    function debut() {
      qs = tirage().map((q) => ({ ...q, textes: [q.bonne, ...q.faux], ordre: melange([0, 1, 2, 3]) }));
      i = 0; bons = 0; rates = [];
      question();
    }
    function question() {
      zone.replaceChildren();
      if (!qs.length) { zone.append(el('p', {}, 'Pas de question pour le moment.')); return; }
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
        el('h3', { html: q.q }), ...boutons, retour);
      axes(zone);
    }
    function bilan() {
      const n = qs.length, ratio = bons / n;
      if (fin) fin(bons, n);
      zone.append(
        el('p', { class: 'note-finale ' + (ratio >= 0.7 ? 'bon' : 'faible') }, bons + ' / ' + n),
        el('p', {}, 'Soit ' + Math.round(ratio * 20) + ' / 20. ', etoiles(nbEtoiles(ratio))),
        el('p', {}, ratio >= 0.85 ? 'Excellent, c’est maîtrisé !' : ratio >= 0.7 ? 'Bien joué ! Regarde tes erreurs ci-dessous.'
          : 'Relis le cours et tes erreurs, puis refais une série : les questions ratées reviendront.'));
      const chs = [...new Set(qs.map((q) => q.ch))];
      if (chs.length > 1) {
        zone.append(el('div', { class: 'defile' }, el('table', {},
          el('tr', {}, el('th', {}, 'Chapitre'), el('th', {}, 'Réussite')),
          ...chs.map((k) => {
            const tot = qs.filter((q) => q.ch === k).length, ko = rates.filter((q) => q.ch === k).length;
            return el('tr', {}, el('td', {}, P.chapitres[k].titre), el('td', { class: ko > tot / 3 ? 'faible' : 'bon' }, (tot - ko) + ' / ' + tot));
          }))));
      }
      if (rates.length) {
        zone.append(el('h3', {}, 'Mes erreurs à revoir'), ...rates.map((q) => el('details', { open: '' },
          el('summary', { html: q.q }), el('p', { html: 'Bonne réponse : <b>' + q.bonne + '</b>' + (q.exp ? ' — ' + q.exp : '') }))));
      }
      zone.append(el('button', { class: 'secondaire', onclick: debut }, 'Refaire une série'));
      axes(zone);
    }
    debut();
  }

  // ---------- Éléments communs ----------
  function barre(lien, texte) {
    return el('div', { class: 'barre' }, el('a', { href: lien }, '← ' + texte), el('span', {}, '👤 ' + C.PROFILS[profil]));
  }
  const bandeauApercu = () => apercu && el('p', { class: 'apercu' },
    'Mode parent : vous voyez la progression d’Alexandre sur cet appareil. Vos réponses aux QCM ne sont pas enregistrées.');

  // ---------- Tableau de bord ----------
  function tableauDeBord() {
    const pl = P.planning, dernier = pl[pl.length - 1];
    const duJour = AUJ <= pl[0].date ? pl[0] : pl.find((j) => j.date === AUJ);
    const reste = Math.round((new Date(P.dateDevoir + 'T12:00') - new Date(AUJ + 'T12:00')) / 864e5);
    let idx = pl.findIndex((j) => j.date === AUJ), serie = 0;
    if (idx < 0) idx = AUJ > dernier.date ? pl.length - 1 : -1;
    if (idx >= 0 && !etat.jours[pl[idx].j]) idx--;
    for (; idx >= 0 && etat.jours[pl[idx].j]; idx--) serie++;
    const totalEtoiles = pl.reduce((t, j) => t + (etat.jours[j.j] ? nbEtoiles(etat.jours[j.j].note / etat.jours[j.j].sur) : 0), 0);
    const retard = pl.filter((j) => j.date < AUJ && !etat.jours[j.j]);

    let carte;
    if (reste < 0) carte = el('section', { class: 'du-jour' }, el('h2', {}, 'Le devoir est passé'), el('p', {}, 'Tu peux toujours refaire les séances pour t’entraîner.'));
    else if (reste === 0) carte = el('section', { class: 'du-jour' }, el('h2', {}, 'C’est le jour du devoir !'), el('p', {}, 'Tu es prêt. Respire, lis bien chaque consigne et vérifie tes calculs. Bon courage !'));
    else if (duJour && etat.jours[duJour.j]) {
      carte = el('section', { class: 'du-jour' }, el('h2', {}, '✓ Séance du jour terminée'),
        el('p', {}, 'Bravo ! Reviens demain pour la suite.' + (retard.length ? ' En attendant, tu peux rattraper une séance en retard ci-dessous.' : '')),
        el('a', { class: 'bouton secondaire', href: 'seance.html?j=' + duJour.j + suite }, 'Revoir la séance'));
    } else if (duJour) {
      carte = el('section', { class: 'du-jour' }, el('h2', {}, 'Séance du jour — Jour ' + duJour.j),
        el('p', {}, el('b', {}, duJour.titre), ' · ' + duJour.duree),
        el('a', { class: 'bouton grand', href: 'seance.html?j=' + duJour.j + suite }, 'Commencer ▶'));
    }

    racine.replaceChildren(
      barre('../../index.html#/matiere/mathematiques', 'Mathématiques'),
      el('header', { class: 'entete' },
        el('small', {}, 'PARCOURS DE RÉVISION • MATHS 6e'),
        el('h1', {}, 'Objectif : devoir du 15 décembre'),
        el('p', {}, 'Chapitres 1 à 6 · une séance par jour, du 29 novembre au 14 décembre'),
        el('div', { class: 'chiffres' },
          el('div', { class: 'chiffre' }, el('b', {}, reste > 0 ? 'J-' + reste : reste === 0 ? 'Jour J' : 'Terminé'), 'avant le devoir'),
          el('div', { class: 'chiffre' }, el('b', {}, nbFaits() + ' / ' + pl.length), 'séances faites'),
          el('div', { class: 'chiffre' }, el('b', {}, '🔥 ' + serie), serie > 1 ? 'jours d’affilée' : 'jour d’affilée'),
          el('div', { class: 'chiffre' }, el('b', {}, '⭐ ' + totalEtoiles), 'étoiles sur ' + pl.length * 3))),
      el('main', {},
        bandeauApercu(),
        carte,
        el('section', {}, el('h2', {}, 'Ma maîtrise par chapitre'),
          el('p', { class: 'compteur' }, 'Part des questions réussies la dernière fois que tu les as vues.'),
          el('div', { class: 'maitrise' }, ...P.ordre.flatMap((k) => {
            const m = Math.round(maitrise(k) * 100);
            return [el('span', {}, P.chapitres[k].court), el('progress', { max: 100, value: m }), el('b', {}, m + ' %')];
          }))),
        el('section', {}, el('h2', {}, 'Mon planning'),
          el('div', { class: 'jours' }, ...pl.map((j) => {
            const f = etat.jours[j.j], auj = duJour && duJour.j === j.j && reste > 0;
            const classe = f ? 'fait' : auj ? 'auj' : j.date < AUJ ? 'retard' : '';
            return el('a', { class: 'jour ' + classe, href: 'seance.html?j=' + j.j + suite },
              el('span', { class: 'jour-num' }, String(j.j)),
              el('span', { class: 'jour-texte' }, el('strong', {}, j.titre), el('span', {}, dateLongue(j.date) + ' · ' + j.duree)),
              el('span', { class: 'jour-etat' }, f ? el('span', {}, '✓ ' + f.note + ' / ' + f.sur + ' ', etoiles(nbEtoiles(f.note / f.sur)))
                : auj ? 'Aujourd’hui' : j.date < AUJ ? 'À rattraper' : 'À venir'));
          }))),
        !apercu && el('p', { class: 'compteur' }, 'Ta progression est enregistrée sur cet appareil.')));
    racine.querySelectorAll('.jour-etat .etoiles').forEach((e) => { e.style.fontSize = '15px'; e.style.letterSpacing = '0'; });
  }

  // ---------- Séance ----------
  function seance() {
    const J = P.planning.find((x) => x.j === Number(params.get('j')));
    if (!J) { location.replace('index.html'); return; }
    const chs = J.chapitres, sections = [];
    const ajouter = (id, nav, ...contenu) => sections.push({ nav, noeud: el('section', { id }, ...contenu) });
    const titreCh = (k) => P.chapitres[k].numero + ' – ' + P.chapitres[k].titre;
    const statut = el('p', { class: 'bon' });
    const majStatut = () => {
      const f = etat.jours[J.j];
      statut.textContent = f ? '✓ Séance validée : ' + f.note + ' / ' + f.sur : '';
    };
    const zoneQcm = (tirage, principal) => {
      const z = el('div', {});
      qcm(z, tirage, principal ? (b, n) => { finJour(J, b, n); majStatut(); } : null);
      return z;
    };
    const exercices = (liste) => liste.flatMap((x, i) => [
      el('h3', {}, 'Exercice ' + (i + 1) + ' – ' + x.t, x.bonus && el('span', { class: 'bonus' }, 'Bonus'), x.pts && el('span', { class: 'points' }, ' (' + x.pts + ' pts)')),
      el('div', { html: x.e }),
      el('details', {}, el('summary', {}, 'Voir la correction'), el('div', { html: x.c })),
    ]);
    const memo = (k, ouvert) => el('details', ouvert ? { open: '' } : {},
      el('summary', {}, titreCh(k)),
      el('ul', {}, ...P.chapitres[k].memo.map((m) => el('li', { html: m }))),
      el('details', {}, el('summary', {}, 'Revoir le cours complet'), el('div', { html: P.chapitres[k].cours })));
    const vus = P.planning.filter((x) => x.j < J.j && x.type === 'decouverte').flatMap((x) => x.chapitres);

    if (J.type === 'decouverte') {
      if (vus.length) {
        ajouter('rappel', 'Rappel', el('h2', {}, 'Rappel express'),
          el('p', {}, '5 questions sur les chapitres déjà vus, pour ne rien oublier. Réponds de mémoire, sans regarder le cours !'),
          zoneQcm(() => choisir(vus, 5), false));
      }
      chs.forEach((k) => ajouter('cours', 'Cours', el('h2', {}, 'Je révise le cours'), el('div', { html: P.chapitres[k].cours })));
      ajouter('qcm', 'QCM', el('h2', {}, 'Je teste mes connaissances'),
        el('p', {}, '15 questions. Tu vois tout de suite si ta réponse est juste, avec une explication.'),
        zoneQcm(() => choisir(chs, 15), true));
      ajouter('papier', 'Exercices', el('h2', {}, 'Je m’entraîne sur papier'),
        el('p', {}, 'Prends ton cahier et ton matériel de géométrie. Regarde la correction seulement après avoir cherché.'),
        ...exercices(chs.flatMap((k) => P.chapitres[k].exercicesA)));
    } else if (J.type === 'consolidation') {
      ajouter('memo', 'Mémo', el('h2', {}, 'L’essentiel à retenir'),
        el('p', {}, 'Cache la fiche, essaie de tout redire à voix haute, puis vérifie.'), ...chs.map((k) => memo(k, true)));
      ajouter('qcm', 'QCM', el('h2', {}, 'QCM de consolidation'),
        el('p', {}, '20 questions. Celles que tu avais ratées reviennent en priorité.'),
        zoneQcm(() => choisir(chs, 20), true));
      ajouter('papier', 'Exercices', el('h2', {}, 'Nouveaux exercices sur papier'),
        ...exercices(chs.flatMap((k) => P.chapitres[k].exercicesB)));
    } else if (J.type === 'test') {
      ajouter('qcm', 'Test', el('h2', {}, 'Test général des six chapitres'),
        el('p', {}, '32 questions, sans regarder le cours. À la fin, tu verras tes résultats chapitre par chapitre.'),
        zoneQcm(() => choisir(P.ordre, 32), true));
      ajouter('memo', 'Mémos', el('h2', {}, 'Les fiches mémo'),
        el('p', {}, 'Après le test, relis la fiche des chapitres où tu as fait le plus d’erreurs.'), ...P.ordre.map((k) => memo(k, false)));
    } else if (J.type === 'devoir') {
      const D = P.devoirs[J.devoir];
      if (J.remediation) {
        ajouter('remediation', 'Remédiation', el('h2', {}, 'Je corrige mes points faibles'),
          el('p', {}, '12 questions choisies parmi celles que tu as ratées ces derniers jours.'),
          zoneQcm(() => choisir(P.ordre, 12), false));
      }
      ajouter('sujet', 'Sujet', el('h2', {}, D.titre),
        el('div', { class: 'retenir', html: '<p><b>Conditions du vrai devoir :</b> ' + D.duree + ', sur une copie, sans le cours, calculatrice interdite. ' +
          'Matériel : règle, équerre, compas, rapporteur, crayon. Lance un minuteur et ne regarde les corrections qu’à la fin.</p>' }),
        ...D.exercices.flatMap((x, i) => [el('h3', {}, 'Exercice ' + (i + 1) + ' – ' + x.t, el('span', { class: 'points' }, ' (' + x.pts + ' pts)')), el('div', { html: x.e })]));
      const saisie = el('input', { type: 'number', min: '0', max: '20', step: '0.5', inputmode: 'decimal' });
      ajouter('correction', 'Correction', el('h2', {}, 'Correction et barème'),
        el('p', {}, 'Corrige ta copie au stylo vert avec un parent, compte tes points, puis note ton résultat.'),
        ...D.exercices.map((x, i) => el('details', {}, el('summary', {}, 'Correction de l’exercice ' + (i + 1) + ' (' + x.pts + ' pts)'), el('div', { html: x.c }))),
        el('h3', {}, 'Ma note sur 20'), saisie,
        el('button', { onclick: () => {
          const v = parseFloat(String(saisie.value).replace(',', '.'));
          if (v >= 0 && v <= 20) { finJour(J, v, 20); majStatut(); } else alert('Écris une note entre 0 et 20.');
        } }, 'Enregistrer ma note'));
    } else if (J.type === 'leger') {
      ajouter('memo', 'Mémos', el('h2', {}, 'Je relis mes fiches mémo'),
        el('p', {}, 'Dernière relecture, tranquillement. Ouvre chaque chapitre et redis l’essentiel à voix haute.'), ...P.ordre.map((k) => memo(k, false)));
      ajouter('qcm', 'Flash', el('h2', {}, 'QCM flash'), el('p', {}, '10 questions rapides pour te rassurer.'), zoneQcm(() => choisir(P.ordre, 10), true));
      ajouter('conseils', 'Conseils', el('h2', {}, 'Mes conseils pour demain'), el('ul', {}, ...P.conseils.map((c) => el('li', { html: c }))));
    }

    // Bilan : compétences cochées (enregistrées) et retour au planning
    const comps = (J.type === 'decouverte' || J.type === 'consolidation') ? chs.flatMap((k) => P.chapitres[k].competences.map((c, i) => ({ id: k + '-' + i, c }))) : [];
    ajouter('bilan', 'Bilan', el('h2', {}, 'Mon bilan'),
      comps.length ? el('p', {}, 'Coche ce que tu sais faire sans aide :') : null,
      ...comps.map((x) => {
        const c = el('input', { type: 'checkbox' });
        c.checked = !!etat.comp[x.id];
        c.addEventListener('change', () => { etat.comp[x.id] = c.checked; sauver(); });
        return el('label', { class: 'case' }, c, x.c);
      }),
      statut,
      el('a', { class: 'bouton', href: 'index.html' + (suite ? '?' + suite.slice(1) : '') }, 'Retour à mon planning'),
      el('button', { class: 'secondaire', onclick: () => window.print() }, 'Imprimer la fiche'));
    majStatut();

    racine.replaceChildren(
      barre('index.html' + (suite ? '?' + suite.slice(1) : ''), 'Mon planning'),
      el('header', { class: 'entete' },
        el('small', {}, 'PARCOURS DE RÉVISION • 6e • JOUR ' + J.j + ' / ' + P.planning.length),
        el('h1', {}, J.titre),
        el('p', {}, dateLongue(J.date) + ' · Objectif : devoir du 15 décembre · ' + J.duree)),
      el('main', {},
        bandeauApercu(),
        el('nav', { class: 'ancres' }, ...sections.map((s) => el('a', { href: '#' + s.noeud.id }, s.nav))),
        ...sections.map((s) => s.noeud)));
    document.title = 'Jour ' + J.j + ' – ' + J.titre;
    axes(racine);
  }

  if (document.body.dataset.page === 'seance') seance(); else tableauDeBord();
  window.addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });
})();

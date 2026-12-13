// Devoir blanc « Les métropoles », noté sur 20, comme l'évaluation :
// connaissances (6 points), le planisphère : placer les métropoles (5 points) et les pays (4 points),
// puis écrire au clavier le nom et le pays de 5 métropoles (5 points).
// Aucune correction pendant le devoir ; la note et les erreurs sont données à la fin.
(function () {
  const C = window.Cours6e, L = window.LECONS.chapitres, racine = document.getElementById('page');
  const SAVOIRS_G2 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 41, 42, 43]; // questions de connaissances de la leçon 2 (pas les « quel pays ? »)
  const CARTES = [
    ['monde-villes', 'Les métropoles d’Amérique, d’Europe et d’Afrique', 'villes'], ['asie-villes', 'Les métropoles d’Asie', 'villes'],
    ['monde-pays', 'Les pays (Amérique, Europe, Afrique)', 'pays'], ['asie-pays', 'Les pays d’Asie', 'pays'],
  ];
  const NB_Q = 8, NB_ECRITS = 5, PTS = { savoirs: 6, villes: 5, pays: 4, ecrits: 5 };
  // Autres noms acceptés à l'écrit (anciens noms, abréviations).
  const AUTRES = {
    Beijing: ['Pékin'], Kolkata: ['Calcutta'], Mumbai: ['Bombay'], Guangzhou: ['Canton'], 'New Delhi': ['Delhi'], Dhaka: ['Dacca'], Chennai: ['Madras'], Bangalore: ['Bengaluru'], 'Le Caire': ['Caire'],
    'République démocratique du Congo': ['RDC', 'RD Congo', 'Rép. dém. du Congo', 'Congo RDC'], 'États-Unis': ['USA', 'États-Unis d’Amérique'],
  };
  // Comparaison sans tenir compte des majuscules, des accents, des espaces ni des tirets.
  const simple = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]/g, '');
  const juste = (ecrit, nom) => [nom, ...(AUTRES[nom] || [])].some((n) => simple(n) === simple(ecrit));
  let d; // le devoir en cours

  // Pendant le devoir, pas de grand bandeau : la carte et les réponses doivent tenir dans l'écran de l'iPad.
  const page = (html, bandeau) => { racine.innerHTML = (bandeau ? '<header class="entete"><small>HISTOIRE-GÉOGRAPHIE • 6e</small><h1>Devoir blanc : les métropoles</h1><p>Noté sur 20, comme l’évaluation</p></header>' : '') + '<main class="devoir"><section>' + html + '</section></main>'; window.scrollTo(0, 0); };
  const q = (ch, i) => { const x = L[ch].questions[i]; return { q: x[0], bonne: x[1], choix: HG.melange([x[1], ...x[2]]) }; };

  function accueil() {
    page('<h2>Avant de commencer</h2><p>Ce devoir ressemble à l’évaluation : range ton cours, et fais-le <b>seul, sans aide</b>. Tu ne sauras si tes réponses sont justes qu’à la fin.</p>' +
      '<div class="defile"><table class="bareme"><tr><th>Partie</th><th>Barème</th></tr>' +
      `<tr><td style="text-align:left"><b>1. Connaissances</b> : ${NB_Q} questions sur le cours (définitions, New York, Mumbai, urbanisation)</td><td>${PTS.savoirs} points</td></tr>` +
      `<tr><td style="text-align:left"><b>2. Le planisphère, les métropoles</b> : placer le nom des ${HG.VILLES.length} grandes métropoles (en noir)</td><td>${PTS.villes} points</td></tr>` +
      `<tr><td style="text-align:left"><b>3. Le planisphère, les pays</b> : placer le nom du pays de chaque métropole (en MAJUSCULES rouges)</td><td>${PTS.pays} points</td></tr>` +
      `<tr><td style="text-align:left"><b>4. J’écris les noms</b> : pour ${NB_ECRITS} métropoles montrées sur la carte, écrire au clavier leur nom et leur pays, sans faute</td><td>${PTS.ecrits} points</td></tr></table></div>` +
      '<p>Compte environ 20 minutes.</p><button data-dv="go">Commencer le devoir</button>', true);
  }

  function commencer() {
    d = {
      questions: [...HG.melange(L.g1.questions.map((_, i) => i)).slice(0, 5).map((i) => q('g1', i)), ...HG.melange(SAVOIRS_G2).slice(0, 3).map((i) => q('g2', i))],
      i: 0, carte: 0, bons: 0, erreurs: [], cartes: [],
      ecrits: HG.melange([...HG.melange(HG.VILLES.filter((v) => v.z === 'monde')).slice(0, 2), ...HG.melange(HG.VILLES.filter((v) => v.z === 'asie')).slice(0, 3)]).map((v) => ({ v })), e: 0,
    };
    question();
  }

  function question() {
    const x = d.questions[d.i];
    page(`<p class="etape">Partie 1 · Connaissances · question ${d.i + 1} / ${NB_Q}</p><progress max="${NB_Q}" value="${d.i}"></progress>` +
      `<div class="enonce">${x.q}</div>` + x.choix.map((t, k) => `<button class="option" data-dv="rep" data-k="${k}">${t}</button>`).join(''));
  }
  function repondre(k) {
    const x = d.questions[d.i];
    if (x.choix[k] === x.bonne) d.bons++; else d.erreurs.push({ q: x.q, bonne: x.bonne, mis: x.choix[k] });
    d.i++;
    if (d.i < NB_Q) question(); else carte();
  }

  function carte() {
    const [code, titre, mode] = CARTES[d.carte];
    page(`<p class="etape">Partie ${mode === 'villes' ? 2 : 3} · Le planisphère · carte ${d.carte + 1} / ${CARTES.length}</p><h2>${titre}</h2>` +
      '<div class="hgdrop examen"><div class="dzone"></div></div><button class="valider" data-dv="valider">Valider cette carte</button>');
    HG.exoGlisser(racine.querySelector('.hgdrop'), code, true);
  }
  function valider(bouton) {
    const z = racine.querySelector('.hgdrop'), reste = z.querySelectorAll('.etq:not([hidden])').length;
    if (reste && !bouton.dataset.sur) { bouton.dataset.sur = 1; bouton.textContent = 'Il reste ' + reste + ' étiquette' + (reste > 1 ? 's' : '') + ' : valider quand même ?'; return; }
    d.cartes.push(Object.assign(HG.corriger(z), { titre: CARTES[d.carte][1], mode: CARTES[d.carte][2] }));
    d.carte++;
    if (d.carte < CARTES.length) carte(); else ecrire();
  }

  // Partie 4 : une métropole est entourée sur la carte, il faut écrire son nom et son pays au clavier.
  function ecrire() {
    const v = d.ecrits[d.e].v, champ = (nom, label) => `<label class="champ">${label}<input type="text" name="${nom}" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="next"></label>`;
    page(`<p class="etape">Partie 4 · J’écris les noms · métropole ${d.e + 1} / ${NB_ECRITS}</p><progress max="${NB_ECRITS}" value="${d.e}"></progress>` +
      `<div class="ecrit ${v.z}"><div class="defile">` + HG.carte(v.z, { muette: true, cible: v.id }) + '</div>' +
      '<div><div class="enonce">Écris le nom de la métropole entourée en rouge, puis son pays. Attention à l’orthographe !</div>' +
      '<div class="champs">' + champ('nom', 'La métropole') + champ('pays', 'Son pays') + '</div><button class="valider" data-dv="ecrit">Valider</button></div></div>');
  }
  function validerEcrit(bouton) {
    const x = d.ecrits[d.e], lire = (n) => racine.querySelector(`input[name="${n}"]`).value.trim();
    const nom = lire('nom'), pays = lire('pays'), vides = (nom ? 0 : 1) + (pays ? 0 : 1);
    if (vides && !bouton.dataset.sur) { bouton.dataset.sur = 1; bouton.textContent = vides === 2 ? 'Tu n’as rien écrit : valider quand même ?' : 'Il manque une réponse : valider quand même ?'; return; }
    x.nom = nom; x.pays = pays;
    d.e++;
    if (d.e < NB_ECRITS) ecrire(); else resultat();
  }

  function resultat() {
    const somme = (mode, cle) => d.cartes.filter((c) => c.mode === mode).reduce((s, c) => s + c[cle], 0);
    const pts = (bons, total, max) => Math.round(bons / total * max * 2) / 2;
    const P = [
      ['1. Connaissances', d.bons, NB_Q, PTS.savoirs], ['2. Les métropoles sur le planisphère', somme('villes', 'bons'), somme('villes', 'total'), PTS.villes],
      ['3. Les pays', somme('pays', 'bons'), somme('pays', 'total'), PTS.pays],
      ['4. J’écris les noms', d.ecrits.reduce((s, x) => s + (juste(x.nom, x.v.nom) ? 1 : 0) + (juste(x.pays, x.v.pays) ? 1 : 0), 0), NB_ECRITS * 2, PTS.ecrits],
    ].map(([nom, bons, total, max]) => ({ nom, bons, total, max, note: pts(bons, total, max) }));
    const note = P.reduce((s, p) => s + p.note, 0), fr = (n) => String(n).replace('.', ',');
    C.enregistrerScore(note, 20);
    let h = `<h2>Ta note</h2><p class="note-finale ${note >= 14 ? 'bon' : 'faible'}">${fr(note)} / 20</p>` +
      `<p>${note >= 17 ? 'Excellent, tu es prêt pour l’évaluation !' : note >= 14 ? 'Bien ! Revois tes erreurs ci-dessous et tu seras prêt.' : note >= 10 ? 'C’est en bonne voie : revois tes erreurs, puis refais un devoir.' : 'Relis les deux leçons, entraîne-toi sur les cartes, puis refais un devoir.'}</p>` +
      '<div class="defile"><table class="bareme"><tr><th>Partie</th><th>Réponses justes</th><th>Points</th></tr>' +
      P.map((p) => `<tr><td style="text-align:left">${p.nom}</td><td>${p.bons} / ${p.total}</td><td class="${p.note >= p.max * 0.7 ? 'bon' : 'faible'}">${fr(p.note)} / ${p.max}</td></tr>`).join('') + '</table></div>';
    if (d.erreurs.length) h += '<h3>Connaissances : mes erreurs</h3><ul class="erreurs">' + d.erreurs.map((e) => `<li>${e.q}<br>Bonne réponse : <b>${e.bonne}</b></li>`).join('') + '</ul>';
    d.cartes.forEach((c) => {
      if (!c.erreurs.length) return;
      const pays = c.mode === 'pays';
      h += `<h3>${c.titre} : mes erreurs</h3><ul class="erreurs">` + c.erreurs.map((e) => {
        const v = !pays && HG.VILLES.find((x) => x.nom === e.attendu);
        const juste = pays ? `<b class="rouge">${e.attendu}</b>` : `<b>${e.attendu}</b> (${v.pays})`;
        return `<li>${e.mis ? `Tu as placé ${pays ? `<span class="rouge">${e.mis}</span>` : e.mis} à la place de ${juste}.` : `Tu n’as pas placé ${juste}.`}</li>`;
      }).join('') + '</ul>';
    });
    // Partie 4 : ce qui était attendu, et les accents ou majuscules oubliés (sans retirer de point).
    const exact = (ecrit, nom) => [nom, ...(AUTRES[nom] || [])].some((n) => n.toLowerCase() === ecrit.toLowerCase().replace(/'/g, '’'));
    const lignes = [];
    d.ecrits.forEach((x) => [[x.nom, x.v.nom, 'la métropole'], [x.pays, x.v.pays, 'le pays de ' + x.v.nom]].forEach(([ecrit, attendu, quoi]) => {
      if (!juste(ecrit, attendu)) lignes.push(`<li>Pour ${quoi}, ${ecrit ? 'tu as écrit « ' + ecrit.replace(/</g, '&lt;') + ' »' : 'tu n’as rien écrit'} : il fallait <b>${attendu}</b>.</li>`);
      else if (!exact(ecrit, attendu)) lignes.push(`<li>Compté juste, mais attention à l’orthographe : tu as écrit « ${ecrit.replace(/</g, '&lt;')} », on écrit <b>${attendu}</b>.</li>`);
    }));
    if (lignes.length) h += '<h3>J’écris les noms : à revoir</h3><ul class="erreurs">' + lignes.join('') + '</ul>';
    const sansFaute = P.every((p) => p.bons === p.total);
    if (sansFaute && !lignes.length) h += '<p class="bon">Aucune erreur : bravo !</p>';
    h += '<p>Pour revoir les cartes : leçon « Métropoles et urbanisation dans le monde », affichage « Métropoles + pays ».</p>' +
      '<a class="bouton secondaire" href="g2.html#cours">Revoir les cartes</a> <button data-dv="go">Refaire un devoir (autres questions)</button>';
    page(h, true);
  }

  racine.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-dv]');
    if (!b) return;
    if (b.dataset.dv === 'go') commencer();
    else if (b.dataset.dv === 'rep') repondre(+b.dataset.k);
    else if (b.dataset.dv === 'valider') valider(b);
    else if (b.dataset.dv === 'ecrit') validerEcrit(b);
  });
  accueil();
})();

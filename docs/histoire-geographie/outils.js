// Outils des leçons d'histoire-géographie : cartes redessinées (planisphère des grandes métropoles),
// entraînement « placer les métropoles », schémas. Les cartes du manuel ne sont pas reprises en image.
(function () {
  window.LECONS = { chapitres: {} };
  const S = (w, h, c, max, cls) => `<svg class="fig ${cls || ''}" viewBox="0 0 ${w} ${h}" style="max-width:${max || w}px" role="img">${c}</svg>`;
  const mil = 'text-anchor="middle"';
  const melange = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- Pays du monde : contours et frontières (monde.js, d'après Natural Earth) ----------
  const MONDE = window.HG_MONDE || [];
  const AVEC_METROPOLE = ['USA', 'MEX', 'COL', 'BRA', 'ARG', 'GBR', 'FRA', 'RUS', 'TUR', 'EGY', 'NGA', 'COD', 'PAK', 'IND', 'BGD', 'THA', 'IDN', 'CHN', 'KOR', 'JPN', 'PHL'];

  // ---------- Les grandes métropoles de la carte du manuel (p. 198-199) ----------
  // z : carte où le nom est écrit (monde, ou zoom sur l'Asie). top : fait partie des 10 premières métropoles mondiales.
  // e : étiquette [dx, dy, ancrage]. d : léger décalage du point quand deux villes se touchent.
  const V = (id, nom, pays, cont, lon, lat, z, e, top, d) => ({ id, nom, pays, cont, lon, lat, z, e, top: !!top, d: d || [0, 0] });
  const VILLES = [
    V('la', 'Los Angeles', 'États-Unis', 'Amérique', -118.2, 34, 'monde', [5, -8, 'start']),
    V('ny', 'New York', 'États-Unis', 'Amérique', -74, 40.7, 'monde', [8, 4, 'start']),
    V('mexico', 'Mexico', 'Mexique', 'Amérique', -99.1, 19.4, 'monde', [-8, 11, 'end']),
    V('bogota', 'Bogota', 'Colombie', 'Amérique', -74.1, 4.7, 'monde', [-8, 4, 'end']),
    V('saopaulo', 'São Paulo', 'Brésil', 'Amérique', -46.6, -23.5, 'monde', [3, 16, 'start']),
    V('rio', 'Rio de Janeiro', 'Brésil', 'Amérique', -43.2, -22.9, 'monde', [8, 1, 'start']),
    V('buenosaires', 'Buenos Aires', 'Argentine', 'Amérique', -58.4, -34.6, 'monde', [8, 7, 'start']),
    V('londres', 'Londres', 'Royaume-Uni', 'Europe', -0.1, 51.5, 'monde', [-8, -3, 'end'], 0, [-1, -1]),
    V('paris', 'Paris', 'France', 'Europe', 2.35, 48.85, 'monde', [-9, 7, 'end'], 0, [1, 1]),
    V('moscou', 'Moscou', 'Russie', 'Europe', 37.6, 55.75, 'monde', [8, -3, 'start']),
    V('istanbul', 'Istanbul', 'Turquie', 'Europe', 29, 41, 'monde', [6, -7, 'start']),
    V('lecaire', 'Le Caire', 'Égypte', 'Afrique', 31.2, 30, 'monde', [-8, 5, 'end'], 1),
    V('lagos', 'Lagos', 'Nigeria', 'Afrique', 3.4, 6.5, 'monde', [-6, 14, 'end']),
    V('kinshasa', 'Kinshasa', 'République démocratique du Congo', 'Afrique', 15.3, -4.3, 'monde', [-8, 7, 'end']),
    V('karachi', 'Karachi', 'Pakistan', 'Asie', 67, 24.9, 'asie', [-10, 14, 'end']),
    V('lahore', 'Lahore', 'Pakistan', 'Asie', 74.3, 31.5, 'asie', [-10, -5, 'end']),
    V('newdelhi', 'New Delhi', 'Inde', 'Asie', 77.2, 28.6, 'asie', [10, -6, 'start'], 1),
    V('mumbai', 'Mumbai', 'Inde', 'Asie', 72.9, 19.1, 'asie', [-10, 5, 'end']),
    V('bangalore', 'Bangalore', 'Inde', 'Asie', 77.6, 13, 'asie', [-10, 6, 'end']),
    V('chennai', 'Chennai', 'Inde', 'Asie', 80.3, 13.1, 'asie', [10, 6, 'start']),
    V('kolkata', 'Kolkata', 'Inde', 'Asie', 88.4, 22.6, 'asie', [-10, 6, 'end'], 1),
    V('dhaka', 'Dhaka', 'Bangladesh', 'Asie', 90.4, 23.8, 'asie', [9, -7, 'start'], 1),
    V('bangkok', 'Bangkok', 'Thaïlande', 'Asie', 100.5, 13.75, 'asie', [-10, 6, 'end']),
    V('jakarta', 'Jakarta', 'Indonésie', 'Asie', 106.8, -6.2, 'asie', [0, 24, 'middle'], 1),
    V('chongqing', 'Chongqing', 'Chine', 'Asie', 106.5, 29.6, 'asie', [-10, 5, 'end']),
    V('tianjin', 'Tianjin', 'Chine', 'Asie', 117.2, 39.1, 'asie', [2, 24, 'middle'], 0, [5, 4]),
    V('beijing', 'Beijing', 'Chine', 'Asie', 116.4, 39.9, 'asie', [-10, -4, 'end'], 0, [-2, -2]),
    V('shanghai', 'Shanghai', 'Chine', 'Asie', 121.5, 31.2, 'asie', [10, 5, 'start'], 1),
    V('guangzhou', 'Guangzhou', 'Chine', 'Asie', 113.3, 23.1, 'asie', [-10, 0, 'end'], 1, [-2, -1]),
    V('shenzhen', 'Shenzhen', 'Chine', 'Asie', 114.1, 22.5, 'asie', [9, 15, 'start'], 0, [5, 3]),
    V('seoul', 'Séoul', 'Corée du Sud', 'Asie', 127, 37.5, 'asie', [10, -6, 'start'], 1),
    V('tokyo', 'Tokyo', 'Japon', 'Asie', 139.7, 35.7, 'asie', [10, 8, 'start'], 1),
    V('osaka', 'Osaka', 'Japon', 'Asie', 135.5, 34.7, 'asie', [9, 19, 'start']),
    V('manille', 'Manille', 'Philippines', 'Asie', 121, 14.6, 'asie', [-10, 5, 'end'], 1),
  ];
  // Noms des pays, à écrire en majuscules rouges : [texte, longitude, latitude, carte]
  const PAYS = [
    ['ÉTATS-UNIS', -98, 43.5, 'monde'], ['MEXIQUE', -102.5, 25.5, 'monde'], ['COLOMBIE', -59, 4.3, 'monde'], ['BRÉSIL', -52, -9, 'monde'], ['ARGENTINE', -67, -43, 'monde'],
    ['ROYAUME-UNI', -20, 58.5, 'monde'], ['FRANCE', 3.5, 42.6, 'monde'], ['RUSSIE', 75, 59.5, 'monde'], ['TURQUIE', 45, 39.3, 'monde'], ['ÉGYPTE', 30, 23.3, 'monde'],
    ['NIGERIA', 7.5, 11, 'monde'], ['RD CONGO', 28, -1.5, 'monde'],
    ['PAKISTAN', 67.5, 29, 'asie'], ['INDE', 78.5, 18.3, 'asie'], ['BANGLADESH', 90.5, 19.3, 'asie'], ['THAÏLANDE', 101.5, 17.5, 'asie'], ['INDONÉSIE', 114, -1.2, 'asie'],
    ['CHINE', 104, 35.5, 'asie'], ['CORÉE DU SUD', 126.5, 33.2, 'asie'], ['JAPON', 144, 40.5, 'asie'], ['PHILIPPINES', 130, 11, 'asie'],
  ];
  const ZONES = {
    monde: { lon0: -130, lat0: 66, k: 3.16, w: 901, h: 354, r: 4.6 },
    asie: { lon0: 58, lat0: 47, k: 8, w: 736, h: 472, r: 6.5 },
  };

  // Carte d'une zone. o.cible : métropole entourée (entraînement). o.nomCible : son nom est affiché. o.muette : aucun nom.
  function carte(zone, o) {
    o = o || {};
    const Z = ZONES[zone], x = (lon) => ((lon - Z.lon0) * Z.k).toFixed(1), y = (lat) => ((Z.lat0 - lat) * Z.k).toFixed(1);
    let h = `<rect width="${Z.w}" height="${Z.h}" fill="#bfe6f7"/>`;
    MONDE.forEach(([code, anneaux]) => {
      let d = '';
      anneaux.forEach((a) => {
        let dedans = false, t = '';
        for (let i = 0; i < a.length; i += 2) {
          const px = (a[i] / 10 - Z.lon0) * Z.k, py = (Z.lat0 - a[i + 1] / 10) * Z.k;
          if (px > -40 && px < Z.w + 40 && py > -40 && py < Z.h + 40) dedans = true;
          t += (i ? 'L' : 'M') + px.toFixed(1) + ' ' + py.toFixed(1);
        }
        if (dedans) d += t + 'Z';
      });
      if (d) h += `<path class="terre${AVEC_METROPOLE.includes(code) ? ' metro' : ''}" d="${d}"/>`;
    });
    // Équateur
    if (+y(0) < Z.h) h += `<line x1="0" x2="${Z.w}" y1="${y(0)}" y2="${y(0)}" class="equateur"/><text x="${Z.w - 6}" y="${y(0) - 5}" text-anchor="end" class="ocean">Équateur</text>`;
    const oceans = zone === 'monde'
      ? [['Océan Pacifique', -108, -12], ['Océan Atlantique', -32, 27], ['Océan Indien', 78, -25]]
      : [['Océan Indien', 82, -3], ['Océan Pacifique', 140, 22]];
    oceans.forEach(([n, lo, la]) => { h += `<text x="${x(lo)}" y="${y(la)}" ${mil} class="ocean">${n}</text>`; });
    if (zone === 'monde') h += `<rect x="${x(58)}" y="${y(47)}" width="${92 * Z.k}" height="${59 * Z.k}" class="cadre"/><text x="${x(104)}" y="${+y(-12) + 13}" ${mil} class="ocean">Asie : voir le zoom</text>`;
    if (o.exo === 'pays') PAYS.filter((p) => p[3] === zone).forEach(([n, lo, la]) => {
      const lw = (o.examen ? 7 : n.length) * Z.r * 1.5 + 8, lh = Z.r * 3.3;
      h += `<g class="depot" data-id="${n}"><rect x="${x(lo) - lw / 2}" y="${y(la) - lh * 0.72}" width="${lw}" height="${lh}" rx="4"/><text x="${x(lo)}" y="${y(la)}" ${mil} class="nomp">${n}</text></g>`;
    });
    else if (!o.muette && !o.exo) PAYS.filter((p) => p[3] === zone).forEach(([n, lo, la]) => { h += `<text x="${x(lo)}" y="${y(la)}" ${mil} class="nomp">${n}</text>`; });
    VILLES.forEach((v) => {
      const cx = +x(v.lon) + (zone === v.z ? v.d[0] : 0), cy = +y(v.lat) + (zone === v.z ? v.d[1] : 0);
      if (cx < 0 || cx > Z.w || cy < 0 || cy > Z.h) return;
      const cible = o.cible === v.id, nom = !o.muette && zone === v.z || (cible && o.nomCible);
      h += `<g class="ville${v.top ? ' top' : ''}${cible ? ' cible' : ''}${o.exo === 'villes' && zone === v.z ? ' depot' : ''}" data-id="${v.nom}">` +
        (cible ? `<circle cx="${cx}" cy="${cy}" r="${Z.r * 2.6}" class="anneau"><animate attributeName="r" values="${Z.r * 1.8};${Z.r * 3.4};${Z.r * 1.8}" dur="1.4s" repeatCount="indefinite"/></circle>` : '') +
        `<circle cx="${cx}" cy="${cy}" r="${Z.r}" class="pt"/><circle cx="${cx}" cy="${cy}" r="${Z.r * 0.42}" class="centre"/>` +
        (nom ? `<text x="${cx + v.e[0]}" y="${cy + v.e[1]}" text-anchor="${v.e[2]}" class="nomv">${v.nom}</text>` : '') +
        (o.muette ? '' : `<circle cx="${cx}" cy="${cy}" r="${Z.r * 2.4}" class="touche"/>`) + '</g>';
    });
    return S(Z.w, Z.h, h, zone === 'monde' ? 1400 : 1100, 'carte carte-' + zone);
  }

  // Les deux cartes à étudier, avec trois affichages : métropoles, métropoles + pays, carte muette (toucher un point pour vérifier).
  function cartes() {
    return '<div class="choisir cartes" data-etat="villes">' +
      '<p class="choix"><button class="actif" data-val="villes" data-msg="Les grandes métropoles. En <b>jaune</b> : les 10 premières métropoles mondiales.">Les métropoles</button>' +
      '<button data-val="pays" data-msg="En <b style=&quot;color:#c81e1e&quot;>MAJUSCULES ROUGES</b> : le pays de chaque métropole, comme sur ta carte d’évaluation.">Métropoles + pays</button>' +
      '<button data-val="muette" data-msg="Carte muette : dis le nom de la métropole et son pays, puis <b>touche le point</b> pour vérifier.">Carte muette</button></p>' +
      '<p class="resultat">Les grandes métropoles. En <b>jaune</b> : les 10 premières métropoles mondiales.</p>' +
      '<h4>Le monde</h4><div class="defile large">' + carte('monde') + '</div>' +
      '<h4>Zoom sur l’Asie</h4><div class="defile large asie">' + carte('asie') + '</div>' +
      '<p class="legende"><span class="pastille top"></span> l’une des 10 premières métropoles mondiales <span class="pastille"></span> autre grande métropole (plus de 7 millions d’habitants)</p></div>';
  }

  // Entraînement : une métropole est entourée, il faut donner son nom puis son pays (10 métropoles, noté sur 20).
  function jeu() {
    return '<div class="hgjeu"><div class="jcarte"></div><div class="jzone"><p>10 métropoles tirées au hasard : pour chacune, trouve <b>son nom</b> puis <b>son pays</b>. Noté sur 20, et différent à chaque fois.</p>' +
      '<button data-jeu="go">Commencer l’entraînement</button></div></div>';
  }
  const jeux = new WeakMap();
  const nomsPays = (z) => [...new Set(VILLES.filter((v) => !z || v.z === z).map((v) => v.pays))];
  function poser(z) {
    const s = jeux.get(z), zone = z.querySelector('.jzone');
    if (s.i === s.villes.length) {
      z.querySelector('.jcarte').innerHTML = '';
      const ok = s.pts >= 14;
      zone.innerHTML = `<p class="note-finale ${ok ? 'bon' : 'faible'}">${s.pts} / 20</p><p>${s.pts >= 18 ? 'Excellent, tu connais ta carte !' : ok ? 'Bien joué ! Encore une série pour être sûr.' : 'Regarde à nouveau les cartes du cours, puis recommence.'}</p>` +
        (s.rates.length ? '<h3>À revoir</h3><ul>' + s.rates.map((v) => `<li><b>${v.nom}</b> : ${v.pays} (${v.cont})</li>`).join('') + '</ul>' : '') +
        '<button data-jeu="go">Recommencer avec d’autres métropoles</button>';
      return;
    }
    const v = s.villes[s.i], nom = s.etape === 0;
    z.querySelector('.jcarte').innerHTML = `<div class="defile large ${v.z}">` + carte(v.z, { muette: true, cible: v.id, nomCible: !nom }) + '</div>';
    s.bonne = nom ? v.nom : v.pays;
    const autres = nom ? melange(VILLES.filter((a) => a.z === v.z && a.id !== v.id)).slice(0, 3).map((a) => a.nom)
      : melange(nomsPays(v.z).filter((p) => p !== v.pays)).slice(0, 3);
    zone.innerHTML = `<p class="compteur">Métropole ${s.i + 1} / ${s.villes.length} · ${s.pts} point${s.pts > 1 ? 's' : ''}</p>` +
      `<div class="enonce">${nom ? 'Quelle est la métropole entourée en rouge ?' : 'Dans quel pays se trouve <b>' + v.nom + '</b> ?'}</div>` +
      melange([s.bonne, ...autres]).map((t) => `<button class="option" data-rep="${t}">${t}</button>`).join('') + '<div class="jretour"></div>';
  }
  document.addEventListener('click', (ev) => {
    // Carte muette : toucher un point affiche (ou cache) son nom.
    const g = ev.target.closest('.cartes .ville');
    if (g) { g.classList.toggle('vu'); return; }
    const z = ev.target.closest('.hgjeu');
    if (!z) return;
    const b = ev.target.closest('button');
    if (!b) return;
    if (b.dataset.jeu === 'go') { jeux.set(z, { villes: melange(VILLES).slice(0, 10), i: 0, etape: 0, pts: 0, rates: [] }); poser(z); return; }
    const s = jeux.get(z);
    if (!s) return;
    if (b.dataset.jeu === 'suite') { if (s.etape === 0) s.etape = 1; else { s.etape = 0; s.i++; } poser(z); z.scrollIntoView({ block: 'nearest' }); return; }
    if (b.dataset.rep !== undefined) {
      const ok = b.dataset.rep === s.bonne, v = s.villes[s.i];
      z.querySelectorAll('[data-rep]').forEach((x) => { x.disabled = true; if (x.dataset.rep === s.bonne) x.classList.add('juste'); });
      if (ok) s.pts++; else { b.classList.add('faux'); if (!s.rates.includes(v)) s.rates.push(v); }
      const fin = s.etape === 1 && s.i === s.villes.length - 1;
      z.querySelector('.jretour').innerHTML = `<p class="${ok ? 'bon' : 'faible'}">${ok ? '✓ Bravo !' : '✗ C’est <b>' + s.bonne + '</b>.'}${s.etape === 1 ? ' ' + v.nom + ' est en ' + v.cont + '.' : ''}</p>` +
        `<button data-jeu="suite">${fin ? 'Voir mon résultat' : s.etape === 0 ? 'Et son pays ?' : 'Métropole suivante'}</button>`;
    }
  });

  // Glisser-déposer : poser les étiquettes (pays en rouge, ou métropoles en noir) au bon endroit de la carte.
  // Au doigt ou à la souris ; on peut aussi toucher une étiquette puis toucher la carte.
  function glisser() {
    return '<div class="hgdrop"><p class="choix">' +
      '<button data-drop="monde-pays">Les pays · monde</button><button data-drop="asie-pays">Les pays · Asie</button>' +
      '<button data-drop="monde-villes">Les métropoles · monde</button><button data-drop="asie-villes">Les métropoles · Asie</button></p>' +
      '<div class="dzone"><p>Choisis un exercice : fais <b>glisser chaque étiquette</b> jusqu’à sa place sur la carte.</p></div></div>';
  }
  function exoGlisser(z, code, examen) {
    const [zone, mode] = code.split('-');
    const noms = mode === 'pays' ? PAYS.filter((p) => p[3] === zone).map((p) => p[0]) : VILLES.filter((v) => v.z === zone).map((v) => v.nom);
    z.dataset.err = 0; z.dataset.reste = noms.length; z.dataset.code = code;
    z.classList.toggle('examen', !!examen);
    z.querySelectorAll('[data-drop]').forEach((b) => b.classList.toggle('actif', b.dataset.drop === code));
    z.querySelector('.dzone').innerHTML =
      `<p>${mode === 'pays' ? 'Fais glisser chaque <b class="rouge">PAYS</b> dans le cadre rouge posé sur ce pays (aide-toi des métropoles).' : 'Fais glisser le nom de chaque <b>métropole</b> sur son point.'} Tu peux aussi toucher une étiquette, puis toucher sa place.</p>` +
      `<div class="plateau ${mode}">` + melange(noms).map((n) => `<button class="etq" data-id="${n}">${n}</button>`).join('') + '</div><p class="dscore"></p>' +
      `<div class="defile large ${zone}"><div class="dcarte ${mode}">` + carte(zone, { exo: mode, examen }) + '</div></div>';
    if (examen) majExamen(z);
  }
  const distance = (r, x, y) => Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
  // Mode devoir : l'étiquette reste où on la pose, sans dire si c'est juste ; on la reprend en la touchant sur la carte.
  function plusProche(z, cx, cy) {
    let pres = null, d0 = 1e9;
    z.querySelectorAll('.depot').forEach((c) => { const d = distance(c.querySelector('rect, .pt').getBoundingClientRect(), cx, cy); if (d < d0) { d0 = d; pres = c; } });
    return d0 <= 45 ? pres : null;
  }
  function majExamen(z) {
    const n = z.querySelectorAll('.etq:not([hidden])').length;
    z.querySelector('.dscore').textContent = n ? 'Encore ' + n + ' étiquette' + (n > 1 ? 's' : '') + ' à placer. Pour reprendre une étiquette posée, touche-la sur la carte.' : 'Tout est placé. Vérifie bien, puis valide.';
  }
  function liberer(z, depot) {
    if (!depot.dataset.mis) return;
    const c = [...z.querySelectorAll('.etq')].find((e) => e.dataset.id === depot.dataset.mis);
    if (c) c.hidden = false;
    delete depot.dataset.mis; depot.classList.remove('mis'); depot.querySelector('text').textContent = depot.dataset.id;
    majExamen(z);
  }
  function poserExamen(z, chip, cx, cy) {
    const d = plusProche(z, cx, cy);
    if (!d) return;
    liberer(z, d);
    d.dataset.mis = chip.dataset.id; d.classList.add('mis'); d.querySelector('text').textContent = chip.dataset.id; chip.hidden = true;
    majExamen(z);
  }
  // Fin d'une carte du devoir : compte les étiquettes justes et renvoie les erreurs.
  function corriger(z) {
    const r = { total: 0, bons: 0, erreurs: [] };
    z.querySelectorAll('.depot').forEach((d) => {
      r.total++;
      if (d.dataset.mis === d.dataset.id) r.bons++; else r.erreurs.push({ attendu: d.dataset.id, mis: d.dataset.mis || '' });
    });
    return r;
  }
  function deposer(z, chip, cx, cy) {
    if (z.classList.contains('examen')) { poserExamen(z, chip, cx, cy); return; }
    let pres = null, dPres = 1e9, bon = null, dBon = 1e9;
    z.querySelectorAll('.depot:not(.ok)').forEach((c) => {
      const d = distance(c.querySelector('rect, .pt').getBoundingClientRect(), cx, cy);
      if (d < dPres) { dPres = d; pres = c; }
      if (c.dataset.id === chip.dataset.id) { dBon = d; bon = c; }
    });
    if (!pres || dPres > 45) return; // lâché loin de toute case : rien ne se passe
    const score = z.querySelector('.dscore');
    if (bon && dBon <= dPres + 6) {
      bon.classList.add('ok'); chip.remove(); z.dataset.reste--;
      if (+z.dataset.reste === 0) {
        const e = +z.dataset.err;
        score.innerHTML = `<span class="bon">✓ Bravo, tout est placé ${e === 0 ? 'sans aucune erreur !' : 'avec ' + e + ' erreur' + (e > 1 ? 's' : '') + '.'}</span> <button data-drop="${z.dataset.code}">Recommencer</button>`;
      } else score.innerHTML = '<span class="bon">✓ Oui !</span> Encore ' + z.dataset.reste + ' à placer.';
    } else {
      z.dataset.err++;
      pres.classList.add('non'); chip.classList.add('non');
      setTimeout(() => { pres.classList.remove('non'); chip.classList.remove('non'); }, 700);
      score.innerHTML = '<span class="faible">✗ Ce n’est pas là. Essaie encore !</span>';
    }
  }
  document.addEventListener('pointerdown', (ev) => {
    const chip = ev.target.closest('.hgdrop .etq');
    if (!chip) return;
    ev.preventDefault();
    const z = chip.closest('.hgdrop'), x0 = ev.clientX, y0 = ev.clientY;
    let bouge = false;
    try { chip.setPointerCapture(ev.pointerId); } catch (e) { /* pointeur déjà relâché */ }
    const move = (e) => {
      const dx = e.clientX - x0, dy = e.clientY - y0;
      if (Math.hypot(dx, dy) > 6) bouge = true;
      if (bouge) { chip.classList.add('porte'); chip.style.transform = `translate(${dx}px,${dy}px)`; }
    };
    const fin = (e) => {
      chip.removeEventListener('pointermove', move); chip.removeEventListener('pointerup', fin); chip.removeEventListener('pointercancel', fin);
      chip.style.transform = ''; chip.classList.remove('porte');
      if (e.type === 'pointercancel') return;
      if (bouge) deposer(z, chip, e.clientX, e.clientY);
      else { const deja = chip.classList.contains('choisi'); z.querySelectorAll('.etq.choisi').forEach((c) => c.classList.remove('choisi')); if (!deja) chip.classList.add('choisi'); }
    };
    chip.addEventListener('pointermove', move); chip.addEventListener('pointerup', fin); chip.addEventListener('pointercancel', fin);
  });
  document.addEventListener('click', (ev) => {
    const b = ev.target.closest('.hgdrop [data-drop]');
    if (b) { exoGlisser(b.closest('.hgdrop'), b.dataset.drop); return; }
    const c = ev.target.closest('.hgdrop .dcarte');
    if (!c) return;
    const z = c.closest('.hgdrop'), chip = z.querySelector('.etq.choisi');
    if (chip) { chip.classList.remove('choisi'); deposer(z, chip, ev.clientX, ev.clientY); }
    else if (z.classList.contains('examen')) { const d = plusProche(z, ev.clientX, ev.clientY); if (d) liberer(z, d); }
  });

  // Tableau des métropoles par continent (avec leur pays).
  function liste() {
    const conts = ['Asie', 'Amérique', 'Europe', 'Afrique'];
    return '<div class="defile"><table><tr><th>Continent</th><th>Grandes métropoles (et PAYS)</th></tr>' + conts.map((c) => {
      const vs = VILLES.filter((v) => v.cont === c), pays = [...new Set(vs.map((v) => v.pays))];
      return `<tr><td><b>${c}</b><br>${vs.length} métropoles</td><td>` + pays.map((p) =>
        `<span class="pays">${p === 'République démocratique du Congo' ? 'RÉP. DÉM. DU CONGO' : p.toUpperCase()}</span> : ` + vs.filter((v) => v.pays === p).map((v) => v.top ? `<b>${v.nom}</b>` : v.nom).join(', ')).join('<br>') + '</td></tr>';
    }).join('') + '</table></div><p><small>En gras : les 10 premières métropoles mondiales.</small></p>';
  }

  // La population urbaine mondiale : 1950, aujourd'hui, 2050 (barres qui grandissent).
  function croissance() {
    const D = [['1950', 0.8, 'moins de 1 milliard', '#f3b48f'], ['Aujourd’hui', 4.8, 'près de 4,8 milliards', '#e9825c'], ['2050 (projection)', 6.5, 'plus de 6,5 milliards', '#b8492a']];
    let h = '<line x1="30" y1="230" x2="450" y2="230" stroke="#18304a" stroke-width="2"/>';
    D.forEach(([an, v, t, c], i) => {
      const x = 60 + i * 135, ht = v * 30;
      h += `<rect x="${x}" width="90" y="${230 - ht}" height="${ht}" fill="${c}" rx="4"><animate attributeName="height" from="0" to="${ht}" dur="1.2s" fill="freeze"/><animate attributeName="y" from="230" to="${230 - ht}" dur="1.2s" fill="freeze"/></rect>` +
        `<text x="${x + 45}" y="${222 - ht}" ${mil} style="font-size:14px;font-weight:700">${t}</text><text x="${x + 45}" y="250" ${mil} style="font-size:14px">${an}</text>`;
    });
    return S(480, 262, h, 560) + '<p class="legende">Le nombre d’habitants des villes dans le monde (les citadins).</p>';
  }

  // New York : le centre aux hauts immeubles, puis la ville qui s'étale.
  function newYork() {
    let h = '<rect width="560" height="200" fill="#dff1fb"/><rect y="170" width="560" height="30" fill="#9fb3c8"/>';
    const B = [[20, 28, 26], [52, 30, 22], [86, 26, 34], [116, 24, 28], [150, 30, 62], [184, 26, 96], [214, 34, 130], [252, 22, 152], [278, 30, 112], [312, 28, 138], [344, 26, 88], [374, 30, 58], [410, 28, 32], [442, 30, 24], [478, 28, 30], [512, 30, 22]];
    B.forEach(([x, w, ht], i) => {
      h += `<rect x="${x}" y="${170 - ht}" width="${w}" height="${ht}" fill="${ht > 50 ? '#4b6584' : '#b07a55'}"/>`;
      if (ht > 50) for (let yy = 170 - ht + 8; yy < 162; yy += 12) h += `<rect x="${x + 5}" y="${yy}" width="${w - 10}" height="4" fill="#ffe58a" opacity="${(i + yy) % 3 ? 0.9 : 0.35}"/>`;
      else h += `<path d="M${x - 2} ${170 - ht} l${w / 2 + 2} -10 l${w / 2 + 2} 10z" fill="#8a4a2f"/>`;
    });
    h += '<rect x="263" y="6" width="2" height="14" fill="#4b6584"/>' +
      '<g><animateTransform attributeName="transform" type="translate" values="-60 0;580 0" dur="9s" repeatCount="indefinite"/><rect x="0" y="176" width="46" height="14" rx="3" fill="#f2b705"/><rect x="5" y="179" width="30" height="5" fill="#fff"/></g>' +
      '<g><animateTransform attributeName="transform" type="translate" values="600 0;-40 0" dur="14s" repeatCount="indefinite"/><rect x="0" y="188" width="22" height="9" rx="3" fill="#d1344a"/><rect x="26" y="188" width="22" height="9" rx="3" fill="#1766a5"/><rect x="52" y="188" width="22" height="9" rx="3" fill="#23743a"/></g>' +
      `<text x="262" y="196" ${mil} style="font-size:0"> </text>`;
    return S(560, 200, h, 640) + '<p class="legende"><b>Au centre</b> : de hauts immeubles de bureaux (buildings). <b>Autour</b> : des quartiers d’habitation, la ville s’étale. En bas : embouteillages… et transports en commun.</p>';
  }

  // Mumbai : le bidonville de Dharavi, et les quartiers modernes à l'écart.
  function mumbai() {
    let h = '<rect width="560" height="200" fill="#fdebd3"/><rect y="170" width="560" height="30" fill="#c9a66b"/>';
    const T = ['#8d99a6', '#b5651d', '#5f7f93', '#a0522d', '#7b8a8b', '#c27c3e'];
    for (let i = 0; i < 17; i++) {
      const x = 8 + i * 19, ht = 22 + (i * 7) % 16;
      h += `<rect x="${x}" y="${170 - ht}" width="18" height="${ht}" fill="${T[i % 6]}"/><path d="M${x - 2} ${170 - ht} h22 l-3 -6 h-18z" fill="${T[(i + 2) % 6]}"/><rect x="${x + 6}" y="${160}" width="6" height="10" fill="#3b2a1a"/>`;
    }
    for (let i = 0; i < 10; i++) { const x = 16 + i * 31; h += `<circle cx="${x}" cy="180" r="3" fill="#18304a"/><rect x="${x - 2.5}" y="183" width="5" height="9" fill="${T[i % 6]}"/>`; }
    [[390, 34, 110], [432, 30, 140], [470, 36, 96], [514, 32, 124]].forEach(([x, w, ht]) => {
      h += `<rect x="${x}" y="${170 - ht}" width="${w}" height="${ht}" fill="#e8eef4" stroke="#7d93a8"/>`;
      for (let yy = 170 - ht + 8; yy < 160; yy += 13) h += `<rect x="${x + 5}" y="${yy}" width="${w - 10}" height="6" fill="#7fb7e6"/>`;
    });
    h += '<path d="M455 12 v18 M440 14 h34" stroke="#b8860b" stroke-width="3"/><line x1="350" y1="20" x2="350" y2="170" stroke="#18304a" stroke-dasharray="6 6"/>' +
      `<text x="170" y="24" ${mil} style="font-size:15px;font-weight:700">Bidonville de Dharavi</text><text x="455" y="50" ${mil} style="font-size:0"> </text>`;
    return S(560, 200, h, 640) + '<p class="legende"><b>À gauche</b> : le bidonville, des maisons petites et serrées, en tôles, sans sanitaires ; on s’y déplace à pied. <b>À droite, à l’écart</b> : les quartiers modernes, en construction, des habitants riches.</p>';
  }

  window.HG = { carte, cartes, jeu, glisser, exoGlisser, corriger, melange, liste, croissance, newYork, mumbai, VILLES };
})();

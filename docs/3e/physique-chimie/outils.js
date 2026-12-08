// Outils de physique-chimie 3e (window.PC3) : notation des atomes, schémas animés et interactifs.
// PC3.n(12, 6, 'C') : notation d'un atome. PC3.modeles(), PC3.atome(), PC3.tableau(), PC3.courant() : schémas du cours.
// PC3.entrainement() : composition d'atomes tirés au hasard. PC3.mystere(7) : atome dont on ne voit que les électrons.
// Chapitre 3 (les ions) : voir plus bas — PC3.f, PC3.conductivite, PC3.ion, PC3.tests, PC3.jeu.
(function () {
  const svg = (w, h, c, max) => `<svg class="fig" viewBox="0 0 ${w} ${h}" style="max-width:${max || w}px" role="img">${c}</svg>`;
  const n = (A, Z, X) => `<span class="nucl"><span><sup>${A}</sup><sub>${Z}</sub></span>${X}</span>`;
  const de = (nom) => (/^[aeiouyéh]/i.test(nom) ? 'd’' : 'de ') + nom;
  const s = (k) => (k > 1 ? 's' : '');
  function hasard(graine) { // suite pseudo-aléatoire reproductible (dessins identiques à chaque affichage)
    let x = graine;
    return () => { x = (x * 16807) % 2147483647; return x / 2147483647; };
  }

  // ---------- Dessin d'un atome : noyau (protons rouges, neutrons gris) et électrons qui tournent ----------
  function noyau(Z, N, cx, cy) {
    const total = Z + N, rp = total <= 4 ? 9 : total <= 30 ? 6 : 4.2;
    let h = '', protons = 0;
    for (let i = 0; i < total; i++) {
      const r = total === 1 ? 0 : rp * 1.05 * Math.sqrt(i + 0.5), a = i * 2.39996;
      const x = (cx + r * Math.cos(a)).toFixed(1), y = (cy + r * Math.sin(a)).toFixed(1);
      const proton = Math.floor((i + 1) * Z / total) > protons;
      if (proton) protons++;
      h += `<circle cx="${x}" cy="${y}" r="${rp}" class="${proton ? 'proton' : 'neutron'}"/>`;
      if (proton && rp >= 6) h += `<path d="M${x - 3} ${y} h6 M${x} ${y - 3} v6" class="signe"/>`;
    }
    return h;
  }
  function dessinAtome(Z, N, mystere) {
    const capacites = [2, 8, 18, 32], rayons = [58, 84, 110, 134];
    let h = '', reste = Z, bord = 0;
    capacites.forEach((cap, i) => {
      const k = Math.min(cap, reste);
      if (k <= 0) return;
      reste -= k;
      bord = rayons[i] + 10; // le dessin est cadré sur la dernière orbite occupée
      let e = '';
      for (let j = 0; j < k; j++) {
        const a = 2 * Math.PI * j / k + i, x = (150 + rayons[i] * Math.cos(a)).toFixed(1), y = (150 + rayons[i] * Math.sin(a)).toFixed(1);
        e += `<circle cx="${x}" cy="${y}" r="6.5" class="electron"/><path d="M${x - 3} ${y} h6" class="signe"/>`;
      }
      const sens = i % 2 ? '360 150 150;0 150 150' : '0 150 150;360 150 150';
      h += `<circle cx="150" cy="150" r="${rayons[i]}" class="orbite"/><g>${e}<animateTransform attributeName="transform" type="rotate" values="${sens}" dur="${10 + 7 * i}s" repeatCount="indefinite"/></g>`;
    });
    h += mystere
      ? '<circle cx="150" cy="150" r="22" fill="#fff" stroke="#18304a" stroke-width="2"/><text x="150" y="159" text-anchor="middle" style="font-size:26px;font-weight:800">?</text>'
      : noyau(Z, N, 150, 150);
    return `<svg class="fig" viewBox="${150 - bord} ${150 - bord} ${2 * bord} ${2 * bord}" style="max-width:300px" role="img">${h}</svg>`;
  }
  const mystere = (nbElectrons) => '<div class="pc3">' + dessinAtome(nbElectrons, 0, true) + '</div>';

  // ---------- 1. Les modèles de l'atome au cours de l'histoire ----------
  const cercle = (cx, cy, r, extra) => `<circle cx="${cx}" cy="${cy}" r="${r}" ${extra}/>`;
  function nuage(graine, nb, rMin, rMax, couleur) {
    const alea = hasard(graine);
    let h = '';
    for (let i = 0; i < nb; i++) {
      const a = alea() * 2 * Math.PI, r = rMin + (rMax - rMin) * (alea() + alea()) / 2, d = (1.5 + alea() * 2.5).toFixed(1);
      h += `<circle cx="${(100 + r * Math.cos(a)).toFixed(1)}" cy="${(100 + r * Math.sin(a)).toFixed(1)}" r="2.2" fill="${couleur}"><animate attributeName="opacity" values="1;.15;1" dur="${d}s" repeatCount="indefinite"/></circle>`;
    }
    return h;
  }
  const orbite = (angle, dur) => `<g transform="rotate(${angle} 100 100)"><ellipse cx="100" cy="100" rx="84" ry="30" class="orbite"/>` +
    `<circle r="5.5" class="electron"><animateMotion dur="${dur}s" repeatCount="indefinite" path="M184 100 A84 30 0 1 1 16 100 A84 30 0 1 1 184 100"/></circle></g>`;
  const MODELES = [
    { nom: 'Démocrite et Leucippe', date: '400 av. J.-C.',
      texte: 'Ils sont les premiers à suggérer que la matière est faite de petites particules <b>indivisibles</b>, les atomes (« atomos » = <b>insécable</b> en grec). C’est une idée de philosophes : aucune expérience ne la prouve encore.',
      dessin: () => { const a = hasard(7); let h = ''; for (let i = 0; i < 9; i++) h += cercle((30 + a() * 140).toFixed(0), (30 + a() * 140).toFixed(0), (9 + a() * 9).toFixed(0), 'fill="#e9dfb4" stroke="#18304a" stroke-width="2"'); return h; } },
    { nom: 'John Dalton', date: '1810',
      texte: 'Il fait l’hypothèse que les atomes sont des <b>sphères pleines</b>, semblables à des <b>boules de billard</b>.',
      dessin: () => '<defs><radialGradient id="pc3-boule" cx=".35" cy=".35"><stop offset="0" stop-color="#c9a7ea"/><stop offset="1" stop-color="#7b4fb5"/></radialGradient></defs>' + cercle(100, 100, 74, 'fill="url(#pc3-boule)"') },
    { nom: 'Joseph Thomson', date: '1897',
      texte: 'Il <b>découvre l’électron</b>. Il imagine l’atome comme une sphère <b>positive</b> et compacte, « truffée » d’électrons <b>négatifs</b>, comme un « plum pudding » est truffé de fruits.',
      dessin: () => { const a = hasard(11); let h = cercle(100, 100, 78, 'fill="#f7c9a4" stroke="#18304a" stroke-width="2"'); for (let i = 0; i < 11; i++) { const an = a() * 6.283, r = a() * 62; h += cercle((100 + r * Math.cos(an)).toFixed(0), (100 + r * Math.sin(an)).toFixed(0), 6.5, 'class="electron"'); } return h + '<text x="100" y="192" text-anchor="middle" class="s">sphère positive + électrons négatifs</text>'; } },
    { nom: 'Rutherford et Bohr', date: '1911 – 1913',
      texte: 'Rutherford constate que l’atome est <b>essentiellement vide</b>, avec un <b>noyau central positif</b> qui concentre toute la masse et des électrons négatifs qui tournent autour. C’est le <b>modèle planétaire</b>, amélioré par Niels Bohr.',
      dessin: () => orbite(0, 3) + orbite(60, 3.7) + orbite(120, 4.4) + cercle(100, 100, 9, 'class="proton"') + '<path d="M96 100 h8 M100 96 v8" class="signe"/>' },
    { nom: 'Erwin Schrödinger', date: '1925',
      texte: 'Il établit que les électrons ont un mouvement désordonné, mais qu’ils ont plus de chances d’être dans certaines zones. Les électrons forment comme un « nuage » autour du noyau : le <b>nuage électronique</b>.',
      dessin: () => nuage(3, 150, 8, 92, '#e07b39') + cercle(100, 100, 8, 'class="proton"') },
    { nom: 'James Chadwick', date: '1932',
      texte: 'Il découvre que le noyau n’est pas seulement constitué de protons (particules positives), mais aussi de particules neutres : les <b>neutrons</b>.',
      dessin: () => nuage(5, 130, 62, 90, '#3aa655') + noyau(4, 5, 100, 100) + '<text x="100" y="62" text-anchor="middle" class="s">noyau : protons + neutrons</text>' },
  ];
  const ficheModele = (i) => `<p><b>${MODELES[i].nom}</b> — ${MODELES[i].date}</p><p>${MODELES[i].texte}</p>`;
  const modeles = () => '<div class="pc3 pc3-modeles"><p class="choix">' +
    MODELES.map((m, i) => `<button data-modele="${i}"${i ? '' : ' class="actif"'}>${m.date}<br><small>${m.nom}</small></button>`).join('') +
    `</p><div class="duo"><div class="dessin">${svg(200, 200, MODELES[0].dessin(), 240)}</div><div class="fiche">${ficheModele(0)}</div></div></div>`;

  // ---------- 2. La structure de l'atome ----------
  const ATOMES = [['H', 'hydrogène', 1, 1], ['He', 'hélium', 2, 4], ['Li', 'lithium', 3, 7], ['C', 'carbone', 6, 12], ['N', 'azote', 7, 14], ['O', 'oxygène', 8, 16],
    ['O', 'oxygène', 8, 18], ['Na', 'sodium', 11, 23], ['Al', 'aluminium', 13, 27], ['Cl', 'chlore', 17, 35], ['Ar', 'argon', 18, 40], ['Cu', 'cuivre', 29, 63]];
  function ficheAtome(i) {
    const [X, nom, Z, A] = ATOMES[i], N = A - Z;
    return `<p class="grand-symbole">${n(A, Z, X)}</p><p><b>Atome ${de(nom)} ${A}</b></p>` +
      `<p><span class="pastille proton"></span> Z = ${Z} : <b>${Z} proton${s(Z)}</b> dans le noyau<br>` +
      `<span class="pastille neutron"></span> A − Z = ${A} − ${Z} : <b>${N} neutron${s(N)}</b><br>` +
      `<span class="pastille electron"></span> atome neutre : <b>${Z} électron${s(Z)}</b></p>` +
      `<p class="compteur">A = ${A} nucléon${s(A)} (protons + neutrons). Le noyau est dessiné beaucoup trop gros : en vrai, il est 100 000 fois plus petit que l’atome.</p>`;
  }
  const atome = (depart) => { const d = depart === undefined ? 3 : depart; return '<div class="pc3 pc3-atome"><p class="choix">' +
    ATOMES.map((a, i) => `<button data-atome="${i}"${i === d ? ' class="actif"' : ''}>${a[0]}${a[0] === 'O' ? ' ' + a[3] : ''}</button>`).join('') +
    `</p><div class="duo"><div class="dessin">${dessinAtome(ATOMES[d][2], ATOMES[d][3] - ATOMES[d][2])}</div><div class="fiche">${ficheAtome(d)}</div></div></div>`; };

  // ---------- 3. Le tableau périodique (5 premières périodes, comme le document du cours) ----------
  const SYMBOLES = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe'.split(' ');
  const NOMS = ('hydrogène hélium lithium béryllium bore carbone azote oxygène fluor néon sodium magnésium aluminium silicium phosphore soufre chlore argon ' +
    'potassium calcium scandium titane vanadium chrome manganèse fer cobalt nickel cuivre zinc gallium germanium arsenic sélénium brome krypton ' +
    'rubidium strontium yttrium zirconium niobium molybdène technétium ruthénium rhodium palladium argent cadmium indium étain antimoine tellure iode xénon').split(' ');
  function place(Z) { // [période, colonne]
    if (Z <= 2) return [1, Z === 1 ? 1 : 18];
    if (Z <= 18) { const p = Z <= 10 ? 2 : 3, r = Z - (p === 2 ? 2 : 10); return [p, r <= 2 ? r : r + 10]; }
    return Z <= 36 ? [4, Z - 18] : [5, Z - 36];
  }
  function tableau() {
    const cases = {};
    SYMBOLES.forEach((x, i) => { const [p, c] = place(i + 1); cases[p + '-' + c] = i + 1; });
    let h = '<tr><th></th>' + Array.from({ length: 18 }, (_, c) => `<th>${c + 1}</th>`).join('') + '</tr>';
    for (let p = 1; p <= 5; p++) {
      h += `<tr><th>${p}</th>`;
      for (let c = 1; c <= 18; c++) {
        const Z = cases[p + '-' + c];
        h += Z ? `<td data-z="${Z}" class="${c <= 2 ? 'g1' : c <= 12 ? 'g2' : 'g3'}"><small>${Z}</small><b>${SYMBOLES[Z - 1]}</b></td>` : '<td class="vide"></td>';
      }
      h += '</tr>';
    }
    return '<div class="pc3 pc3-tp"><div class="defile"><table>' + h + '</table></div>' +
      '<p class="compteur">En haut : les 18 colonnes (familles). À gauche : les périodes (lignes). Dans chaque case : le numéro atomique Z et le symbole.</p>' +
      '<p class="resultat">Touche un élément pour lire sa carte d’identité.</p></div>';
  }
  function ficheElement(Z) {
    const [p, c] = place(Z), nom = NOMS[Z - 1];
    let plus = '';
    if (c === 18) plus = 'Colonne 18 : c’est la famille des <b>gaz nobles</b>.';
    else if (c === 11) plus = 'Colonne 11 : les <b>métaux précieux</b> les plus utilisés en bijouterie (cuivre, argent, or).';
    else if (Z === 21 || Z === 39) plus = 'Cet élément fait partie des <b>terres rares</b>.';
    return `<b>${SYMBOLES[Z - 1]} — ${nom}</b> · numéro atomique <b>Z = ${Z}</b> · période ${p}, colonne ${c}.<br>` +
      `Le noyau de l’atome ${de(nom)} contient <b>${Z} proton${s(Z)}</b> (${Z} charge${s(Z)} positive${s(Z)}). L’atome est neutre : il possède <b>${Z} électron${s(Z)}</b>.` + (plus ? '<br>' + plus : '');
  }

  // ---------- 4. Le courant électrique dans un métal : les électrons libres ----------
  function courant() {
    let atomes = '', electrons = '';
    [110, 185, 260, 335, 410].forEach((x) => { atomes += cercle(x, 65, 29, 'class="orbite"') + cercle(x, 65, 12, 'class="ion"') + `<path d="M${x - 4} 65 h8 M${x} 61 v8" class="signe"/>`; });
    for (let i = 0; i < 16; i++) electrons += '<circle r="5" class="electron el"/>';
    const fleche = (x1, x2, y, k) => `<path d="M${x1} ${y} H${x2} m${x2 > x1 ? -9 : 9} -6 l${x2 > x1 ? 9 : -9} 6 l${x2 > x1 ? -9 : 9} 6" class="fleche ${k}"/>`;
    return '<div class="pc3 pc3-courant" data-etat="off"><p class="choix"><button data-courant="off" class="actif">Interrupteur ouvert</button><button data-courant="on">Interrupteur fermé</button></p>' +
      svg(520, 300,
        '<path d="M70 65 H30 V250 H110 M170 250 H215 M335 250 H490 V65 H450" class="t"/>' +
        '<rect x="70" y="20" width="380" height="90" rx="14" class="metal"/>' + atomes + electrons +
        '<text x="260" y="14" text-anchor="middle" class="s">fil de métal (très agrandi)</text>' +
        '<circle cx="30" cy="170" r="17" class="lampe"/><path d="M18 158 L42 182 M42 158 L18 182" class="t fin"/>' +
        '<path d="M110 250 L163 222" class="t inter-ouvert"/><path d="M110 250 H170" class="t inter-ferme"/><circle cx="110" cy="250" r="3.5" class="p"/><circle cx="170" cy="250" r="3.5" class="p"/>' +
        '<rect x="225" y="226" width="110" height="48" rx="8" class="pile"/><rect x="215" y="240" width="10" height="20" rx="2" class="pile"/>' +
        '<text x="240" y="258" style="font-size:24px;font-weight:800">+</text><text x="310" y="257" style="font-size:24px;font-weight:800">–</text>' +
        '<g class="si-on">' + fleche(440, 90, 136, 'vert') + '<text x="260" y="156" text-anchor="middle" class="s">déplacement des électrons libres : du – vers le +</text>' +
        fleche(90, 440, 184, 'rouge') + '<text x="260" y="204" text-anchor="middle" class="s">sens conventionnel du courant : du + vers le –</text></g>', 620) +
      '<p class="resultat">Interrupteur <b>ouvert</b> : le courant ne circule pas. Les électrons libres se déplacent de façon <b>aléatoire</b> (désordonnée) dans le métal.</p></div>';
  }
  const MESSAGES = {
    off: 'Interrupteur <b>ouvert</b> : le courant ne circule pas. Les électrons libres se déplacent de façon <b>aléatoire</b> (désordonnée) dans le métal.',
    on: 'Interrupteur <b>fermé</b> : le courant circule. Les électrons libres se déplacent <b>tous dans le même sens</b>, du – vers le +, donc en <b>sens inverse</b> du sens conventionnel du courant.',
  };
  const mouvements = new Map(); // un tableau d'électrons par schéma
  function animer() {
    mouvements.forEach((es, zone) => {
      if (!zone.isConnected) { mouvements.delete(zone); return; }
      const ferme = zone.dataset.etat === 'on';
      es.forEach((e) => {
        if (ferme) {
          e.vx += (-1.5 - e.vx) * 0.08; e.vy = e.vy * 0.9 + (Math.random() - 0.5) * 0.25;
        } else {
          e.vx = e.vx * 0.96 + (Math.random() - 0.5) * 0.5; e.vy = e.vy * 0.96 + (Math.random() - 0.5) * 0.5;
        }
        e.x += e.vx; e.y += e.vy;
        if (e.y < 28) { e.y = 28; e.vy = Math.abs(e.vy); }
        if (e.y > 102) { e.y = 102; e.vy = -Math.abs(e.vy); }
        if (ferme) { if (e.x < 78) e.x = 442; } else {
          if (e.x < 78) { e.x = 78; e.vx = Math.abs(e.vx); }
          if (e.x > 442) { e.x = 442; e.vx = -Math.abs(e.vx); }
        }
        e.noeud.setAttribute('cx', e.x.toFixed(1)); e.noeud.setAttribute('cy', e.y.toFixed(1));
      });
    });
    requestAnimationFrame(animer);
  }

  // ---------- Entraînement : composition d'un atome tiré au hasard ----------
  const BANQUE = [['H', 'hydrogène', 1, 1], ['He', 'hélium', 2, 4], ['Li', 'lithium', 3, 7], ['Be', 'béryllium', 4, 9], ['B', 'bore', 5, 11], ['C', 'carbone', 6, 12], ['C', 'carbone', 6, 14],
    ['N', 'azote', 7, 14], ['O', 'oxygène', 8, 16], ['O', 'oxygène', 8, 18], ['F', 'fluor', 9, 19], ['Ne', 'néon', 10, 20], ['Na', 'sodium', 11, 23], ['Mg', 'magnésium', 12, 24],
    ['Al', 'aluminium', 13, 27], ['Si', 'silicium', 14, 28], ['P', 'phosphore', 15, 31], ['S', 'soufre', 16, 32], ['Cl', 'chlore', 17, 35], ['Cl', 'chlore', 17, 37], ['Ar', 'argon', 18, 40],
    ['K', 'potassium', 19, 39], ['Ca', 'calcium', 20, 40], ['Fe', 'fer', 26, 56], ['Ni', 'nickel', 28, 58], ['Cu', 'cuivre', 29, 63], ['Cu', 'cuivre', 29, 65], ['Zn', 'zinc', 30, 64],
    ['Ag', 'argent', 47, 107], ['I', 'iode', 53, 127], ['Au', 'or', 79, 197], ['U', 'uranium', 92, 238]];
  const entrainement = () => '<div class="pc3 pc3-train"><p class="question"></p><div class="champs">' +
    [['p', 'Protons'], ['n', 'Neutrons'], ['e', 'Électrons']].map(([c, t]) => `<label>${t}<input type="number" inputmode="numeric" min="0" data-champ="${c}"></label>`).join('') +
    '</div><p><button data-train="verifier">Vérifier</button><button class="secondaire" data-train="suivant">Un autre atome</button></p><div class="resultat"></div><p class="compteur score"></p></div>';
  function nouvelAtome(zone) {
    let i;
    do { i = Math.floor(Math.random() * BANQUE.length); } while (String(i) === zone.dataset.atome);
    const [X, nom, Z, A] = BANQUE[i];
    zone.dataset.atome = i;
    zone.dataset.fait = '';
    zone.querySelector('.question').innerHTML = `Donne la composition de l’atome ${de(nom)} <span class="grand-symbole">${n(A, Z, X)}</span>`;
    zone.querySelectorAll('input').forEach((c) => { c.value = ''; c.className = ''; });
    zone.querySelector('.resultat').innerHTML = '';
  }
  function verifier(zone) {
    const [X, nom, Z, A] = BANQUE[+zone.dataset.atome], attendu = { p: Z, n: A - Z, e: Z };
    let juste = true;
    zone.querySelectorAll('input').forEach((c) => {
      const ok = c.value !== '' && +c.value === attendu[c.dataset.champ];
      c.className = ok ? 'juste' : 'faux';
      if (!ok) juste = false;
    });
    if (!zone.dataset.fait) { // seul le premier essai compte
      zone.dataset.fait = '1';
      zone.dataset.total = (+zone.dataset.total || 0) + 1;
      if (juste) zone.dataset.bons = (+zone.dataset.bons || 0) + 1;
    }
    zone.querySelector('.resultat').innerHTML = `<p class="${juste ? 'bon' : 'faible'}">${juste ? '✓ Bravo !' : '✗ Pas tout à fait.'}</p>` +
      `<p>Z = ${Z} (en bas) : <b>${Z} proton${s(Z)}</b>. L’atome est neutre : <b>${Z} électron${s(Z)}</b>. A = ${A} nucléon${s(A)} (en haut) : ${A} − ${Z} = <b>${A - Z} neutron${s(A - Z)}</b>.</p>`;
    zone.querySelector('.score').textContent = 'Réussis du premier coup : ' + (+zone.dataset.bons || 0) + ' / ' + zone.dataset.total;
  }

  // ---------- Mise en route : les schémas sont insérés dans la page par chapitre.js ----------
  function preparer() {
    document.querySelectorAll('.pc3-train:not([data-atome])').forEach(nouvelAtome);
    document.querySelectorAll('.pc3-courant').forEach((zone) => {
      if (mouvements.has(zone)) return;
      mouvements.set(zone, [...zone.querySelectorAll('.el')].map((noeud) =>
        ({ noeud, x: 78 + Math.random() * 364, y: 28 + Math.random() * 74, vx: 0, vy: 0 })));
    });
  }
  new MutationObserver(preparer).observe(document.documentElement, { childList: true, subtree: true });
  requestAnimationFrame(animer);

  document.addEventListener('click', (ev) => {
    const b = ev.target.closest('.pc3 [data-modele], .pc3 [data-atome], .pc3 [data-courant], .pc3 [data-train], .pc3-tp td[data-z]');
    if (!b) return;
    const zone = b.closest('.pc3'), d = b.dataset;
    const activer = () => zone.querySelectorAll('.choix button, td[data-z]').forEach((x) => x.classList.toggle('actif', x === b));
    if (d.modele !== undefined) {
      activer();
      zone.querySelector('.dessin').innerHTML = svg(200, 200, MODELES[d.modele].dessin(), 240);
      zone.querySelector('.fiche').innerHTML = ficheModele(d.modele);
    } else if (d.z) {
      activer();
      zone.querySelector('.resultat').innerHTML = ficheElement(+d.z);
    } else if (d.courant) {
      activer();
      zone.dataset.etat = d.courant;
      zone.querySelector('.resultat').innerHTML = MESSAGES[d.courant];
    } else if (d.train) {
      if (d.train === 'verifier') verifier(zone); else nouvelAtome(zone);
    } else if (b.tagName === 'BUTTON' && d.atome !== undefined) {
      activer();
      const a = ATOMES[d.atome];
      zone.querySelector('.dessin').innerHTML = dessinAtome(a[2], a[3] - a[2]);
      zone.querySelector('.fiche').innerHTML = ficheAtome(+d.atome);
    }
  });

  // =====================================================================================
  // Chapitre 3 – Les ions
  // PC3.f('SO4', '2−') : formule d'un ion. PC3.conductivite(), PC3.ion(), PC3.tests() : schémas du cours.
  // PC3.jeu('ion') et PC3.jeu('solution') : entraînements sans fin.
  // =====================================================================================
  const f = (formule, charge) => formule.replace(/\d/g, '<sub>$&</sub>') + (charge ? `<sup>${charge}</sup>` : '');
  const bouton = (act, v, texte, actif) => `<button data-act="${act}" data-v="${v}"${actif ? ' class="actif"' : ''}>${texte}</button>`;

  // ---------- Test de conductivité : eau sucrée (molécules) ou eau salée (ions) ----------
  const SOLUTIONS = {
    sucre: 'La lampe reste <b>éteinte</b> : l’eau sucrée ne conduit pas le courant. Elle ne contient que des <b>molécules</b>, électriquement neutres : c’est une solution moléculaire.',
    sel: 'La lampe <b>brille</b> : l’eau salée conduit le courant. Elle contient des <b>ions</b> : c’est une solution ionique. Les ions positifs Na<sup>+</sup> se déplacent dans le sens conventionnel du courant, les ions négatifs Cl<sup>−</sup> dans le sens opposé.',
  };
  function conductivite() {
    let parts = '';
    for (let i = 0; i < 12; i++) parts += '<g class="part mol"><circle r="7"/></g>';
    for (let i = 0; i < 6; i++) parts += '<g class="part cat"><circle r="7.5"/><path d="M-3.5 0 h7 M0 -3.5 v7" class="signe"/></g><g class="part an"><circle r="7.5"/><path d="M-3.5 0 h7" class="signe"/></g>';
    return '<div class="pc3 pc3-solution" data-etat="sucre"><p class="choix">' + bouton('sol', 'sucre', 'Eau sucrée', true) + bouton('sol', 'sel', 'Eau salée') + '</p>' +
      svg(520, 310,
        '<rect x="141" y="186" width="238" height="103" class="liquide"/><path d="M134 165 L140 170 V290 H380 V170" class="t"/>' +
        '<path d="M250 30 H170 V140 M270 30 H350 V64 M350 96 V140" class="t"/><path d="M250 14 V46" class="t"/><path d="M270 21 V39" class="t epais"/>' +
        '<text x="236" y="16" style="font-weight:800">+</text><text x="277" y="16" style="font-weight:800">–</text>' +
        '<circle cx="350" cy="80" r="16" class="lampe"/><path d="M339 69 L361 91 M361 69 L339 91" class="t fin"/>' +
        '<rect x="166" y="140" width="8" height="132" class="electrode"/><rect x="346" y="140" width="8" height="132" class="electrode"/>' + parts +
        '<g class="si-sel"><path d="M158 52 V112 m-6 -9 l6 9 l6 -9" class="fleche rouge"/><text x="150" y="78" text-anchor="end" class="s">sens conventionnel</text><text x="150" y="94" text-anchor="end" class="s">du courant</text>' +
        '<circle cx="402" cy="204" r="7" class="cat-l"/><text x="414" y="209" class="s">ion sodium Na⁺</text><circle cx="402" cy="230" r="7" class="an-l"/><text x="414" y="235" class="s">ion chlorure Cl⁻</text></g>' +
        '<g class="si-sucre"><circle cx="402" cy="204" r="7" class="mol-l"/><text x="414" y="209" class="s">molécule de</text><text x="414" y="225" class="s">saccharose</text></g>', 620) +
      `<p class="resultat">${SOLUTIONS.sucre}</p></div>`;
  }
  const solutions = new Map();
  function animerSolutions() {
    solutions.forEach((ps, zone) => {
      if (!zone.isConnected) { solutions.delete(zone); return; }
      const sel = zone.dataset.etat === 'sel';
      ps.forEach((p) => {
        const derive = sel ? p.signe * 0.55 : 0; // cations vers l'électrode reliée au –, anions vers celle reliée au +
        p.vx = p.vx * 0.9 + (Math.random() - 0.5) * 0.5 + derive * 0.1; p.vy = p.vy * 0.9 + (Math.random() - 0.5) * 0.5;
        p.x += p.vx; p.y += p.vy;
        if (p.y < 198) { p.y = 198; p.vy = Math.abs(p.vy); }
        if (p.y > 280) { p.y = 280; p.vy = -Math.abs(p.vy); }
        if (derive && (p.x > 337 || p.x < 183)) { p.x = p.signe > 0 ? 185 + Math.random() * 40 : 335 - Math.random() * 40; p.y = 200 + Math.random() * 78; }
        if (p.x < 183) { p.x = 183; p.vx = Math.abs(p.vx); }
        if (p.x > 337) { p.x = 337; p.vx = -Math.abs(p.vx); }
        p.noeud.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
      });
    });
    requestAnimationFrame(animerSolutions);
  }

  // ---------- Formation d'un ion : l'atome perd ou gagne des électrons, le noyau ne change pas ----------
  const IONS = [['Na', 'sodium', 11, -1, 'ion sodium'], ['K', 'potassium', 19, -1, 'ion potassium'], ['Ca', 'calcium', 20, -2, 'ion calcium'], ['Cu', 'cuivre', 29, -2, 'ion cuivre'],
    ['Zn', 'zinc', 30, -2, 'ion zinc'], ['Fe', 'fer', 26, -2, 'ion fer II (ferreux)'], ['Fe', 'fer', 26, -3, 'ion fer III (ferrique)'], ['Al', 'aluminium', 13, -3, 'ion aluminium'],
    ['Cl', 'chlore', 17, 1, 'ion chlorure'], ['F', 'fluor', 9, 1, 'ion fluorure']];
  const charge = (d) => (Math.abs(d) > 1 ? Math.abs(d) : '') + (d < 0 ? '+' : '−'); // d = électrons gagnés (négatif : perdus)
  function dessinIon(Z, nbE, positif) {
    const re = nbE > 20 ? 5 : 6.5;
    let e = '';
    for (let j = 0; j < nbE; j++) {
      const r = Math.sqrt(46 * 46 + (118 * 118 - 46 * 46) * (j + 0.5) / nbE), a = j * 2.39996;
      const x = (150 + r * Math.cos(a)).toFixed(1), y = (150 + r * Math.sin(a)).toFixed(1);
      e += `<circle cx="${x}" cy="${y}" r="${re}" class="electron"/><path d="M${x - 3} ${y} h6" class="signe"/>`;
    }
    return svg(300, 300, `<circle cx="150" cy="150" r="132" class="nuage ${positif === undefined ? '' : positif ? 'pos' : 'neg'}"/>` +
      `<g>${e}<animateTransform attributeName="transform" type="rotate" values="0 150 150;360 150 150" dur="40s" repeatCount="indefinite"/></g>` +
      `<circle cx="150" cy="150" r="27" class="noyau"/><text x="150" y="157" text-anchor="middle" class="noyau-t">${Z}+</text>`, 280);
  }
  function majIon(zone) {
    const [X, nom, Z, d, nomIon] = IONS[+zone.dataset.i], enIon = zone.dataset.forme === 'ion', nbE = enIon ? Z + d : Z, k = Math.abs(d);
    zone.querySelector('.dessin').innerHTML = dessinIon(Z, nbE, enIon ? d < 0 : undefined);
    zone.querySelector('.fiche').innerHTML = enIon
      ? `<p class="grand-symbole">${f(X, charge(d))}</p><p><b>${nomIon[0].toUpperCase() + nomIon.slice(1)}</b></p>` +
        `<p>L’atome ${de(nom)} a <b>${d < 0 ? 'perdu' : 'gagné'} ${k} électron${s(k)}</b>.</p>` +
        `<p><span class="pastille proton"></span> ${Z} protons : ${Z} charges positives (le noyau n’a pas changé)<br><span class="pastille electron"></span> ${Z} ${d < 0 ? '−' : '+'} ${k} = <b>${nbE} électrons</b> : ${nbE} charges négatives</p>` +
        `<p>Il y a ${k} charge${s(k)} ${d < 0 ? 'positive' : 'négative'}${s(k)} en excès : l’ion est <b>${d < 0 ? 'positif, c’est un cation' : 'négatif, c’est un anion'}</b>.</p>`
      : `<p class="grand-symbole">${X}</p><p><b>Atome ${de(nom)}</b></p>` +
        `<p><span class="pastille proton"></span> ${Z} protons : ${Z} charges positives<br><span class="pastille electron"></span> <b>${Z} électrons</b> : ${Z} charges négatives</p>` +
        '<p>Autant de charges positives que de charges négatives : l’atome est <b>électriquement neutre</b>.</p><p class="compteur">Touche « Ion » pour voir ce qui change.</p>';
  }
  const ion = () => '<div class="pc3 pc3-ion" data-i="0" data-forme="atome"><p class="choix">' + IONS.map((x, i) => bouton('ion', i, f(x[0], charge(x[3])), !i)).join('') + '</p>' +
    '<p class="choix">' + bouton('forme', 'atome', 'Atome', true) + bouton('forme', 'ion', 'Ion') + '</p><div class="duo"><div class="dessin"></div><div class="fiche"></div></div></div>';

  // ---------- Tests de reconnaissance des ions par précipitation ----------
  const TESTS = [['Fe', '2+', 'ion fer II', 'sulfate de fer II', '#dcefd9', 'vert', '#5f9a63'], ['Fe', '3+', 'ion fer III', 'sulfate de fer III', '#f7e3c2', 'rouille', '#b8561a'],
    ['Cu', '2+', 'ion cuivre II', 'sulfate de cuivre', '#cbe4fa', 'bleu', '#2f7fd6'], ['Zn', '2+', 'ion zinc', 'sulfate de zinc', '#edf4fa', 'blanc', '#ffffff'],
    ['Al', '3+', 'ion aluminium', 'sulfate d’aluminium', '#edf4fa', 'blanc', '#ffffff'], ['Cl', '−', 'ion chlorure', 'chlorure de sodium', '#edf4fa', 'blanc', '#ffffff']];
  function tests() {
    const a = hasard(5);
    let grains = '';
    for (let i = 0; i < 26; i++) grains += cercle((78 + a() * 44).toFixed(0), (176 + a() * 62).toFixed(0), (5 + a() * 5).toFixed(0), '');
    return '<div class="pc3 pc3-tests" data-ion="0" data-reactif="soude" data-verse="0" data-lumiere="0">' +
      '<p class="choix"><b>Solution à tester :</b><br>' + TESTS.map((t, i) => bouton('t-ion', i, f(t[0], t[1]), !i)).join('') + '</p>' +
      '<p class="choix"><b>Réactif :</b><br>' + bouton('t-reactif', 'soude', 'Hydroxyde de sodium (soude)', true) + bouton('t-reactif', 'argent', 'Nitrate d’argent') + '</p>' +
      '<div class="duo"><div class="dessin">' + svg(200, 270,
        '<path d="M72 92 V220 A28 28 0 0 0 128 220 V92Z" class="liquide"/><g class="precipite">' + grains + '</g>' +
        '<path d="M70 30 V220 A30 30 0 0 0 130 220 V30" class="t"/><path d="M95 0 V34 L100 44 L105 34 V0" class="t fin"/><circle cx="100" cy="52" r="4.5" class="goutte"/>', 190) +
      '</div><div class="fiche"><p>' + bouton('t-verser', 1, 'Verser quelques gouttes') + '<button class="secondaire" data-act="t-lumiere" data-v="1" hidden>Exposer à la lumière</button></p><p class="resultat"></p></div></div></div>';
  }
  function majTests(zone) {
    const d = zone.dataset, t = TESTS[+d.ion], soude = d.reactif === 'soude', verse = d.verse === '1', lumiere = d.lumiere === '1';
    const positif = soude ? +d.ion < 5 : +d.ion === 5, nomIon = `${t[2]} ${f(t[0], t[1])}`;
    zone.querySelector('.liquide').style.fill = t[4];
    const p = zone.querySelector('.precipite');
    p.style.opacity = verse && positif ? 1 : 0;
    p.style.fill = lumiere ? '#3d3d3d' : t[6];
    zone.querySelector('[data-act="t-lumiere"]').hidden = !(verse && positif && !soude);
    let m = `Tube : solution de ${t[3]}. Verse quelques gouttes ${soude ? 'd’hydroxyde de sodium' : 'de nitrate d’argent'}.`;
    if (verse && !positif) m = `<b>Aucun précipité</b> : le test est négatif. ${soude ? 'L’hydroxyde de sodium' : 'Le nitrate d’argent'} ne permet pas de mettre en évidence l’${nomIon}.`;
    else if (verse && lumiere) m = 'Le précipité blanc <b>noircit à la lumière</b> : de l’argent métallique se forme. C’est bien l’ion chlorure Cl<sup>−</sup>.';
    else if (verse && +d.ion === 3 || verse && +d.ion === 4) m = `Précipité <b>blanc</b>. Attention : l’ion zinc Zn<sup>2+</sup> et l’ion aluminium Al<sup>3+</sup> donnent tous les deux un précipité blanc avec la soude. On ne peut pas dire lequel est présent !`;
    else if (verse && !soude) m = 'Précipité <b>blanc</b> : la solution contient des ions chlorure Cl<sup>−</sup>. Expose-le à la lumière pour confirmer.';
    else if (verse) m = `Précipité <b>${t[5]}</b> : la solution contient l’${nomIon}.`;
    zone.querySelector('.resultat').innerHTML = m;
  }

  // ---------- Entraînements sans fin (composition d'un ion, solution ionique équilibrée) ----------
  const champ = (c, texte) => `<label>${texte}<input type="number" inputmode="numeric" min="0" data-champ="${c}"></label>`;
  const CATIONS = [['Na', 1, 'de sodium'], ['K', 1, 'de potassium'], ['Cu', 2, 'de cuivre'], ['Zn', 2, 'de zinc'], ['Fe', 2, 'de fer II'], ['Fe', 3, 'de fer III'], ['Al', 3, 'd’aluminium'], ['Ag', 1, 'd’argent']];
  const ANIONS = [['Cl', 1, 'chlorure'], ['SO4', 2, 'sulfate'], ['NO3', 1, 'nitrate'], ['HO', 1, 'hydroxyde']];
  const COUPLES = [];
  CATIONS.forEach((c, i) => ANIONS.forEach((a, j) => {
    if (c[0] === 'Ag' ? a[0] === 'NO3' : a[0] === 'HO' ? c[1] === 1 : true) COUPLES.push([i, j]);
  }));
  const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
  const JEUX = {
    ion: {
      nb: IONS.length,
      question: (i) => `Voici l’${IONS[i][4]} <span class="grand-symbole">${f(IONS[i][0], charge(IONS[i][3]))}</span> (numéro atomique Z = ${IONS[i][2]}).`,
      champs: () => champ('p', 'Protons') + champ('e', 'Électrons') + '<label>Cation ou anion ?<select data-champ="t"><option value="">…</option><option>cation</option><option>anion</option></select></label>',
      attendu: (i) => ({ p: IONS[i][2], e: IONS[i][2] + IONS[i][3], t: IONS[i][3] < 0 ? 'cation' : 'anion' }),
      explication: (i) => { const [X, , Z, d] = IONS[i], k = Math.abs(d); return `Z = ${Z} : <b>${Z} protons</b> (le noyau ne change pas). La charge « ${charge(d)} » indique que l’atome a ${d < 0 ? 'perdu' : 'gagné'} ${k} électron${s(k)} : ${Z} ${d < 0 ? '−' : '+'} ${k} = <b>${Z + d} électrons</b>. L’ion ${f(X, charge(d))} est ${d < 0 ? 'positif : c’est un <b>cation</b>' : 'négatif : c’est un <b>anion</b>'}.`; },
    },
    solution: {
      nb: COUPLES.length,
      ions: (i) => { const c = CATIONS[COUPLES[i][0]], a = ANIONS[COUPLES[i][1]]; return { c, a, fc: f(c[0], charge(-c[1])), fa: f(a[0], charge(a[1])), nc: a[1] / pgcd(c[1], a[1]), na: c[1] / pgcd(c[1], a[1]) }; },
      question: (i) => { const x = JEUX.solution.ions(i); return `Donne la composition équilibrée de la solution de <b>${x.a[2]} ${x.c[2]}</b>, qui contient les ions ${x.fc} et ${x.fa}. Écris 1 s’il n’y a qu’un seul ion.`; },
      champs: (i) => { const x = JEUX.solution.ions(i); return `<span class="formule">( <input type="number" inputmode="numeric" min="1" data-champ="c"> ${x.fc} + <input type="number" inputmode="numeric" min="1" data-champ="a"> ${x.fa} )</span>`; },
      attendu: (i) => { const x = JEUX.solution.ions(i); return { c: x.nc, a: x.na }; },
      explication: (i) => { const x = JEUX.solution.ions(i), q = x.nc * x.c[1]; return `La solution doit être électriquement neutre : ${x.nc} × ${x.c[1]} = ${q} charge${s(q)} positive${s(q)} et ${x.na} × ${x.a[1]} = ${q} charge${s(q)} négative${s(q)}. Composition : <b>(${x.nc > 1 ? x.nc + ' ' : ''}${x.fc} + ${x.na > 1 ? x.na + ' ' : ''}${x.fa})</b>.`; },
    },
  };
  const jeu = (type) => `<div class="pc3 pc3-jeu" data-jeu="${type}"><p class="question"></p><div class="champs"></div><p><button data-act="j-verifier" data-v="1">Vérifier</button><button class="secondaire" data-act="j-suivant" data-v="1">Une autre question</button></p><div class="resultat"></div><p class="compteur score"></p></div>`;
  function nouvelleQuestion(zone) {
    const J = JEUX[zone.dataset.jeu];
    let i;
    do { i = Math.floor(Math.random() * J.nb); } while (String(i) === zone.dataset.n);
    zone.dataset.n = i;
    zone.dataset.fait = '';
    zone.querySelector('.question').innerHTML = J.question(i);
    zone.querySelector('.champs').innerHTML = J.champs(i);
    zone.querySelector('.resultat').innerHTML = '';
  }
  function verifierQuestion(zone) {
    const J = JEUX[zone.dataset.jeu], i = +zone.dataset.n, attendu = J.attendu(i);
    let juste = true;
    zone.querySelectorAll('[data-champ]').forEach((c) => {
      const ok = c.value.trim() !== '' && String(attendu[c.dataset.champ]) === c.value.trim().replace(/^0+(?=\d)/, '');
      c.className = ok ? 'juste' : 'faux';
      if (!ok) juste = false;
    });
    if (!zone.dataset.fait) {
      zone.dataset.fait = '1';
      zone.dataset.total = (+zone.dataset.total || 0) + 1;
      if (juste) zone.dataset.bons = (+zone.dataset.bons || 0) + 1;
    }
    zone.querySelector('.resultat').innerHTML = `<p class="${juste ? 'bon' : 'faible'}">${juste ? '✓ Bravo !' : '✗ Pas tout à fait.'}</p><p>${J.explication(i)}</p>`;
    zone.querySelector('.score').textContent = 'Réussis du premier coup : ' + (+zone.dataset.bons || 0) + ' / ' + zone.dataset.total;
  }

  function preparerIons() {
    document.querySelectorAll('.pc3-ion:not([data-pret]), .pc3-tests:not([data-pret]), .pc3-jeu:not([data-pret])').forEach((zone) => {
      zone.dataset.pret = '1';
      if (zone.matches('.pc3-ion')) majIon(zone); else if (zone.matches('.pc3-tests')) majTests(zone); else nouvelleQuestion(zone);
    });
    document.querySelectorAll('.pc3-solution').forEach((zone) => {
      if (solutions.has(zone)) return;
      solutions.set(zone, [...zone.querySelectorAll('.part')].map((noeud) =>
        ({ noeud, signe: noeud.classList.contains('cat') ? 1 : noeud.classList.contains('an') ? -1 : 0, x: 185 + Math.random() * 150, y: 200 + Math.random() * 78, vx: 0, vy: 0 })));
    });
  }
  new MutationObserver(preparerIons).observe(document.documentElement, { childList: true, subtree: true });
  requestAnimationFrame(animerSolutions);

  document.addEventListener('click', (ev) => {
    const b = ev.target.closest('.pc3 [data-act]');
    if (!b) return;
    const zone = b.closest('.pc3'), act = b.dataset.act, v = b.dataset.v, d = zone.dataset;
    const activer = () => b.parentNode.querySelectorAll('button').forEach((x) => x.classList.toggle('actif', x === b));
    if (act === 'sol') { activer(); d.etat = v; zone.querySelector('.resultat').innerHTML = SOLUTIONS[v]; }
    else if (act === 'ion') { activer(); d.i = v; majIon(zone); }
    else if (act === 'forme') { activer(); d.forme = v; majIon(zone); }
    else if (act === 't-ion' || act === 't-reactif') { activer(); d[act === 't-ion' ? 'ion' : 'reactif'] = v; d.verse = '0'; d.lumiere = '0'; majTests(zone); }
    else if (act === 't-verser') {
      d.verse = '1'; d.lumiere = '0';
      zone.classList.remove('coule'); void zone.offsetWidth; zone.classList.add('coule'); // relance l'animation des gouttes
      majTests(zone);
    } else if (act === 't-lumiere') { d.lumiere = '1'; majTests(zone); }
    else if (act === 'j-verifier') verifierQuestion(zone);
    else if (act === 'j-suivant') nouvelleQuestion(zone);
  });

  window.PC3 = { n, modeles, atome, tableau, courant, entrainement, mystere, f, conductivite, ion, tests, jeu };
})();

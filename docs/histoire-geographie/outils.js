// Outils des leçons d'histoire-géographie : cartes redessinées (planisphère des grandes métropoles),
// entraînement « placer les métropoles », schémas. Les cartes du manuel ne sont pas reprises en image.
(function () {
  window.LECONS = { chapitres: {} };
  const S = (w, h, c, max, cls) => `<svg class="fig ${cls || ''}" viewBox="0 0 ${w} ${h}" style="max-width:${max || w}px" role="img">${c}</svg>`;
  const mil = 'text-anchor="middle"';
  const melange = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- Terres (contours très simplifiés, en longitude / latitude) ----------
  const TERRES = [
    // Amérique du Nord et centrale
    [[-168, 66], [-156, 71], [-130, 70], [-110, 68], [-95, 72], [-82, 70], [-85, 65], [-94, 60], [-92, 57], [-82, 55], [-79, 51], [-77, 57], [-78, 62], [-65, 60], [-56, 52], [-60, 47], [-66, 45], [-70, 42], [-74, 40], [-76, 35], [-81, 31], [-80, 25], [-82, 27], [-83, 29.5], [-90, 30], [-97, 27], [-97, 19], [-91, 18.5], [-90, 21], [-87, 21], [-88, 16], [-83.5, 15], [-83, 10], [-79, 9.5], [-77, 8], [-80, 7.5], [-86, 11], [-94, 16], [-105, 20], [-106, 23], [-112, 30], [-109.5, 23], [-115, 30], [-118, 34], [-124, 40], [-124, 48], [-130, 55], [-140, 60], [-152, 59], [-162, 55], [-158, 59], [-165, 61]],
    [[-45, 60], [-40, 65], [-22, 70], [-20, 80], [-35, 83], [-60, 82], [-70, 77], [-58, 75], [-53, 67]], // Groenland
    [[-84.5, 22], [-80, 23], [-74.5, 20.2], [-77.5, 19.9], [-79, 21.5]], // Cuba
    [[-74.3, 19.8], [-69, 19.5], [-68.5, 18.3], [-74.3, 18.3]],
    // Amérique du Sud
    [[-77, 8], [-72, 12], [-62, 10.5], [-52, 5], [-50, 0], [-44, -2.5], [-35, -6], [-39, -15], [-41, -22], [-48, -27], [-53.5, -34], [-58, -35], [-57.5, -38], [-65, -41], [-66, -46], [-69, -52], [-68, -55], [-74, -52], [-75, -45], [-72, -30], [-70, -18], [-76, -14], [-81, -5], [-80, 1]],
    // Europe et Asie
    [[-9, 37], [-9, 43], [-2, 43.5], [-1, 46], [-4.5, 48.5], [-1.5, 48.7], [2, 51], [4, 52], [8, 54], [8.5, 57], [10.5, 57.5], [10, 54.5], [14, 54], [19, 54.5], [21, 57], [24, 57.5], [23, 59.5], [28, 59.5], [30, 60], [25, 60], [21, 61], [21, 63], [25, 65.5], [22, 66], [17, 62], [18, 60], [16, 56], [13, 56], [11, 59], [5, 59], [5, 62], [13, 67], [20, 70], [28, 71], [40, 67], [33, 66], [38, 64], [44, 66], [55, 68.5], [68, 68.5], [73, 72], [82, 73], [100, 77], [113, 74], [130, 71], [140, 73], [160, 70], [170, 69], [180, 69], [180, 65], [177, 62], [170, 60], [163, 58], [162, 55], [156, 51], [156, 57], [160, 61], [155, 59], [143, 59], [135, 55], [141, 53], [140, 48], [135, 44], [131, 43], [129.5, 41], [127.5, 39.5], [129.5, 37], [129, 35], [126.5, 34.5], [126.5, 37.5], [125, 38], [125, 39.8], [121.5, 39], [122, 40.7], [118, 39], [119, 37.3], [122.5, 37.2], [120, 35.5], [121, 32], [122, 30], [120, 27], [118, 24.5], [114, 22.3], [110, 21], [108, 21.7], [106, 19], [108.5, 15], [109.3, 12], [106.5, 9.5], [105, 8.7], [105, 10.5], [103, 11], [100.5, 13.5], [99.3, 10], [103.3, 5], [104, 1.4], [101.5, 2.8], [100.3, 6], [98.3, 8], [98.5, 12], [97.5, 16.5], [95, 16], [94.3, 18.5], [92, 21], [91.5, 22.7], [89, 22], [87, 21.5], [86, 20], [82, 16.5], [80, 15], [80.2, 11], [77.5, 8], [76, 10], [74, 15], [72.8, 19], [72.5, 21.5], [70, 21], [69, 22.5], [67, 24.5], [62, 25.2], [57, 25.7], [56.5, 27], [51, 28], [48, 30], [50, 26.5], [51.5, 24], [56, 24.5], [59.8, 22.5], [55, 17], [45, 12.7], [43, 12.7], [42.5, 16.5], [39, 21], [35, 28], [34.3, 31.3], [36, 36], [32, 36.3], [27.5, 37], [26.5, 39.5], [29, 41], [33, 42], [38, 41], [41.5, 41.5], [39, 44], [37.5, 45.5], [35, 46], [33.5, 45], [30.5, 46.5], [28, 43.5], [28, 41], [26, 40.8], [24, 40.5], [23, 38], [21.5, 37], [19.5, 40.5], [19, 42.5], [14, 45.2], [12.5, 45.5], [12.5, 44], [16, 42], [18.5, 40.2], [16.5, 39.8], [16, 38], [15.5, 40], [12, 42], [10, 44], [7, 43.7], [3, 43.2], [3, 41.5], [0, 40], [-0.5, 38], [-2, 36.8], [-5.5, 36]],
    [[-5.5, 50], [1.3, 51.2], [1.5, 52.8], [-0.5, 54.5], [-2, 57.5], [-4, 58.5], [-6, 57], [-5, 54.8], [-3, 54], [-4.5, 53], [-5, 51.7], [-3, 51.3]], // Grande-Bretagne
    [[-10, 52], [-6, 52], [-6, 55], [-8, 55], [-10, 54]],
    [[-24, 65.5], [-14, 65], [-15, 66.5], [-22, 66.5]],
    // Afrique
    [[-6, 35.8], [10, 37], [11, 33.5], [20, 32], [25, 32], [32, 31], [34, 28], [37, 22], [43, 12], [51, 12], [48, 5], [40, -3], [39, -10], [40, -16], [35, -24], [32, -29], [27, -34], [19, -35], [15, -27], [12, -17], [13, -8], [9, -1], [9, 4], [5, 6], [-4, 5], [-8, 4], [-13, 8], [-17, 15], [-16, 21], [-13, 27], [-10, 30]],
    [[44, -25], [47, -25], [50, -15], [49, -12], [44, -17]], // Madagascar
    // Asie : îles
    [[80, 9.7], [81.8, 7.5], [81, 6], [79.8, 7]],
    [[121, 25], [122, 25], [121, 22], [120, 23]],
    [[108.7, 19.5], [110.5, 20], [111, 19], [109.5, 18.2]],
    [[130, 31.3], [131.5, 31.5], [132, 33.5], [134.5, 33.7], [136, 33.5], [137, 34.7], [139, 35], [140.8, 35.7], [141, 38], [142, 39.5], [141.5, 41.3], [140, 40.8], [139.7, 38.5], [137, 37], [136, 36], [133, 35.5], [131, 34.3], [129.7, 33]], // Japon
    [[140, 41.5], [141, 42.5], [143, 42], [145.5, 43.3], [144, 44.2], [141.8, 45.4], [141.5, 43.2], [140.3, 43]],
    [[142, 46], [143.5, 46.5], [143, 53], [142, 54]],
    [[95.3, 5.5], [97.5, 5.2], [100.5, 2], [103.5, -1], [106, -3.5], [105.7, -5.8], [104, -5.5], [101, -2.5], [98.7, 1.7]], // Sumatra
    [[105.2, -6.8], [106.7, -6], [108.5, -6.7], [111, -6.4], [114.5, -7.7], [114.3, -8.7], [108.5, -7.8], [106.5, -7.4]], // Java
    [[109, 1.5], [111.5, 2.5], [113, 3.5], [115.5, 5.5], [117, 7], [119, 5], [117.7, 3], [118, 1], [116.5, -1.5], [116, -4], [114.5, -4], [111.5, -3.3], [110, -1.5]], // Bornéo
    [[119.5, 0.5], [121, 1.2], [125, 1.5], [123, 0.4], [120.5, 0.3], [121.5, -1], [123, -1], [122, -3], [122.5, -5], [120.5, -5.5], [120.3, -3], [119, -3]],
    [[120.5, 18.5], [122.2, 18.4], [122, 16], [124, 13.8], [124, 12.6], [122, 13.8], [121, 13.7], [120, 15]], // Luçon
    [[122, 7], [123.5, 8.5], [125.5, 9.7], [126.5, 7.5], [125.5, 6], [124, 6.5]],
    [[131, -0.8], [134, -0.8], [135, -3.3], [138, -1.7], [141, -2.6], [145, -4.3], [147.7, -6], [147, -7], [150.5, -10.5], [147, -10], [143, -8.5], [141, -9.1], [138, -8.3], [138, -6], [133, -4], [132, -2.8]],
    // Océanie
    [[114, -22], [114, -34], [118, -35], [124, -33], [131, -31.5], [135, -34.5], [138, -35], [141, -38], [147, -39], [150, -37], [153, -28], [146, -19], [142.5, -11], [141, -17], [136, -12], [130, -12], [125, -14]],
    [[145, -41], [148, -41], [148, -43.5], [146, -43.5]],
    [[173, -35], [178, -38], [175, -41], [174.5, -39]],
    [[173, -41], [174, -42], [170, -46], [167, -46], [168, -44]],
  ];

  // ---------- Les grandes métropoles de la carte du manuel (p. 198-199) ----------
  // z : carte où le nom est écrit (monde, ou zoom sur l'Asie). top : fait partie des 10 premières métropoles mondiales.
  // e : étiquette [dx, dy, ancrage]. d : léger décalage du point quand deux villes se touchent.
  const V = (id, nom, pays, cont, lon, lat, z, e, top, d) => ({ id, nom, pays, cont, lon, lat, z, e, top: !!top, d: d || [0, 0] });
  const VILLES = [
    V('la', 'Los Angeles', 'États-Unis', 'Amérique', -118.2, 34, 'monde', [-8, 4, 'end']),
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
    ['ÉTATS-UNIS', -99, 39, 'monde'], ['MEXIQUE', -102.5, 25.5, 'monde'], ['COLOMBIE', -59, 4.3, 'monde'], ['BRÉSIL', -52, -9, 'monde'], ['ARGENTINE', -67, -43, 'monde'],
    ['ROYAUME-UNI', -20, 58.5, 'monde'], ['FRANCE', 3.5, 42.6, 'monde'], ['RUSSIE', 75, 62, 'monde'], ['TURQUIE', 45, 39.3, 'monde'], ['ÉGYPTE', 30, 23.3, 'monde'],
    ['NIGERIA', 7.5, 11, 'monde'], ['RD CONGO', 28, -1.5, 'monde'],
    ['PAKISTAN', 67.5, 29, 'asie'], ['INDE', 78.5, 18.3, 'asie'], ['BANGLADESH', 90.5, 19.3, 'asie'], ['THAÏLANDE', 101.5, 17.5, 'asie'], ['INDONÉSIE', 114, -1.2, 'asie'],
    ['CHINE', 104, 35.5, 'asie'], ['CORÉE DU SUD', 126.5, 33.2, 'asie'], ['JAPON', 145, 40.5, 'asie'], ['PHILIPPINES', 130, 11, 'asie'],
  ];
  const ZONES = {
    monde: { lon0: -150, lat0: 72, k: 2.73, w: 901, h: 328, r: 4.3 },
    asie: { lon0: 58, lat0: 47, k: 8, w: 736, h: 472, r: 6.5 },
  };

  // Carte d'une zone. o.cible : métropole entourée (entraînement). o.nomCible : son nom est affiché. o.muette : aucun nom.
  function carte(zone, o) {
    o = o || {};
    const Z = ZONES[zone], x = (lon) => ((lon - Z.lon0) * Z.k).toFixed(1), y = (lat) => ((Z.lat0 - lat) * Z.k).toFixed(1);
    let h = `<rect width="${Z.w}" height="${Z.h}" fill="#bfe6f7"/>`;
    h += TERRES.map((t) => `<polygon points="${t.map((p) => x(p[0]) + ',' + y(p[1])).join(' ')}"/>`).join('');
    h = h.replace(/<polygon/g, '<polygon class="terre"');
    // Équateur
    if (+y(0) < Z.h) h += `<line x1="0" x2="${Z.w}" y1="${y(0)}" y2="${y(0)}" class="equateur"/><text x="${Z.w - 6}" y="${y(0) - 5}" text-anchor="end" class="ocean">Équateur</text>`;
    const oceans = zone === 'monde'
      ? [['Océan Pacifique', -122, -8], ['Océan Atlantique', -32, 27], ['Océan Indien', 78, -25], ['Océan Pacifique', 160, 22]]
      : [['Océan Indien', 82, -3], ['Océan Pacifique', 140, 22]];
    oceans.forEach(([n, lo, la]) => { h += `<text x="${x(lo)}" y="${y(la)}" ${mil} class="ocean">${n}</text>`; });
    if (zone === 'monde') h += `<rect x="${x(58)}" y="${y(47)}" width="${92 * Z.k}" height="${59 * Z.k}" class="cadre"/><text x="${x(104)}" y="${+y(-12) + 13}" ${mil} class="ocean">Asie : voir le zoom</text>`;
    if (o.exo === 'pays') PAYS.filter((p) => p[3] === zone).forEach(([n, lo, la]) => {
      const lw = n.length * Z.r * 1.75 + 10, lh = Z.r * 3.6;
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
    return S(Z.w, Z.h, h, 1100, 'carte carte-' + zone);
  }

  // Les deux cartes à étudier, avec trois affichages : métropoles, métropoles + pays, carte muette (toucher un point pour vérifier).
  function cartes() {
    return '<div class="choisir cartes" data-etat="villes">' +
      '<p class="choix"><button class="actif" data-val="villes" data-msg="Les grandes métropoles. En <b>jaune</b> : les 10 premières métropoles mondiales.">Les métropoles</button>' +
      '<button data-val="pays" data-msg="En <b style=&quot;color:#c81e1e&quot;>MAJUSCULES ROUGES</b> : le pays de chaque métropole, comme sur ta carte d’évaluation.">Métropoles + pays</button>' +
      '<button data-val="muette" data-msg="Carte muette : dis le nom de la métropole et son pays, puis <b>touche le point</b> pour vérifier.">Carte muette</button></p>' +
      '<p class="resultat">Les grandes métropoles. En <b>jaune</b> : les 10 premières métropoles mondiales.</p>' +
      '<h4>Le monde</h4><div class="defile">' + carte('monde') + '</div>' +
      '<h4>Zoom sur l’Asie</h4><div class="defile">' + carte('asie') + '</div>' +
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
    z.querySelector('.jcarte').innerHTML = '<div class="defile">' + carte(v.z, { muette: true, cible: v.id, nomCible: !nom }) + '</div>';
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
  function exoGlisser(z, code) {
    const [zone, mode] = code.split('-');
    const noms = mode === 'pays' ? PAYS.filter((p) => p[3] === zone).map((p) => p[0]) : VILLES.filter((v) => v.z === zone).map((v) => v.nom);
    z.dataset.err = 0; z.dataset.reste = noms.length; z.dataset.code = code;
    z.querySelectorAll('[data-drop]').forEach((b) => b.classList.toggle('actif', b.dataset.drop === code));
    z.querySelector('.dzone').innerHTML =
      `<p>${mode === 'pays' ? 'Fais glisser chaque <b class="rouge">PAYS</b> dans le cadre rouge posé sur ce pays (aide-toi des métropoles).' : 'Fais glisser le nom de chaque <b>métropole</b> sur son point.'} Tu peux aussi toucher une étiquette, puis toucher sa place.</p>` +
      `<div class="plateau ${mode}">` + melange(noms).map((n) => `<button class="etq" data-id="${n}">${n}</button>`).join('') + '</div><p class="dscore"></p>' +
      `<div class="defile"><div class="dcarte ${mode}">` + carte(zone, { exo: mode }) + '</div></div>';
  }
  const distance = (r, x, y) => Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
  function deposer(z, chip, cx, cy) {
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

  window.HG = { carte, cartes, jeu, glisser, liste, croissance, newYork, mumbai, VILLES };
})();

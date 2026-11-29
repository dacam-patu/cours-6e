// Schémas de physique-chimie (SVG) : FIGPC.v('becher'), FIGPC.picto('toxique'), FIGPC.materiel([...])…
(function () {
  const S = (w, h, c, max) => `<svg class="fig" viewBox="0 0 ${w} ${h}" style="max-width:${max || w}px" role="img">${c}</svg>`;
  const T = (d, k = '') => `<path d="${d}" class="t ${k}"/>`;
  const txt = (x, y, s, extra = '') => `<text x="${x}" y="${y}" ${extra}>${s}</text>`;

  // Verrerie schématisée (comme sur la fiche du professeur), dans un cadre 80 × 110.
  const VERRE = {
    tube: ['Tube à essais', T('M30 10 V88 A10 10 0 0 0 50 88 V10')],
    becher: ['Bécher', T('M13 21 L18 25 V96 H62 V25')],
    verrePied: ['Verre à pied', T('M16 14 L40 62 L64 14 M40 62 V96 M24 96 H56')],
    ballonRond: ['Ballon à fond rond', T('M33 10 V42 A27 27 0 1 0 47 42 V10')],
    ballonPlat: ['Ballon à fond plat', T('M33 10 V42 A27 27 0 0 0 22 92 H58 A27 27 0 0 0 47 42 V10')],
    erlenmeyer: ['Erlenmeyer', T('M32 10 V40 L12 96 H68 L48 40 V10')],
    cristallisoir: ['Cristallisoir', T('M8 55 V96 H72 V55')],
    ampoule: ['Ampoule à décanter', T('M34 5 V16 C10 28 14 62 36 78 V104 M46 5 V16 C70 28 66 62 44 78 V104') + T('M29 88 H51', 'epais')],
    coupelle: ['Coupelle', T('M8 50 Q40 78 72 50')],
    entonnoir: ['Entonnoir avec filtre', T('M8 14 L37 56 V104 M72 14 L43 56 V104') + T('M15 19 L40 53 L65 19', 'fin tir')],
    eprouvette: ['Éprouvette graduée', T('M25 6 L30 10 V94 M50 10 V94 M30 94 H50 M18 100 H62') + T('M30 25 h8 M30 40 h8 M30 55 h8 M30 70 h8 M30 85 h8', 'fin')],
    fiole: ['Fiole jaugée', T('M35 8 V56 A24 24 0 0 0 22 96 H58 A24 24 0 0 0 45 56 V8') + T('M35 30 H45', 'fin')],
    potence: ['Potence', T('M14 102 H58 M26 102 V8 M26 30 H56') + T('M56 24 V36 M62 24 V36', 'fin')],
    agitateur: ['Agitateur', T('M37 8 H43 V102 H37Z')],
    spatule: ['Spatule', T('M40 8 V66 M34 66 H46 V98 Q40 106 34 98Z')],
    pince: ['Pince en bois', T('M6 50 L58 44 M6 62 L58 68 M6 50 V62 M58 40 Q76 56 58 72') + T('M30 47 V65', 'fin')],
    balance: ['Balance électronique', T('M10 70 H70 V100 H10Z M18 70 V62 H62 V70') + T('M26 80 H54 V92 H26Z', 'fin') + '<text x="40" y="90" text-anchor="middle" style="font-size:9px">0.0 g</text>'],
    chauffeBallon: ['Chauffe-ballon', T('M10 52 H70 V100 H10Z M22 52 A18 18 0 0 0 58 52') + '<circle cx="58" cy="86" r="5" class="t fin"/>'],
    bec: ['Bec électrique', T('M12 100 H68 L58 62 H22Z M28 62 V50 H52 V62') + T('M32 42 q-4 -6 0 -12 M40 42 q-4 -6 0 -12 M48 42 q-4 -6 0 -12', 'fin r')],
    pipette: ['Pipette', T('M38 4 V38 C30 44 30 64 38 70 V98 L40 106 L42 98 V70 C50 64 50 44 42 38 V4') + T('M38 22 h4', 'fin')],
  };
  const v = (nom, max) => S(80, 110, VERRE[nom][1], max || 90);
  const carte = (dessin, nom) => `<figure>${dessin}<figcaption>${nom}</figcaption></figure>`;
  const materiel = (noms) => '<div class="materiel">' + noms.map((n) => carte(v(n), VERRE[n][0])).join('') + '</div>';

  // Pictogrammes de danger simplifiés : losange rouge et symbole.
  const emoji = (s, taille, y) => txt(50, y || 62, s, `text-anchor="middle" style="font-size:${taille}px"`);
  const PICTO = {
    inflammable: ['Produit inflammable', 'Ça s’enflamme', emoji('🔥', 38)],
    comburant: ['Produit comburant', 'Ça fait brûler', emoji('🔥', 26, 48) + '<circle cx="50" cy="64" r="10" fill="none" stroke="#111" stroke-width="4"/><path d="M34 78 H66" stroke="#111" stroke-width="4"/>'],
    pression: ['Produit sous pression', 'Ça explose et ça brûle', '<g transform="rotate(-20 50 50)"><rect x="26" y="42" width="40" height="16" rx="7" fill="#111"/><rect x="64" y="47" width="12" height="6" fill="#111"/></g>'],
    explosif: ['Produit explosif', 'Ça explose', emoji('💥', 38)],
    corrosif: ['Produit corrosif', 'Ça ronge', emoji('🧪✋', 24, 58)],
    environnement: ['Produit dangereux pour l’environnement', 'Ça pollue', emoji('🌳🐟', 24, 58)],
    irritant: ['Produit irritant', 'Ça irrite', txt(50, 70, '!', 'text-anchor="middle" style="font-size:58px;font-weight:900;fill:#111"')],
    nocif: ['Produit nocif', 'C’est dangereux pour la santé', '<circle cx="50" cy="34" r="10" fill="#111"/><path d="M28 76 C28 54 38 48 50 48 C62 48 72 54 72 76Z" fill="#111"/>' + txt(50, 71, '✶', 'text-anchor="middle" style="font-size:22px;fill:#fff"')],
    toxique: ['Produit toxique', 'Ça empoisonne', emoji('☠️', 38)],
  };
  // Images originales des documents du professeur (dossier images/).
  const photo = (nom, alt, max) => `<img class="photo" src="images/${nom}.jpg" alt="${alt || ''}" loading="lazy"${max ? ` style="max-width:${max}px"` : ''}>`;
  const photos = (noms) => '<div class="photos">' + noms.map((n) => photo('mat-' + n, VERRE[n][0])).join('') + '</div>';
  const picto = (nom, max) => photo('picto-' + nom, PICTO[nom][0], max || 120);
  const pictos = () => '<div class="materiel">' + Object.keys(PICTO).map((n) =>
    carte(picto(n), `<b>${PICTO[n][0]}</b><br>${PICTO[n][1]}`)).join('') + '</div>';

  // ---------- Animations (SVG animé, tourne en boucle) ----------
  const A = (attr, values, dur, keyTimes, extra = '') =>
    `<animate attributeName="${attr}" values="${values}" dur="${dur}s" ${keyTimes ? `keyTimes="${keyTimes}"` : ''} repeatCount="indefinite" ${extra}/>`;
  const becher = (x, y, w, h) => T(`M${x - 6} ${y - 5} L${x} ${y} V${y + h} H${x + w} V${y}`);
  const eau = (x, y, w, h, c = '#8cc4ee', o = 0.45) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" opacity="${o}"/>`;
  let numero = 0;

  // Montage de filtration légendé : les gouttes tombent et le liquide filtré monte.
  function filtration(melange, filtrat) {
    const id = 'clip-erl-' + (++numero);
    return S(330, 200,
      `<clipPath id="${id}"><path d="M72 100 L48 180 H132 L108 100Z"/></clipPath>` +
      `<rect x="48" width="84" height="40" fill="#8cc4ee" opacity=".6" clip-path="url(#${id})">${A('y', '178;150;150', 10, '0;0.85;1')}</rect>` +
      T('M72 78 V100 L48 180 H132 L108 100 V78') +                       // erlenmeyer
      T('M52 20 L85 66 V120 M128 20 L95 66 V120') +                      // entonnoir
      T('M58 24 L90 64 L122 24', 'fin tir') +                            // filtre
      '<path d="M64 30 H116 L90 62Z" fill="#b98a5a" opacity=".55"/>' +   // mélange à filtrer
      `<circle cx="90" r="3" fill="#4d9fd8">${A('cy', '122;168', 1)}</circle>` +
      T('M112 22 H190 M108 42 H190 M96 36 H150 L190 62 M118 130 H190 M110 174 H190', 'fin') +
      txt(196, 27, 'entonnoir') + txt(196, 47, 'filtre') + txt(196, 67, melange) + txt(196, 135, 'erlenmeyer') + txt(196, 179, filtrat), 380);
  }

  // Test de densité : un objet remonte et flotte, l'autre coule.
  const densite = () => S(330, 190,
    eau(40, 60, 140, 110) + becher(40, 25, 140, 145) +
    `<rect x="58" width="44" height="22" rx="5" fill="#8fd16a" stroke="#18304a" stroke-width="2">${A('y', '-24;86;48;48', 6, '0;0.25;0.45;1')}</rect>` +
    `<rect x="120" width="48" height="22" rx="3" fill="#f3d7dc" stroke="#18304a" stroke-width="2">${A('y', '-24;146;146', 6, '0;0.4;1')}</rect>` +
    T('M102 58 H200 M168 157 H200', 'fin') +
    txt(205, 54, 'flotte :', 'class="s"') + txt(205, 70, 'moins dense que l’eau', 'class="s"') +
    txt(205, 153, 'coule :', 'class="s"') + txt(205, 169, 'plus dense que l’eau', 'class="s"'), 380);

  // Solubilité : le sable tombe au fond, le sel disparaît (il se dissout).
  function solubilite() {
    const tube = (x) => `<path d="M${x} 50 V160 A20 20 0 0 0 ${x + 40} 160 V50Z" fill="#8cc4ee" opacity=".45"/>` + T(`M${x} 20 V160 A20 20 0 0 0 ${x + 40} 160 V20`);
    let h = tube(70) + tube(230);
    for (let i = 0; i < 8; i++) {
      const dx = 6 + i * 4, fond = 174 - (i % 3) * 4 - (i === 0 || i === 7 ? 6 : 0), mi = 150 - (i % 3) * 8;
      h += `<circle cx="${70 + dx}" r="2.6" fill="#b08a4a">${A('cy', `30;${fond};${fond}`, 6, '0;0.45;1')}</circle>`;
      h += `<circle cx="${230 + dx}" r="2.6" fill="#fff" stroke="#5b7088">${A('cy', `30;${mi};${mi}`, 6, '0;0.4;1')}${A('opacity', '1;1;0;0', 6, '0;0.4;0.75;1')}</circle>`;
    }
    return S(340, 218, h + txt(90, 200, 'Sable : il reste au fond', 'text-anchor="middle" class="s"') + txt(90, 215, '(non soluble)', 'text-anchor="middle" class="s"') +
      txt(250, 200, 'Sel : on ne le voit plus', 'text-anchor="middle" class="s"') + txt(250, 215, '(soluble)', 'text-anchor="middle" class="s"'), 400);
  }

  // Verre doseur : la même masse de matières différentes n'arrive pas au même niveau.
  const verreDoseur = () => S(380, 215,
    eau(110, 120, 140, 80, '#8cc4ee', 0.25) + T('M110 20 V200 H250 V20') +
    T('M110 160 h26 M110 120 h26 M110 80 h26', 'fin b') + T('M250 92 h-26 M250 120 h-26 M250 134 h-26', 'fin r') +
    txt(104, 165, '50 mL', 'text-anchor="end" class="s"') + txt(104, 125, '100 mL', 'text-anchor="end" class="s"') + txt(104, 85, '150 mL', 'text-anchor="end" class="s"') +
    txt(256, 96, '100 g de farine', 'class="s"') + txt(256, 122, '100 g d’eau', 'class="s"') + txt(256, 140, '100 g de sel', 'class="s"'), 420);

  // Test de conductivité : on choisit l'objet, la lampe brille ou non (boutons gérés par chapitre.js).
  function circuit() {
    const rayons = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<line x1="180" y1="16" x2="180" y2="6" transform="rotate(${a} 180 40)"/>`).join('');
    const ech = [['Taille-crayon en aluminium', 1, 'La lampe brille : l’aluminium est <b>conducteur</b>.'],
      ['Mine de critérium (graphite)', 1, 'La lampe brille : le graphite est <b>conducteur</b>.'],
      ['Capuchon en plastique', 0, 'La lampe reste éteinte : le plastique est <b>isolant</b>.'],
      ['Morceau de papier', 0, 'La lampe reste éteinte : le papier est <b>isolant</b>.']];
    return '<div class="anim" data-etat="">' + S(360, 172,
      T('M40 66 V40 H164 M196 40 H320 V130 H224 M136 130 H40 V104') +
      '<rect x="24" y="66" width="32" height="38" rx="4" fill="#3d4f63"/><rect x="34" y="60" width="12" height="6" fill="#3d4f63"/>' + txt(62, 90, 'pile', 'class="s"') +
      `<g class="rayons">${rayons}</g><circle cx="180" cy="40" r="16" class="lampe"/>` + T('M169 29 L191 51 M191 29 L169 51', 'fin') + txt(210, 30, 'lampe', 'class="s"') +
      '<rect x="136" y="120" width="88" height="20" rx="5" class="echantillon"/>' + txt(180, 160, 'objet testé', 'text-anchor="middle" class="s"'), 420) +
      '<p class="choix">' + ech.map((e) => `<button class="secondaire" data-on="${e[1]}" data-msg="${e[2].replace(/</g, '&lt;')}">${e[0]}</button>`).join('') + '</p>' +
      '<p class="resultat">Touche un objet pour le placer dans le circuit.</p></div>';
  }

  // Décantation : au repos, la terre tombe au fond et l'eau s'éclaircit.
  function decantation() {
    let grains = '';
    for (let i = 0; i < 9; i++) grains += `<circle cx="${50 + i * 15}" r="3" fill="#7a4f25">${A('cy', `${62 + (i % 4) * 22};166;166`, 8, '0;0.65;1')}${A('opacity', '1;1;0;0', 8, '0;0.6;0.7;1')}</circle>`;
    return S(330, 190,
      eau(40, 50, 140, 120) + `<rect x="40" y="50" width="140" height="120" fill="#8a5a2b">${A('opacity', '0.55;0.04;0.04', 8, '0;0.7;1')}</rect>` +
      `<rect x="40" width="140" fill="#7a4f25">${A('y', '170;156;156', 8, '0;0.7;1')}${A('height', '0;14;14', 8, '0;0.7;1')}</rect>` + grains +
      becher(40, 25, 140, 145) + T('M150 80 H200 M150 163 H200', 'fin') +
      txt(205, 76, 'l’eau devient', 'class="s"') + txt(205, 92, 'limpide', 'class="s"') +
      txt(205, 159, 'la terre tombe', 'class="s"') + txt(205, 175, 'au fond', 'class="s"'), 380);
  }

  // Évaporation : on chauffe, l'eau s'en va, le sel dissous redevient solide.
  function evaporation() {
    let cristaux = '', vapeur = '';
    for (let i = 0; i < 7; i++) cristaux += `<rect x="${68 + i * 13}" y="${143 - (i % 2) * 3}" width="6" height="6" fill="#fff" stroke="#5b7088">${A('opacity', '0;0;1;1', 9, '0;0.55;0.8;1')}</rect>`;
    for (let i = 0; i < 3; i++) vapeur += `<path d="M${85 + i * 25} 36 q-7 -8 0 -16 q7 -8 0 -16" class="t fin b">${A('opacity', '0;0.9;0', 2.4, '', `begin="${i * 0.6}s"`)}</path>`;
    return S(330, 195,
      `<rect x="60" width="100" fill="#8cc4ee" opacity=".5">${A('y', '70;147;147', 9, '0;0.8;1')}${A('height', '80;3;3', 9, '0;0.8;1')}</rect>` + cristaux + vapeur +
      becher(60, 45, 100, 105) + '<rect x="48" y="153" width="124" height="16" rx="4" fill="#d1344a"/>' + txt(110, 187, 'on chauffe', 'text-anchor="middle" class="s"') +
      T('M140 20 H196 M152 146 H196', 'fin') + txt(201, 16, 'l’eau s’évapore', 'class="s"') +
      txt(201, 142, 'le sel redevient', 'class="s"') + txt(201, 158, 'solide', 'class="s"'), 380);
  }

  // Les deux boissons du goûter : jus d'orange avec pulpe (la pulpe retombe au repos) et tisane.
  function boissons() {
    let pulpe = '';
    for (let i = 0; i < 12; i++) {
      const y0 = 62 + (i * 37) % 90, y1 = 154 - (i % 3) * 5;
      pulpe += `<circle cx="${58 + (i * 23) % 56}" r="3" fill="#c96a00">${A('cy', `${y0};${y0};${y1};${y1}`, 10, '0;0.15;0.75;1')}</circle>`;
    }
    return S(340, 205,
      eau(50, 50, 70, 110, '#f6a623', 0.75) + pulpe + T('M50 30 V160 H120 V30') +
      eau(220, 50, 70, 110, '#cfd45a', 0.6) + T('M220 30 V160 H290 V30') +
      txt(85, 182, 'Jus d’orange avec pulpe', 'text-anchor="middle" class="s"') + txt(85, 198, 'mélange hétérogène', 'text-anchor="middle" class="s" style="font-weight:700"') +
      txt(255, 182, 'Tisane sucrée', 'text-anchor="middle" class="s"') + txt(255, 198, 'mélange homogène', 'text-anchor="middle" class="s" style="font-weight:700"'), 400);
  }

  // Six tubes à essais : mélanges homogènes ou hétérogènes (exercice 1 du chapitre 3).
  function tubes() {
    const noms = ['Aluminium', 'Café', 'Sucre', 'Sel', 'Craie', 'Sulfate de cuivre'];
    const liquide = ['#e8f1f8', '#a52a1e', '#e8f1f8', '#e8f1f8', '#e3e6e4', '#4db3e6'];
    const depot = ['#3b4650', '#2a1a14', null, null, '#c9bfa5', null];
    let h = '';
    noms.forEach((n, i) => {
      const x = 26 + i * 58;
      h += `<path d="M${x} 30 V118 A12 12 0 0 0 ${x + 24} 118 V30Z" fill="${liquide[i]}"/>`;
      if (depot[i]) h += `<path d="M${x} 108 V118 A12 12 0 0 0 ${x + 24} 118 V108Z" fill="${depot[i]}"/>`;
      h += T(`M${x} 12 V118 A12 12 0 0 0 ${x + 24} 118 V12`);
      const mots = n.split(' de ');
      h += txt(x + 12, 150, mots[0], 'text-anchor="middle" class="s"');
      if (mots[1]) h += txt(x + 12, 165, 'de ' + mots[1], 'text-anchor="middle" class="s"');
    });
    return S(380, 172, h, 480);
  }

  window.FIGPC = { v, materiel, photo, photos, picto, pictos, filtration, densite, solubilite, verreDoseur, circuit, decantation, evaporation, boissons, tubes, noms: VERRE, dangers: PICTO };
})();

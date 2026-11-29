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
  const picto = (nom, max) => S(100, 100, '<polygon points="50,5 95,50 50,95 5,50" fill="#fff" stroke="#e02020" stroke-width="7"/>' + PICTO[nom][2], max || 96);
  const pictos = () => '<div class="materiel">' + Object.keys(PICTO).map((n) =>
    carte(picto(n), `<b>${PICTO[n][0]}</b><br>${PICTO[n][1]}`)).join('') + '</div>';

  // Montage de filtration légendé (fiche méthode « Schématiser un dispositif expérimental »).
  const filtration = (melange, filtrat) => S(330, 200,
    T('M72 78 V100 L48 180 H132 L108 100 V78') +                       // erlenmeyer
    T('M52 20 L85 66 V120 M128 20 L95 66 V120') +                      // entonnoir
    T('M58 24 L90 64 L122 24', 'fin tir') +                            // filtre
    '<path d="M64 30 H116 L90 62Z" fill="#b98a5a" opacity=".55"/>' +   // mélange à filtrer
    '<path d="M53 164 H127 L132 180 H48Z" fill="#8cc4ee" opacity=".6"/>' +
    T('M112 22 H190 M108 42 H190 M96 36 H150 L190 62 M118 130 H190 M110 172 H190', 'fin') +
    txt(196, 27, 'entonnoir') + txt(196, 47, 'filtre') + txt(196, 67, melange) + txt(196, 135, 'erlenmeyer') + txt(196, 177, filtrat), 380);

  // Test de densité : un objet flotte, l'autre coule.
  const densite = () => S(330, 190,
    '<path d="M40 60 H180 V170 H40Z" fill="#8cc4ee" opacity=".45"/>' + T('M34 20 L40 25 V170 H180 V25') +
    '<rect x="70" y="48" width="44" height="22" rx="5" fill="#8fd16a" stroke="#18304a" stroke-width="2"/>' +
    '<rect x="110" y="146" width="48" height="22" rx="3" fill="#f3d7dc" stroke="#18304a" stroke-width="2"/>' +
    T('M114 58 H200 M158 157 H200', 'fin') +
    txt(205, 54, 'flotte :', 'class="s"') + txt(205, 70, 'moins dense que l’eau', 'class="s"') +
    txt(205, 153, 'coule :', 'class="s"') + txt(205, 169, 'plus dense que l’eau', 'class="s"'), 380);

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

  window.FIGPC = { v, materiel, picto, pictos, filtration, densite, tubes, noms: VERRE, dangers: PICTO };
})();

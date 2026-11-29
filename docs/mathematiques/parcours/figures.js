// Figures de géométrie (SVG) utilisées dans les cours du parcours : FIG.nom
(function () {
  const r1 = (n) => Math.round(n * 10) / 10;
  const S = (w, h, c) => `<svg class="fig" viewBox="0 0 ${w} ${h}" style="max-width:${w}px" role="img">${c}</svg>`;
  const L = (x1, y1, x2, y2, k = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="t ${k}"/>`;
  const T = (x, y, s, k = '') => `<text x="${x}" y="${y}" class="${k}">${s}</text>`;
  const P = (x, y, n, dx = 7, dy = -8) => `<circle cx="${x}" cy="${y}" r="3.2" class="p"/>` + (n ? T(x + dx, y + dy, n) : '');
  const Cer = (x, y, r, k = '') => `<circle cx="${x}" cy="${y}" r="${r}" class="t ${k}"/>`;
  const Poly = (pts, k = '') => `<polygon points="${pts.map((p) => p.join(',')).join(' ')}" class="t ${k}"/>`;
  // Codage d'un angle droit au point (x,y), côtés dirigés vers a et b.
  function droit(x, y, a, b, s = 10) {
    const u = (p) => { const d = Math.hypot(p[0] - x, p[1] - y); return [(p[0] - x) / d * s, (p[1] - y) / d * s]; };
    const [ux, uy] = u(a), [vx, vy] = u(b);
    return `<path d="M${r1(x + ux)} ${r1(y + uy)} l${r1(vx)} ${r1(vy)} l${r1(-ux)} ${r1(-uy)}" class="t fin"/>`;
  }
  // Codage "même longueur" : n petits traits au milieu du segment.
  function trait(x1, y1, x2, y2, n = 1) {
    const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d;
    let h = '';
    for (let i = 0; i < n; i++) {
      const o = (i - (n - 1) / 2) * 5, mx = (x1 + x2) / 2 + ux * o, my = (y1 + y2) / 2 + uy * o;
      h += L(r1(mx - uy * 6), r1(my + ux * 6), r1(mx + uy * 6), r1(my - ux * 6), 'fin');
    }
    return h;
  }
  // Arc d'angle de centre (x,y), de d1 à d2 degrés (sens des maths).
  function arc(x, y, r, d1, d2, k = '') {
    const p = (d) => [r1(x + r * Math.cos(d * Math.PI / 180)), r1(y - r * Math.sin(d * Math.PI / 180))];
    const [a, b] = [p(d1), p(d2)];
    return `<path d="M${a[0]} ${a[1]} A${r} ${r} 0 ${d2 - d1 > 180 ? 1 : 0} 0 ${b[0]} ${b[1]}" class="t fin ${k}"/>`;
  }
  const M = (x, y, s) => `<text x="${x}" y="${y}" class="s" text-anchor="middle">${s}</text>`;

  const F = {};

  F.droites = S(460, 150,
    T(5, 35, 'Droite (AB)') + L(150, 30, 450, 30) + P(230, 30, 'A', -5, -9) + P(370, 30, 'B', -5, -9) +
    T(5, 85, 'Demi-droite [AB)') + L(230, 80, 450, 80) + P(230, 80, 'A', -5, -9) + P(370, 80, 'B', -5, -9) +
    T(5, 135, 'Segment [AB]') + L(230, 130, 370, 130) + P(230, 130, 'A', -5, -9) + P(370, 130, 'B', -5, -9));

  F.positions = S(460, 150,
    L(20, 30, 130, 120) + L(20, 110, 130, 45) + M(75, 145, 'sécantes') +
    L(175, 75, 285, 75) + L(230, 20, 230, 125) + droit(230, 75, [285, 75], [230, 20]) + M(230, 145, 'perpendiculaires') +
    L(330, 55, 440, 55) + L(330, 95, 440, 95) + M(385, 145, 'parallèles'));

  F.mediatrice = S(360, 220,
    L(70, 130, 290, 130) + L(180, 15, 180, 210, 'v') + droit(180, 130, [290, 130], [180, 15]) +
    trait(70, 130, 180, 130) + trait(180, 130, 290, 130) +
    L(180, 45, 70, 130, 'tir') + L(180, 45, 290, 130, 'tir') + trait(180, 45, 70, 130, 2) + trait(180, 45, 290, 130, 2) +
    P(70, 130, 'A', -16, 18) + P(290, 130, 'B', 6, 18) + P(180, 130, 'I', 8, 18) + P(180, 45, 'M', 9, 0) + T(186, 205, '(d)'));

  F.distance = S(360, 170,
    L(20, 140, 340, 140) + L(190, 35, 190, 140, 'r') + droit(190, 140, [340, 140], [190, 35]) +
    P(190, 35, 'A') + P(190, 140, 'H', 8, 18) + T(300, 132, '(d₁)') + T(200, 95, 'distance AH', 's'));

  F.cercle = S(320, 300,
    Cer(160, 150, 110) + `<path d="M255.3 205 A110 110 0 0 0 263.4 112.4" class="t r epais"/>` +
    L(160, 150, 263.4, 112.4, 'v') + L(64.7, 95, 255.3, 205) + L(140.9, 41.7, 64.7, 95, 'b') +
    P(160, 150, 'O', -4, 20) + P(263.4, 112.4, 'B', 8, -2) + P(64.7, 95, 'C', -18, 2) + P(255.3, 205, 'D', 8, 14) + P(140.9, 41.7, 'A', -6, -9) +
    T(196, 122, 'rayon', 's') + T(92, 135, 'diamètre', 's') + T(52, 60, 'corde', 's') + T(268, 165, 'arc', 's'));

  F.angles = S(480, 130,
    L(15, 100, 105, 100) + L(15, 100, 80.1, 45.4) + arc(15, 100, 25, 0, 40, 'v') + M(60, 124, 'aigu') +
    L(140, 100, 220, 100) + L(140, 100, 140, 25) + droit(140, 100, [220, 100], [140, 25]) + M(180, 124, 'droit (90°)') +
    L(290, 100, 350, 100) + L(290, 100, 241.8, 42.5) + arc(290, 100, 22, 0, 130, 'v') + M(300, 124, 'obtus') +
    L(365, 100, 475, 100) + P(420, 100, '') + arc(420, 100, 22, 0, 180, 'v') + M(420, 124, 'plat (180°)'));

  F.angleVocab = S(300, 180,
    L(40, 150, 280, 150) + L(40, 150, 185.5, 27.9) + arc(40, 150, 35, 0, 40, 'v') +
    P(40, 150, 'O', -18, 16) + P(170, 150, 'A', -4, 20) + P(124.3, 79.3, 'B', -18, -4) + T(282, 146, 'x', 's') + T(190, 26, 'y', 's'));

  F.paires = S(480, 150,
    L(20, 110, 110, 110) + L(20, 110, 20, 25) + L(20, 110, 93.7, 58.4) + arc(20, 110, 28, 0, 35, 'v') + arc(20, 110, 36, 35, 90, 'r') +
    M(65, 132, 'complémentaires') + M(65, 146, 'somme = 90°') +
    L(140, 110, 250, 110) + L(195, 110, 230, 49.4) + arc(195, 110, 22, 0, 60, 'v') + arc(195, 110, 28, 60, 180, 'r') +
    M(195, 132, 'supplémentaires') + M(195, 146, 'somme = 180°') +
    L(265, 40, 355, 110) + L(265, 110, 355, 40) + arc(310, 75, 20, -37.9, 37.9, 'v') + arc(310, 75, 20, 142.1, 217.9, 'v') +
    M(310, 132, 'opposés') + M(310, 146, 'par le sommet') +
    L(385, 110, 470, 110) + L(385, 110, 414.1, 30.1) + L(385, 110, 458.7, 58.4, 'v tir') + arc(385, 110, 26, 0, 35, 'r') + arc(385, 110, 32, 35, 70, 'r') +
    M(428, 132, 'bissectrice'));

  F.triangles = S(480, 160,
    Poly([[20, 120], [110, 120], [20, 40]]) + droit(20, 120, [110, 120], [20, 40]) + T(62, 72, 'hypoténuse', 's') + M(65, 146, 'rectangle') +
    Poly([[180, 120], [260, 120], [220, 30]]) + trait(180, 120, 220, 30) + trait(260, 120, 220, 30) + arc(180, 120, 16, 0, 66, 'v') + arc(260, 120, 16, 114, 180, 'v') +
    T(215, 22, 'A', 's') + M(220, 146, 'isocèle en A') +
    Poly([[330, 120], [430, 120], [380, 33.4]]) + trait(330, 120, 430, 120) + trait(330, 120, 380, 33.4) + trait(430, 120, 380, 33.4) + M(380, 146, 'équilatéral'));

  F.quadris = S(480, 150,
    Poly([[15, 105], [95, 105], [120, 45], [40, 45]]) + M(68, 140, 'parallélogramme') +
    Poly([[140, 105], [240, 105], [240, 50], [140, 50]]) + droit(140, 105, [240, 105], [140, 50], 8) + droit(240, 105, [140, 105], [240, 50], 8) +
    droit(240, 50, [140, 50], [240, 105], 8) + droit(140, 50, [240, 50], [140, 105], 8) + M(190, 140, 'rectangle') +
    Poly([[260, 75], [300, 115], [340, 75], [300, 35]]) + trait(260, 75, 300, 115) + trait(300, 115, 340, 75) + trait(340, 75, 300, 35) + trait(300, 35, 260, 75) + M(300, 140, 'losange') +
    Poly([[370, 105], [440, 105], [440, 35], [370, 35]]) + droit(370, 105, [440, 105], [370, 35], 8) + droit(440, 105, [370, 105], [440, 35], 8) +
    droit(440, 35, [370, 35], [440, 105], 8) + droit(370, 35, [440, 35], [370, 105], 8) +
    trait(370, 105, 440, 105) + trait(440, 105, 440, 35) + trait(440, 35, 370, 35) + trait(370, 35, 370, 105) + M(405, 140, 'carré'));

  // Les quatre droites particulières d'un triangle A(80,20) B(30,130) C(210,130)
  const tri = (ox, oy, extra, nom) => {
    const A = [ox + 80, oy + 20], B = [ox + 30, oy + 130], Cc = [ox + 210, oy + 130];
    return Poly([A, B, Cc]) + T(A[0] - 4, A[1] - 7, 'A', 's') + T(B[0] - 14, B[1] + 6, 'B', 's') + T(Cc[0] + 5, Cc[1] + 6, 'C', 's') +
      extra(ox, oy) + M(ox + 120, oy + 156, nom);
  };
  F.droitesTri = S(480, 330,
    tri(0, 0, (x, y) => L(x + 120, y + 35, x + 120, y + 148, 'v') + droit(x + 120, y + 130, [x + 210, y + 130], [x + 120, y + 35], 8) +
      trait(x + 30, y + 130, x + 120, y + 130) + trait(x + 120, y + 130, x + 210, y + 130), 'médiatrice de [BC]') +
    tri(240, 0, (x, y) => L(x + 80, y + 20, x + 80, y + 130, 'r') + droit(x + 80, y + 130, [x + 210, y + 130], [x + 80, y + 20], 8), 'hauteur issue de A') +
    tri(0, 165, (x, y) => L(x + 80, y + 20, x + 120, y + 130, 'b') + trait(x + 30, y + 130, x + 120, y + 130) + trait(x + 120, y + 130, x + 210, y + 130), 'médiane issue de A') +
    tri(240, 165, (x, y) => L(x + 80, y + 20, x + 104.7, y + 130, 'v') + arc(x + 80, y + 20, 22, 245.6, 282.6, 'r') + arc(x + 80, y + 20, 27, 282.6, 319.7, 'r'), 'bissectrice de l’angle A'));

  window.FIG = F;
})();

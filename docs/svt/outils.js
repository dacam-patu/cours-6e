// Outils des leçons de SVT : images des activités du professeur, schémas et animations (SVG animé).
(function () {
  window.LECONS = { chapitres: {} };
  const S = (w, h, c, max) => `<svg class="fig" viewBox="0 0 ${w} ${h}" style="max-width:${max || w}px" role="img">${c}</svg>`;
  const txt = (x, y, s, extra = '') => `<text x="${x}" y="${y}" ${extra}>${s}</text>`;
  const A = (attr, values, dur, keyTimes, extra = '') =>
    `<animate attributeName="${attr}" values="${values}" dur="${dur}s" ${keyTimes ? `keyTimes="${keyTimes}"` : ''} repeatCount="indefinite" ${extra}/>`;
  const photo = (nom, alt, max) => `<img class="photo" src="images/${nom}.jpg" alt="${String(alt || '').replace(/"/g, '&quot;')}" loading="lazy"${max ? ` style="max-width:${max}px"` : ''}>`;
  const mil = 'text-anchor="middle"';

  // Les 7 étapes de la démarche scientifique apparaissent l'une après l'autre.
  function demarche() {
    const etapes = ['OBSERVATION', 'PROBLÈME', 'HYPOTHÈSES', 'EXPÉRIENCES', 'RÉSULTATS', 'INTERPRÉTATION', 'CONCLUSION'];
    const coul = ['#1766a5', '#7a3fc2', '#c2410c', '#16836b', '#b8860b', '#d1344a', '#0f2c4a'];
    let h = '';
    etapes.forEach((e, i) => {
      const y = 8 + i * 38, t = (i + 0.3) / 9, t2 = (i + 1) / 9;
      h += `<g>${A('opacity', '0;0;1;1', 14, `0;${t.toFixed(3)};${t2.toFixed(3)};1`)}` +
        `<rect x="${20 + i * 14}" y="${y}" width="250" height="30" rx="8" fill="${coul[i]}"/>` +
        txt(36 + i * 14, y + 21, (i + 1) + '. ' + e, 'style="fill:#fff;font-weight:700"') +
        (i < 6 ? `<path d="M${50 + i * 14} ${y + 30} v8" stroke="${coul[i]}" stroke-width="3"/>` : '') + '</g>';
    });
    return S(380, 280, h, 440);
  }

  // Le système solaire : les planètes tournent autour du Soleil (tailles et distances non respectées).
  function systemeSolaire() {
    const P = [['Mercure', 34, 3, '#9a8f86', 5], ['Vénus', 48, 4.5, '#d9a441', 8], ['Terre', 64, 5, '#2f7de1', 11], ['Mars', 80, 4, '#d1553a', 15],
      ['Jupiter', 108, 11, '#d8a878', 24], ['Saturne', 136, 9, '#e3c98b', 32], ['Uranus', 160, 7, '#8fd6e0', 42], ['Neptune', 182, 7, '#3f66d6', 54]];
    let h = '<rect width="400" height="400" rx="14" fill="#0b1630"/>';
    P.forEach(([nom, r, t, c, d], i) => {
      h += `<circle cx="200" cy="200" r="${r}" fill="none" stroke="${i < 4 ? '#ffd27a' : '#8cc4ee'}" stroke-width=".7" opacity=".5"/>`;
      h += `<g><animateTransform attributeName="transform" type="rotate" from="${i * 47} 200 200" to="${i * 47 + 360} 200 200" dur="${d}s" repeatCount="indefinite"/>` +
        `<circle cx="${200 + r}" cy="200" r="${t}" fill="${c}"/>` + (nom === 'Saturne' ? `<ellipse cx="${200 + r}" cy="200" rx="15" ry="3.5" fill="none" stroke="#e3c98b" stroke-width="2"/>` : '') +
        `<text x="${200 + r}" y="${200 - t - 4}" text-anchor="middle" style="font-size:10px;fill:#fff">${nom}</text></g>`;
    });
    h += '<circle cx="200" cy="200" r="20" fill="#ffc531"/><circle cx="200" cy="200" r="24" fill="none" stroke="#ffc531" stroke-width="3" opacity=".4"/>' +
      txt(200, 204, 'Soleil', mil + ' style="font-size:11px;font-weight:700"') +
      txt(10, 388, 'orbites jaunes : planètes rocheuses (telluriques)', 'style="font-size:11px;fill:#ffd27a"') +
      txt(10, 20, 'orbites bleues : planètes gazeuses', 'style="font-size:11px;fill:#8cc4ee"');
    return S(400, 400, h, 440);
  }

  // Effet de serre : sur Terre l'atmosphère épaisse retient la chaleur, sur Mars elle s'échappe.
  function effetSerre() {
    const planete = (x, nom, c, epais, temp) => {
      let h = `<circle cx="${x}" cy="150" r="${epais ? 78 : 58}" fill="#8cc4ee" opacity="${epais ? 0.45 : 0.15}"/><circle cx="${x}" cy="150" r="52" fill="${c}"/>` +
        txt(x, 146, nom, mil + ' style="fill:#fff;font-weight:700"') + txt(x, 166, temp, mil + ' style="fill:#fff"');
      h += `<path d="M${x - 70} 10 L${x - 30} 95" stroke="#ffc531" stroke-width="4" stroke-dasharray="8 6">${A('stroke-dashoffset', '28;0', 1)}</path>`;
      h += epais
        ? `<path d="M${x + 30} 105 Q${x + 60} 60 ${x + 62} 100" fill="none" stroke="#d1344a" stroke-width="4" stroke-dasharray="8 6">${A('stroke-dashoffset', '28;0', 1.4)}</path>` + txt(x + 20, 52, 'chaleur retenue', 'class="s" style="fill:#d1344a"')
        : `<path d="M${x + 30} 105 L${x + 75} 15" stroke="#d1344a" stroke-width="4" stroke-dasharray="8 6">${A('stroke-dashoffset', '28;0', 1.4)}</path>` + txt(x + 8, 52, 'chaleur perdue', 'class="s" style="fill:#d1344a"');
      return h + txt(x, 250, epais ? 'atmosphère épaisse' : 'atmosphère très mince', mil + ' class="s"') + txt(x, 266, epais ? 'eau liquide en abondance' : 'eau liquide : traces infimes', mil + ' class="s"');
    };
    return S(480, 275, planete(125, 'Terre', '#2f7de1', true, '+ 15 °C') + planete(355, 'Mars', '#c9502f', false, '− 65 °C'), 520);
  }

  // Formation des océans : la Terre refroidit, la vapeur d'eau devient liquide, il pleut, la vie apparaît.
  function oceans() {
    let pluie = '', vie = '';
    for (let i = 0; i < 9; i++) pluie += `<path d="M${40 + i * 40} 60 v14" stroke="#4d9fd8" stroke-width="3" stroke-linecap="round"><animateTransform attributeName="transform" type="translate" values="0 0;0 70" dur="${0.8 + (i % 3) * 0.2}s" repeatCount="indefinite"/>${A('opacity', '0;0;1;1;0;0', 14, '0;0.2;0.25;0.65;0.7;1')}</path>`;
    for (let i = 0; i < 7; i++) vie += `<ellipse cx="${70 + i * 45}" cy="${178 + (i % 2) * 10}" rx="7" ry="3.5" fill="#1b7a3a">${A('opacity', '0;0;1;1', 14, '0;0.75;0.85;1')}</ellipse>`;
    return S(400, 240,
      `<rect width="400" height="240" rx="12" fill="#f3c4a0">${A('fill', '#f08a5d;#f3c4a0;#dfeefb;#dfeefb', 14, '0;0.25;0.6;1')}</rect>` +
      `<g>${A('opacity', '1;1;0.2;0.2', 14, '0;0.2;0.6;1')}<ellipse cx="110" cy="40" rx="60" ry="20" fill="#fff"/><ellipse cx="270" cy="34" rx="70" ry="22" fill="#fff"/>${txt(200, 42, 'vapeur d’eau', mil + ' class="s"')}</g>` + pluie +
      `<rect x="0" width="400" fill="#2f7de1">${A('y', '200;200;150;150', 14, '0;0.25;0.65;1')}${A('height', '0;0;50;50', 14, '0;0.25;0.65;1')}</rect>` + vie +
      '<path d="M0 240 V200 Q100 185 200 200 T400 200 V240Z" fill="#7a5a3a"/>' +
      `<g>${A('opacity', '1;1;0;0', 14, '0;0.2;0.25;1')}${txt(200, 120, '4,6 milliards d’années : Terre brûlante (2 000 °C)', mil + ' style="font-weight:700"')}</g>` +
      `<g>${A('opacity', '0;0;1;1;0;0', 14, '0;0.25;0.3;0.65;0.7;1')}${txt(200, 120, 'La Terre refroidit : il pleut, les océans se forment', mil + ' style="font-weight:700"')}</g>` +
      `<g>${A('opacity', '0;0;1;1', 14, '0;0.72;0.78;1')}${txt(200, 120, '3,5 milliards d’années : la vie apparaît dans les océans', mil + ' style="font-weight:700"')}</g>`, 480);
  }

  // Frise (non à l'échelle) : de la formation de la Terre à aujourd'hui.
  function frise() {
    const rep = (x, haut, l1, l2) => `<path d="M${x} 70 V${haut ? 46 : 94}" class="t fin"/><circle cx="${x}" cy="70" r="5" fill="#16836b"/>` +
      txt(x, haut ? 22 : 112, l1, mil + ' class="s" style="font-weight:700"') + txt(x, haut ? 38 : 128, l2, mil + ' class="s"');
    return S(600, 136, '<path d="M30 70 H580 l-9 -5 m9 5 l-9 5" class="t"/>' +
      rep(75, true, '4,6 milliards d’années', 'formation de la Terre') + rep(185, false, 'vers 4,2', 'formation des océans') +
      rep(300, true, '3,5 milliards d’années', 'apparition de la vie') + rep(415, false, 'ensuite', 'la vie se diversifie') +
      rep(525, true, 'aujourd’hui', 'biodiversité actuelle'), 640) + '<p class="compteur" style="text-align:center">Frise simplifiée : les durées ne sont pas à l’échelle.</p>';
  }

  // Fossilisation en 4 étapes (activité 2-A), en boucle.
  function fossilisation() {
    const D = 16;
    const etape = (i, l1, l2) => `<g>${A('opacity', i === 0 ? '1;1;0;0' : i === 3 ? '0;0;1;1' : '0;0;1;1;0;0', D, i === 0 ? '0;0.22;0.25;1' : i === 3 ? '0;0.75;0.78;1' : `0;${i * 0.25};${i * 0.25 + 0.03};${i * 0.25 + 0.22};${i * 0.25 + 0.25};1`)}` +
      txt(160, 222, (i + 1) + '. ' + l1, mil + ' style="font-weight:700"') + txt(160, 240, l2, mil + ' class="s"') + '</g>';
    return S(320, 248,
      '<rect x="60" y="20" width="200" height="180" fill="#bfe3f7"/>' +
      `<rect x="60" width="200" fill="#e9dcae">${A('y', '180;180;120;120;120', D, '0;0.25;0.5;0.75;1')}${A('height', '0;0;60;60;60', D, '0;0.25;0.5;0.75;1')}${A('fill', '#e9dcae;#e9dcae;#e9dcae;#b89a4e;#b89a4e', D, '0;0.25;0.5;0.72;1')}</rect>` +
      `<path d="M60 20 H260 V110 Q200 110 185 150 H135 Q120 110 60 110Z" fill="#fff">${A('opacity', '0;0;1;1', D, '0;0.78;0.88;1')}</path>` +
      '<rect x="60" y="180" width="200" height="20" fill="#9a9a9a"/>' +
      `<g>${A('opacity', '0;0;1;1', D, '0;0.8;0.86;1')}<path d="M110 40 v14 M140 60 v14 M170 36 v14 M200 58 v14 M150 90 v14 M185 96 v14" stroke="#4d6fe0" stroke-width="4" stroke-linecap="round"/></g>` +
      `<g><animateTransform attributeName="transform" type="translate" values="0 -100;0 0;0 0" keyTimes="0;0.2;1" dur="${D}s" repeatCount="indefinite"/>` +
      '<circle cx="160" cy="166" r="13" fill="#e6c27a" stroke="#7a5a2a" stroke-width="2"/><path d="M160 166 m-7 0 a7 7 0 1 1 7 7 a4 4 0 1 1 -4 -4" fill="none" stroke="#7a5a2a" stroke-width="2"/></g>' +
      '<rect x="60" y="20" width="200" height="180" fill="none" stroke="#18304a" stroke-width="2"/>' +
      etape(0, 'Un animal meurt', 'et tombe sur le fond océanique.') + etape(1, 'Sa chair est décomposée.', 'La coquille se recouvre de sédiments.') +
      etape(2, 'Des millions d’années passent.', 'Les sédiments deviennent une roche : c’est un fossile.') + etape(3, 'Érosion (vent, pluie)', 'Le fossile se retrouve à la surface.'), 400);
  }

  // Groupes emboîtés (résultat de Phylogène, activité 2-C) : boutons pour mettre un groupe en évidence.
  function boites() {
    const b = (val, nom, msg) => `<button class="secondaire" data-val="${val}" data-msg="${msg.replace(/"/g, '&quot;')}">${nom}</button>`;
    return '<div class="choisir anim" data-etat=""><div class="boites">' +
      '<div class="boite g-doigts"><b>Doigts</b><span>Grenouille</span>' +
      '<div class="boite g-vert"><b>Plusieurs vertèbres cervicales</b><span>Varan</span><div class="cote">' +
      '<div class="boite g-trou"><b>Trou dans la mandibule</b><span>Gavial</span><span>Dromaeosaurus</span>' +
      '<div class="boite g-clav"><b>Clavicules réunies</b><span>Archaeopteryx</span><span>Tétras</span></div></div>' +
      '<div class="boite g-dents"><b>Plusieurs types de dents</b><span>Loup</span>' +
      '<div class="boite g-pouce"><b>Pouce opposable</b><span>Homme</span></div></div>' +
      '</div></div></div></div><p class="choix">' +
      b('trou', 'Qui a un trou dans la mandibule ?', 'Le gavial, le Dromaeosaurus (un dinosaure), l’Archaeopteryx et le tétras (un oiseau) : ils sont dans la même boîte, donc proches parents.') +
      b('clav', 'Qui a les clavicules réunies ?', 'L’Archaeopteryx (fossile) et le tétras (oiseau actuel). Cette boîte est <b>à l’intérieur</b> de celle du Dromaeosaurus.') +
      b('dents', 'Qui a plusieurs types de dents ?', 'Le loup et l’Homme : ce sont des mammifères.') +
      b('doigts', 'Qui a des doigts ?', 'Les huit espèces : c’est la plus grande boîte, elle contient toutes les autres.') +
      '</p><p class="resultat">Touche une question pour colorer la boîte correspondante.</p></div>';
  }

  // Âne × jument → mulet stérile : deux espèces différentes.
  const hybride = () => S(420, 170,
    '<rect x="20" y="14" width="150" height="46" rx="10" fill="#e4f1ff" stroke="#1766a5" stroke-width="2"/>' + txt(95, 43, 'Âne', mil + ' style="font-weight:700"') +
    '<rect x="250" y="14" width="150" height="46" rx="10" fill="#e6f6ee" stroke="#16836b" stroke-width="2"/>' + txt(325, 43, 'Jument (cheval)', mil + ' style="font-weight:700"') +
    txt(210, 44, '×', mil + ' style="font-size:26px"') + '<path d="M95 60 L200 104 M325 60 L220 104" class="t fin"/>' +
    '<rect x="125" y="104" width="170" height="52" rx="10" fill="#fde8e8" stroke="#d1344a" stroke-width="2"/>' + txt(210, 127, 'Mulet', mil + ' style="font-weight:700"') +
    txt(210, 146, 'stérile : pas de descendants', mil + ' class="s"'), 460);

  window.SV = { photo, demarche, systemeSolaire, effetSerre, oceans, frise, fossilisation, boites, hybride };
})();

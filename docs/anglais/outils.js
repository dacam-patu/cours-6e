// Outils des leçons d'anglais : mots à écouter, dialogues, images des fiches, schémas animés.
// Tout élément avec data-dire est lu à voix haute par le moteur (assets/chapitre.js).
(function () {
  window.LECONS = { chapitres: {} };
  const att = (s) => String(s).replace(/"/g, '&quot;');

  // Grille de mots : [anglais, français, texte à prononcer (facultatif)]
  const mots = (liste, classe = '') => `<div class="mots ${classe}">` + liste.map(([en, fr, son]) =>
    `<button class="mot" data-dire="${att(son || en)}"><b>${en}</b>${fr ? `<span>${fr}</span>` : ''}</button>`).join('') + '</div>';
  // Dialogue : [personnage, phrase, traduction (facultative)]
  const dialogue = (lignes) => '<div class="dialogue">' + lignes.map(([qui, en, fr]) =>
    `<p data-dire="${att(en)}"><b>${qui} :</b> ${en} <span class="son">🔊</span>${fr ? `<small>${fr}</small>` : ''}</p>`).join('') + '</div>';
  const phrase = (en, fr) => `<span class="phrase" data-dire="${att(en)}">${en} 🔊</span>${fr ? ` <small>(${fr})</small>` : ''}`;
  const photo = (nom, alt, max) => `<img class="photo" src="images/${nom}.jpg" alt="${att(alt || '')}" loading="lazy"${max ? ` style="max-width:${max}px"` : ''}>`;

  // Les couleurs : pastilles à toucher.
  const COULEURS = [['white', 'blanc', '#ffffff'], ['grey', 'gris', '#9aa3ad'], ['black', 'noir', '#111111'], ['brown', 'marron', '#8b5a2b'],
    ['pink', 'rose', '#ff8fc0'], ['green', 'vert', '#2e9e4f'], ['light blue', 'bleu clair', '#8fd3ff'], ['blue', 'bleu', '#1d5fd1'],
    ['purple', 'violet', '#8a3fc2'], ['red', 'rouge', '#e0202a'], ['orange', 'orange', '#ff8c1a'], ['yellow', 'jaune', '#ffd91a'], ['golden', 'doré', '#d4a514']];
  const couleurs = () => '<div class="mots">' + COULEURS.map(([en, fr, c]) =>
    `<button class="mot" data-dire="${en}"><i class="pastille" style="background:${c}"></i><b>${en}</b><span>${fr}</span></button>`).join('') + '</div>';
  const pastille = (en) => `<i class="pastille grande" style="background:${COULEURS.find((c) => c[0] === en)[2]}"></i>`;

  // Horloge digitale
  const heure = (h) => `<span class="digitale">${h}</span>`;

  // Le Union Jack se construit : croix de saint André (Écosse), de saint Patrick (Irlande), de saint Georges (Angleterre).
  const A = (attr, values, keyTimes) => `<animate attributeName="${attr}" values="${values}" keyTimes="${keyTimes}" dur="9s" repeatCount="indefinite"/>`;
  const drapeau = (contenu, legende) => `<figure><svg class="fig" viewBox="0 0 60 30" style="max-width:150px">${contenu}<rect width="60" height="30" fill="none" stroke="#18304a" stroke-width=".6"/></svg><figcaption>${legende}</figcaption></figure>`;
  const andre = '<rect width="60" height="30" fill="#012169"/><path d="M0 0 L60 30 M60 0 L0 30" stroke="#fff" stroke-width="6"/>';
  const patrick = '<path d="M0 0 L60 30 M60 0 L0 30" stroke="#c8102e" stroke-width="2.4"/>';
  const georges = '<path d="M30 0 V30 M0 15 H60" stroke="#c8102e" stroke-width="6"/>';
  const blanc = '<rect width="60" height="30" fill="#fff"/>';
  const unionJack = () => '<div class="materiel">' +
    drapeau(blanc + georges, '<b>England</b><br>St George’s cross') +
    drapeau(andre, '<b>Scotland</b><br>St Andrew’s cross') +
    drapeau(blanc + patrick, '<b>Ireland</b><br>St Patrick’s cross') + '</div>' +
    `<svg class="fig" viewBox="0 0 60 30" style="max-width:340px"><clipPath id="uj"><rect width="60" height="30"/></clipPath><g clip-path="url(#uj)">${andre}` +
    `<g>${A('opacity', '0;0;1;1', '0;0.25;0.4;1')}${patrick}</g>` +
    `<g>${A('opacity', '0;0;1;1', '0;0.55;0.7;1')}<path d="M30 0 V30 M0 15 H60" stroke="#fff" stroke-width="10"/>${georges}</g></g></svg>` +
    '<p class="compteur" style="text-align:center">The Union Jack : les trois croix se superposent (dessin simplifié).</p>';

  // Schéma à boutons : Great Britain, the United Kingdom, the British Isles.
  function iles() {
    const b = (val, nom, msg) => `<button class="secondaire" data-val="${val}" data-msg="${att(msg)}">${nom}</button>`;
    const pays = (x, y, w, h, k, nom, cap) => `<g class="pays ${k}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>` +
      `<text x="${x + w / 2}" y="${y + h / 2 - 3}" text-anchor="middle" style="font-weight:700">${nom}</text><text x="${x + w / 2}" y="${y + h / 2 + 16}" text-anchor="middle" class="s">${cap}</text></g>`;
    return '<div class="choisir anim" data-etat="">' +
      '<svg class="fig" viewBox="0 0 420 300" style="max-width:480px">' +
      '<text x="95" y="22" text-anchor="middle" class="s">île d’Irlande</text><text x="300" y="22" text-anchor="middle" class="s">île de Grande-Bretagne</text>' +
      pays(20, 34, 150, 80, 'uk', 'Northern Ireland', 'Belfast') + pays(20, 126, 150, 150, 'irl', 'Republic of Ireland', 'Dublin') +
      pays(210, 34, 190, 80, 'gb uk', 'Scotland', 'Edinburgh') + pays(210, 196, 80, 80, 'gb uk', 'Wales', 'Cardiff') + pays(300, 126, 100, 150, 'gb uk', 'England', 'London') +
      '</svg><p class="choix">' +
      b('gb', 'Great Britain', '<b>Great Britain</b> = England + Scotland + Wales (la grande île).') +
      b('uk', 'The United Kingdom', '<b>The United Kingdom (the UK)</b> = Great Britain + Northern Ireland : 4 pays, capitale London.') +
      b('bi', 'The British Isles', '<b>The British Isles</b> = Great Britain + toute l’île d’Irlande (Northern Ireland et Republic of Ireland) + les petites îles autour.') +
      '</p><p class="resultat">Touche un nom pour voir ce qu’il regroupe.</p></div>';
  }

  window.EN = { mots, dialogue, phrase, photo, couleurs, pastille, heure, unionJack, iles };
})();

// Chapitre 6 – Polygones : quadrilatères
PARCOURS.chapitres.ch6b = {
  numero: 'Chapitre 6', titre: 'Quadrilatères', court: 'Ch. 6 – Quadrilatères',
  cours: `
<h3>1. Le vocabulaire des figures</h3>
<div class="def"><p><b>Polygone :</b> figure plane fermée formée uniquement de segments.</p>
<p><b>Côté :</b> segment de la figure. <b>Sommet :</b> point de rencontre de deux côtés. <b>Angle :</b> ouverture entre deux côtés.</p>
<p><b>Diagonale :</b> segment reliant deux sommets non consécutifs.</p>
<p><b>Hauteur :</b> segment perpendiculaire à un côté (appelé base).</p></div>
<div class="retenir"><p><b>Coder une figure :</b> de petits <b>traits</b> identiques pour des côtés de même longueur, des <b>flèches</b> pour des côtés parallèles, un <b>petit carré</b> pour un angle droit.</p></div>

<h3>2. Les quadrilatères</h3>
<p>Un <b>quadrilatère</b> est un polygone à 4 côtés. Il a 4 sommets, 4 angles et <b>2 diagonales</b>. Un quadrilatère quelconque n’a pas forcément de côtés égaux ni d’angles droits.</p>
${FIG.quadris}
<div class="def"><p><b>Parallélogramme :</b> quadrilatère qui possède deux paires de côtés opposés parallèles.<br>Propriétés : ses côtés opposés ont la même longueur et ses angles opposés sont égaux.</p></div>
<div class="def"><p><b>Rectangle :</b> parallélogramme qui possède 4 angles droits.<br>Propriétés : côtés opposés parallèles et de même longueur ; diagonales de même longueur.</p></div>
<div class="def"><p><b>Losange :</b> parallélogramme qui possède 4 côtés de même longueur.<br>Propriétés : côtés opposés parallèles ; diagonales qui se coupent en leur milieu.</p></div>
<div class="def"><p><b>Carré :</b> quadrilatère qui est à la fois un rectangle (4 angles droits) et un losange (4 côtés égaux). Il possède toutes les propriétés des figures précédentes.</p></div>

<h3>3. La « famille » des quadrilatères</h3>
<div class="retenir"><ul><li>Tous les carrés sont des rectangles <b>et</b> des losanges.</li>
<li>Tous les rectangles et tous les losanges sont des parallélogrammes.</li>
<li>Un trapèze n’est pas un parallélogramme.</li></ul></div>
<div class="attention"><p><b>Attention au sens :</b> un carré est un rectangle, mais un rectangle n’est pas toujours un carré !</p></div>`,
  memo: [
    'Polygone : figure fermée faite de segments. Quadrilatère : 4 côtés, 4 sommets, 4 angles, 2 diagonales.',
    'Diagonale : segment reliant deux sommets non consécutifs.',
    'Parallélogramme : côtés opposés parallèles (et de même longueur), angles opposés égaux.',
    'Rectangle : parallélogramme à 4 angles droits ; ses diagonales ont la même longueur.',
    'Losange : parallélogramme à 4 côtés égaux ; ses diagonales se coupent en leur milieu.',
    'Carré : à la fois rectangle et losange (4 angles droits et 4 côtés égaux).',
    'Codage : traits = même longueur, flèches = parallèles, petit carré = angle droit.',
  ],
  competences: ['Utiliser le vocabulaire : côté, sommet, diagonale, hauteur', 'Lire et faire le codage d’une figure',
    'Reconnaître parallélogramme, rectangle, losange, carré', 'Connaître leurs propriétés', 'Construire un carré, un rectangle, un losange'],
  questions: [
    ['Qu’est-ce qu’un polygone ?', 'Une figure plane fermée formée de segments', ['Une figure formée de cercles', 'Une figure ouverte', 'Un segment'], ''],
    ['Combien de côtés possède un quadrilatère ?', '4', ['3', '5', '6'], '« quadri » veut dire quatre.'],
    ['Qu’est-ce qu’une diagonale ?', 'Un segment reliant deux sommets non consécutifs', ['Un côté du polygone', 'Un segment reliant deux sommets voisins', 'Une droite parallèle à un côté'], ''],
    ['Combien de diagonales possède un quadrilatère ?', '2', ['1', '4', '0'], ''],
    ['Qu’est-ce qu’un parallélogramme ?', 'Un quadrilatère dont les côtés opposés sont parallèles deux à deux', ['Un quadrilatère avec un seul angle droit', 'Un triangle particulier', 'Un quadrilatère sans côtés parallèles'], ''],
    ['Dans un parallélogramme, les côtés opposés…', 'ont la même longueur', ['sont perpendiculaires', 'sont toujours de longueurs différentes', 'se coupent'], ''],
    ['Qu’est-ce qu’un rectangle ?', 'Un parallélogramme qui a 4 angles droits', ['Un parallélogramme qui a 4 côtés égaux', 'Un quadrilatère quelconque', 'Un polygone à 3 côtés'], ''],
    ['Que peut-on dire des diagonales d’un rectangle ?', 'Elles ont la même longueur', ['Elles sont parallèles', 'Elles n’existent pas', 'L’une est le double de l’autre'], ''],
    ['Qu’est-ce qu’un losange ?', 'Un parallélogramme qui a 4 côtés de même longueur', ['Un parallélogramme qui a 4 angles droits', 'Un quadrilatère sans côtés égaux', 'Un triangle isocèle'], ''],
    ['Que peut-on dire des diagonales d’un losange ?', 'Elles se coupent en leur milieu', ['Elles sont parallèles', 'Elles ne se coupent pas', 'Elles sont des côtés du losange'], ''],
    ['Un carré est…', 'à la fois un rectangle et un losange', ['un rectangle mais pas un losange', 'un losange mais pas un rectangle', 'ni un rectangle ni un losange'], '4 angles droits et 4 côtés égaux.'],
    ['Quelle phrase est vraie ?', 'Tous les carrés sont des rectangles', ['Tous les rectangles sont des carrés', 'Tous les losanges sont des carrés', 'Aucun carré n’est un losange'], ''],
    ['Un trapèze est-il un parallélogramme ?', 'Non', ['Oui', 'Oui, s’il est grand', 'Seulement s’il a 4 côtés'], ''],
    ['Comment code-t-on un angle droit sur une figure ?', 'Par un petit carré', ['Par une flèche', 'Par deux petits traits', 'Par un point'], ''],
    ['Comment code-t-on deux côtés de même longueur ?', 'Par de petits traits identiques', ['Par un petit carré', 'Par des flèches', 'Par une croix'], ''],
    ['Qu’est-ce qu’un sommet ?', 'Un point de rencontre de deux côtés', ['Le milieu d’un côté', 'Le centre de la figure', 'Un segment'], ''],
    ['Un parallélogramme a 4 angles droits, mais ses côtés ne sont pas tous égaux. C’est…', 'un rectangle', ['un losange', 'un carré', 'un trapèze'], ''],
    ['Un parallélogramme a 4 côtés égaux, mais pas d’angle droit. C’est…', 'un losange', ['un rectangle', 'un carré', 'un trapèze'], ''],
    ['Un rectangle est-il toujours un carré ?', 'Non, seulement si ses 4 côtés sont égaux', ['Oui, toujours', 'Non, jamais', 'Oui, s’il a 4 angles droits'], ''],
    ['Qu’est-ce qu’une hauteur ?', 'Un segment perpendiculaire à un côté (la base)', ['Un segment parallèle à un côté', 'Le plus grand côté', 'Une diagonale'], ''],
    ['Tous les rectangles et tous les losanges sont…', 'des parallélogrammes', ['des carrés', 'des trapèzes', 'des triangles'], ''],
  ],
  exercicesA: [
    { t: 'Qui suis-je ?', e: '<p>a) Je suis un parallélogramme et j’ai 4 angles droits.<br>b) Je suis un parallélogramme et mes 4 côtés ont la même longueur.<br>c) J’ai 4 angles droits et 4 côtés de même longueur.<br>d) Je suis un segment qui relie deux sommets non consécutifs d’un polygone.</p>',
      c: '<p>a) Un rectangle. b) Un losange. c) Un carré. d) Une diagonale.</p>' },
    { t: 'Vrai ou faux ?', e: '<p>a) Tous les carrés sont des losanges.<br>b) Tous les rectangles sont des carrés.<br>c) Un losange est un parallélogramme.<br>d) Un trapèze est un parallélogramme.<br>e) Les diagonales d’un rectangle ont la même longueur.</p>',
      c: '<p>a) Vrai. b) Faux. c) Vrai. d) Faux. e) Vrai.</p>' },
    { t: 'Constructions', e: '<p>Construis et code :</p><p>a) un carré ABCD tel que AB = 4,5 cm ;<br>b) un rectangle RSTU tel que RS = 6 cm et RU = 4 cm. Trace ses diagonales et mesure-les : que remarques-tu ?</p>',
      c: '<p>a) Utilise l’équerre pour les angles droits et reporte 4,5 cm sur chaque côté. Code les 4 côtés égaux et les 4 angles droits.</p><p>b) Les diagonales [RT] et [SU] ont la <b>même longueur</b> (environ 7,2 cm) : c’est une propriété du rectangle.</p>' },
    { t: 'Un losange', bonus: true, e: '<p>MALI est un losange tel que MA = 4,2 cm et ML = 5,5 cm.</p><p>1) Fais une figure à main levée. Que représente [ML] ?<br>2) Construis MALI en vraie grandeur.</p>',
      c: '<p>1) M et L ne sont pas des sommets consécutifs : [ML] est une <b>diagonale</b>.</p><p>2) Trace [ML] = 5,5 cm. Avec le compas ouvert à 4,2 cm, trace des arcs de centre M et de centre L de chaque côté de [ML] : ils se coupent en A et en I. Trace les 4 côtés.</p>' },
  ],
  exercicesB: [
    { t: 'Tableau des propriétés', e: '<p>Recopie et complète par oui ou non.</p><div class="defile"><table><tr><th></th><th>Parallélogramme</th><th>Rectangle</th><th>Losange</th><th>Carré</th></tr><tr><th>Côtés opposés parallèles</th><td>…</td><td>…</td><td>…</td><td>…</td></tr><tr><th>4 angles droits</th><td>…</td><td>…</td><td>…</td><td>…</td></tr><tr><th>4 côtés de même longueur</th><td>…</td><td>…</td><td>…</td><td>…</td></tr></table></div>',
      c: '<p>Côtés opposés parallèles : oui, oui, oui, oui.</p><p>4 angles droits : pas forcément (non), oui, pas forcément (non), oui.</p><p>4 côtés de même longueur : pas forcément (non), pas forcément (non), oui, oui.</p>' },
    { t: 'Rectangle et diagonale', e: '<p>Construis un rectangle GHIJ tel que GH = 4,8 cm et GI = 7,5 cm. (Attention : [GI] est une diagonale.)</p>',
      c: '<p>Trace [GH] = 4,8 cm. Trace à l’équerre la perpendiculaire à (GH) passant par H. Trace un arc de centre G et de rayon 7,5 cm : il coupe cette perpendiculaire en I. Termine le rectangle avec l’équerre pour placer J.</p>' },
    { t: 'Losange à construire', e: '<p>Construis un losange ABCD de côté 4 cm tel que AC = 6 cm. Écris ton programme de construction.</p>',
      c: '<p>① Tracer le segment [AC] de 6 cm. ② Tracer deux arcs de cercle de centre A et de rayon 4 cm, de chaque côté de [AC]. ③ Tracer deux arcs de centre C et de rayon 4 cm. ④ Les arcs se coupent en B et D. ⑤ Tracer [AB], [BC], [CD] et [DA].</p>' },
  ],
};

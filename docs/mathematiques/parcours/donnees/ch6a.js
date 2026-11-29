// Chapitre 6 – Polygones : triangles
PARCOURS.chapitres.ch6a = {
  numero: 'Chapitre 6', titre: 'Triangles', court: 'Ch. 6 – Triangles',
  cours: `
<h3>1. Définition et somme des angles</h3>
<div class="def"><p>Un <b>polygone</b> est une figure plane fermée, délimitée par des segments. Un <b>triangle</b> est un polygone à trois côtés (et donc trois sommets).</p></div>
<div class="retenir"><p><b>Propriété :</b> dans un triangle, la somme des angles vaut <b>180°</b>.<br>{BAC} + {CBA} + {ACB} = 180°</p></div>
<p>Si on connaît deux angles, on peut donc calculer le troisième. Exemple : {ABC} = 40° et {CAB} = 65°. Alors {BCA} = 180° − (40° + 65°) = 180° − 105° = 75°.</p>
<p>Contre-exemple : on ne peut pas tracer un triangle d’angles 30°, 60° et 40°, car leur somme vaut 130° et non 180°.</p>

<h3>2. Inégalité triangulaire</h3>
<div class="retenir"><p>Dans un triangle, la longueur d’un côté est toujours <b>inférieure à la somme</b> des longueurs des deux autres côtés.</p></div>
<p><b>En pratique :</b> pour savoir si un triangle est constructible, on compare le <b>plus grand côté</b> à la somme des deux autres.</p>
<ul><li>Plus grand côté < somme des deux autres : le triangle est constructible.</li>
<li>Plus grand côté = somme des deux autres : les points sont alignés, le triangle est <b>aplati</b>.</li>
<li>Plus grand côté > somme des deux autres : impossible.</li></ul>
<p>Exemple : AB = 2 cm, BC = 1 cm, AC = 4 cm. Impossible, car 4 > 2 + 1.</p>

<h3>3. Construire un triangle</h3>
<p><b>Trois longueurs connues (règle et compas) :</b> ① on trace un côté ; ② d’une extrémité, on trace un arc de cercle de rayon la deuxième longueur ; ③ de l’autre extrémité, un arc de rayon la troisième longueur ; ④ les arcs se coupent au troisième sommet.</p>
<p><b>Deux côtés et l’angle qu’ils forment :</b> on trace un côté, on trace l’angle au rapporteur, on reporte la deuxième longueur sur la demi-droite.</p>
<p><b>Un côté et les deux angles adjacents</b> (aux extrémités de ce côté) : on trace le côté, puis un angle à chaque extrémité. Les deux demi-droites se coupent au troisième sommet.</p>
<div class="astuce"><p>Fais toujours une <b>figure à main levée</b> codée avant de construire, et laisse apparents tes traits de construction.</p></div>

<h3>4. Triangles particuliers</h3>
${FIG.triangles}
<div class="def"><p><b>Triangle rectangle :</b> il possède un angle droit. Le côté opposé à l’angle droit est l’<b>hypoténuse</b> : c’est le plus grand côté.</p>
<p>Si un triangle est rectangle, ses deux angles aigus sont <b>complémentaires</b> (somme 90°). Réciproquement, si un triangle a deux angles complémentaires, il est rectangle.</p></div>
<div class="def"><p><b>Triangle isocèle :</b> il possède deux côtés de même longueur. Si ABC est isocèle en A, alors AB = AC ; A est le <b>sommet principal</b> et [BC] est la <b>base</b>.</p>
<p>Si un triangle est isocèle, ses <b>angles à la base</b> ont la même mesure. Réciproquement, si un triangle a deux angles de même mesure, il est isocèle.</p></div>
<div class="def"><p><b>Triangle équilatéral :</b> ses trois côtés ont la même longueur. Chacun de ses angles mesure <b>60°</b>. C’est un triangle isocèle particulier.</p></div>`,
  memo: [
    'La somme des angles d’un triangle vaut 180°.',
    'Inégalité triangulaire : chaque côté est plus petit que la somme des deux autres. On teste avec le plus grand côté.',
    'Plus grand côté = somme des deux autres → triangle aplati (points alignés).',
    'Rectangle : un angle droit, hypoténuse en face, les deux angles aigus sont complémentaires.',
    'Isocèle en A : AB = AC, base [BC], angles à la base égaux.',
    'Équilatéral : trois côtés égaux, trois angles de 60°.',
    'Trois longueurs → règle et compas (arcs de cercle). Avec un angle → rapporteur.',
  ],
  competences: ['Calculer le troisième angle d’un triangle', 'Dire si un triangle est constructible (inégalité triangulaire)',
    'Construire un triangle connaissant trois longueurs', 'Construire un triangle avec des angles', 'Reconnaître et utiliser les triangles rectangle, isocèle, équilatéral'],
  questions: [
    ['Combien vaut la somme des angles d’un triangle ?', '180°', ['90°', '360°', '100°'], ''],
    ['Dans un triangle, deux angles mesurent 40° et 65°. Combien mesure le troisième ?', '75°', ['105°', '85°', '25°'], '180 − (40 + 65) = 75.'],
    ['Peut-on tracer un triangle dont les angles mesurent 30°, 60° et 40° ?', 'Non, car la somme vaut 130°', ['Oui', 'Oui, c’est un triangle rectangle', 'Non, car 60° est trop grand'], 'La somme doit être égale à 180°.'],
    ['Que dit l’inégalité triangulaire ?', 'Un côté est toujours plus petit que la somme des deux autres', ['Un côté est toujours plus grand que la somme des deux autres', 'Les trois côtés sont égaux', 'La somme des côtés vaut 180'], ''],
    ['Peut-on construire un triangle de côtés 2 cm, 1 cm et 4 cm ?', 'Non, car 4 > 2 + 1', ['Oui', 'Oui, il est aplati', 'Non, car 1 est trop petit'], 'Le plus grand côté dépasse la somme des deux autres.'],
    ['Peut-on construire un triangle de côtés 3 cm, 4 cm et 5 cm ?', 'Oui, car 5 < 3 + 4', ['Non, car 5 > 4', 'Non, il est aplati', 'Non, car 3 + 4 = 7'], ''],
    ['Un triangle a pour côtés 2 cm, 3 cm et 5 cm. Que se passe-t-il ?', 'Il est aplati : les trois points sont alignés', ['C’est un triangle rectangle', 'C’est un triangle isocèle', 'C’est un triangle équilatéral'], '5 = 2 + 3.'],
    ['Qu’est-ce qu’un triangle rectangle ?', 'Un triangle qui possède un angle droit', ['Un triangle à deux côtés égaux', 'Un triangle à trois côtés égaux', 'Un triangle en forme de rectangle'], ''],
    ['Dans un triangle rectangle, qu’est-ce que l’hypoténuse ?', 'Le côté opposé à l’angle droit', ['Un côté de l’angle droit', 'Le plus petit côté', 'Le sommet de l’angle droit'], 'C’est aussi le plus grand côté.'],
    ['Dans un triangle rectangle, les deux angles aigus sont…', 'complémentaires', ['supplémentaires', 'égaux', 'obtus'], 'Leur somme vaut 90°.'],
    ['Un triangle rectangle a un angle aigu de 35°. Combien mesure l’autre angle aigu ?', '55°', ['145°', '35°', '65°'], '90 − 35 = 55.'],
    ['Qu’est-ce qu’un triangle isocèle ?', 'Un triangle qui a deux côtés de même longueur', ['Un triangle qui a un angle droit', 'Un triangle sans côtés égaux', 'Un triangle aplati'], ''],
    ['Dans un triangle isocèle, les angles à la base…', 'ont la même mesure', ['sont complémentaires', 'mesurent 60°', 'sont droits'], ''],
    ['ABC est isocèle en A. Quelle égalité est vraie ?', 'AB = AC', ['AB = BC', 'BC = AC', 'AB = 2 × BC'], 'A est le sommet commun aux deux côtés égaux.'],
    ['ABC est isocèle en A. Quelle est sa base ?', '[BC]', ['[AB]', '[AC]', 'Le point A'], 'La base est le côté opposé au sommet principal.'],
    ['Qu’est-ce qu’un triangle équilatéral ?', 'Un triangle dont les trois côtés ont la même longueur', ['Un triangle qui a un angle droit', 'Un triangle qui a seulement deux côtés égaux', 'Un triangle aplati'], ''],
    ['Combien mesure chaque angle d’un triangle équilatéral ?', '60°', ['90°', '45°', '180°'], '180 ÷ 3 = 60.'],
    ['ABC est isocèle en A et {BAC} = 40°. Combien mesure chaque angle à la base ?', '70°', ['40°', '140°', '60°'], '(180 − 40) ÷ 2 = 70.'],
    ['Quels instruments pour construire un triangle connaissant ses trois longueurs ?', 'La règle graduée et le compas', ['Le rapporteur seul', 'L’équerre seule', 'La règle seule'], 'On trace deux arcs de cercle.'],
    ['Un triangle a deux angles de 50° et 40°. Que peut-on dire ?', 'Il est rectangle', ['Il est équilatéral', 'Il est isocèle', 'Il est impossible'], '50 + 40 = 90 : les angles sont complémentaires, le troisième mesure 90°.'],
    ['Peut-on construire le triangle TOI avec TO = 2,6 cm, TI = 1,8 cm et OI = 1,2 cm ?', 'Oui, car 2,6 < 1,8 + 1,2', ['Non, car 2,6 > 1,8', 'Non, il est aplati', 'Non, car 1,2 est trop petit'], '1,8 + 1,2 = 3.'],
    ['Un triangle a deux angles de 60°. Que peut-on dire ?', 'Il est équilatéral', ['Il est rectangle', 'Il est aplati', 'Il est impossible'], 'Le troisième angle mesure aussi 60°.'],
  ],
  exercicesA: [
    { t: 'Calculs d’angles', e: '<p>Calcule l’angle manquant.</p><p>a) Triangle ABC avec {ABC} = 40° et {CAB} = 65°.<br>b) Triangle DEF rectangle en D avec {DEF} = 28°.<br>c) Triangle GHI isocèle en G avec {GHI} = 50° : calcule {GIH} et {HGI}.</p>',
      c: '<p>a) {BCA} = 180 − (40 + 65) = <b>75°</b>.</p><p>b) Les angles aigus sont complémentaires : {DFE} = 90 − 28 = <b>62°</b>.</p><p>c) Les angles à la base sont égaux : {GIH} = <b>50°</b>. Puis {HGI} = 180 − (50 + 50) = <b>80°</b>.</p>' },
    { t: 'Constructible ou non ?', e: '<p>Dis si on peut construire un triangle avec ces longueurs. Justifie.</p><p>a) 5 cm ; 7,2 cm ; 2,8 cm<br>b) 2 cm ; 1 cm ; 4 cm<br>c) 3 cm ; 4,5 cm ; 7,5 cm<br>d) Triangle isocèle de côtés 4,6 cm ; 4,6 cm ; 8 cm</p>',
      c: '<p>a) 5 + 2,8 = 7,8 et 7,2 < 7,8 : <b>oui</b>.</p><p>b) 2 + 1 = 3 et 4 > 3 : <b>non</b>.</p><p>c) 3 + 4,5 = 7,5 : égalité, le triangle est <b>aplati</b>.</p><p>d) 4,6 + 4,6 = 9,2 et 8 < 9,2 : <b>oui</b>.</p>' },
    { t: 'Constructions au compas', e: '<p>Fais une figure à main levée, puis construis en vraie grandeur (laisse les traits de construction) :</p><p>1) le triangle CAT tel que CA = 5 cm, CT = 7,2 cm et AT = 2,8 cm ;<br>2) le triangle équilatéral YES de côté 5,3 cm.</p>',
      c: '<p>1) Trace [CT] = 7,2 cm, puis un arc de centre C de rayon 5 cm et un arc de centre T de rayon 2,8 cm. Ils se coupent en A.</p><p>2) Trace [YE] = 5,3 cm, puis deux arcs de rayon 5,3 cm de centres Y et E. Vérifie au rapporteur : chaque angle mesure 60°.</p>' },
    { t: 'Constructions avec des angles', bonus: true, e: '<p>1) Construis un triangle ABC tel que AB = 5,2 cm, BC = 6,9 cm et {ABC} = 36°.<br>2) Construis un triangle NOS tel que NO = 4,7 cm, {NOS} = 47° et {SNO} = 76°. Calcule {NSO}.</p>',
      c: '<p>1) Trace [BA] = 5,2 cm, l’angle de 36° en B, puis reporte 6,9 cm sur la demi-droite pour placer C.</p><p>2) Trace [NO], l’angle de 47° en O et l’angle de 76° en N : les demi-droites se coupent en S. {NSO} = 180 − (47 + 76) = <b>57°</b>.</p>' },
  ],
  exercicesB: [
    { t: 'Nature du triangle', e: '<p>Donne la nature d’un triangle dont les angles mesurent :</p><p>a) 90°, 35° et 55° ; b) 70°, 70° et 40° ; c) 60°, 60° et 60° ; d) 100°, 50° et 30°.</p>',
      c: '<p>a) Rectangle. b) Isocèle (deux angles égaux). c) Équilatéral. d) Quelconque.</p>' },
    { t: 'Aider Maxime', e: '<p>On veut construire un triangle SIX tel que SI = 4,3 cm, SX = 3,2 cm et {SXI} = 105°. Maxime commence par tracer [SI] et ne sait pas comment continuer.</p><p>1) Que peux-tu lui conseiller ?<br>2) Réalise la figure en vraie grandeur.</p>',
      c: '<p>1) L’angle connu a pour sommet X : il vaut mieux commencer par le côté [SX], qui touche cet angle.</p><p>2) Trace [XS] = 3,2 cm, puis une demi-droite d’origine X formant un angle de 105° avec [XS). Trace un arc de centre S et de rayon 4,3 cm : il coupe la demi-droite en I.</p>' },
    { t: 'Triangle rectangle', e: '<p>Construis un triangle LMN rectangle en M tel que LN = 9 cm et MN = 6 cm. Quel côté est l’hypoténuse ?</p>',
      c: '<p>Trace [MN] = 6 cm. Trace à l’équerre la perpendiculaire à (MN) passant par M. Trace un arc de centre N et de rayon 9 cm : il coupe la perpendiculaire en L.</p><p>L’hypoténuse est <b>[LN]</b>, le côté opposé à l’angle droit.</p>' },
  ],
};

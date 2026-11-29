// Chapitre 5 – Angles
PARCOURS.chapitres.ch5 = {
  numero: 'Chapitre 5', titre: 'Angles', court: 'Ch. 5 – Angles',
  cours: `
<h3>1. Qu’est-ce qu’un angle ?</h3>
${FIG.angleVocab}
<div class="def"><p>Un <b>angle</b> est délimité par deux demi-droites de même origine. Les deux demi-droites sont les <b>côtés</b> de l’angle et leur origine est le <b>sommet</b> de l’angle.</p></div>
<p>Ici, O est le sommet de l’angle {xOy}. Ses côtés sont [Ox) et [Oy). Comme A ∈ [Ox) et B ∈ [Oy), on peut aussi le noter {AOB}.</p>
<div class="retenir"><p>Dans le nom d’un angle, le sommet est toujours la lettre du <b>milieu</b>.</p></div>

<h3>2. Mesure et vocabulaire</h3>
<p>L’unité de mesure d’un angle est le <b>degré</b>, noté °.</p>
${FIG.angles}
<div class="def"><p><b>Angle aigu :</b> entre 0° et 90°. <b>Angle droit :</b> 90°. <b>Angle obtus :</b> entre 90° et 180°. <b>Angle plat :</b> 180°.</p></div>

<h3>3. Mesurer un angle avec le rapporteur</h3>
<p>Pour mesurer {AOB} : ① on place le <b>centre</b> du rapporteur sur le sommet O ; ② on place la graduation <b>0</b> sur la demi-droite [OA) ; ③ on lit la graduation où la demi-droite [OB) coupe le rapporteur (on prolonge les côtés si nécessaire).</p>
<div class="attention"><p><b>Attention</b> au sens de lecture : on part du 0 placé sur [OA) et on suit cette graduation-là. Vérifie : un angle aigu doit mesurer moins de 90°, un angle obtus plus de 90°.</p></div>

<h3>4. Tracer un angle de mesure donnée</h3>
<p>Pour tracer {xOy} = 50° : ① on trace la demi-droite [Ox) ; ② on place le centre du rapporteur sur O et la graduation 0 sur [Ox) ; ③ on fait une marque à la graduation 50 ; ④ on trace la demi-droite [Oy) passant par cette marque.</p>

<h3>5. Vocabulaire des paires d’angles</h3>
${FIG.paires}
<div class="def"><p><b>Angles complémentaires :</b> la somme de leurs mesures est égale à 90°.</p>
<p><b>Angles supplémentaires :</b> la somme de leurs mesures est égale à 180°.</p>
<p><b>Angles opposés par le sommet :</b> ils ont le même sommet et leurs côtés sont dans le prolongement les uns des autres.</p>
<p><b>Bissectrice d’un angle :</b> droite qui partage l’angle en deux angles de même mesure.</p></div>`,
  memo: [
    'Un angle : deux demi-droites de même origine. Le sommet est la lettre du milieu : {AOB} a pour sommet O.',
    'Aigu : moins de 90°. Droit : 90°. Obtus : entre 90° et 180°. Plat : 180°.',
    'Rapporteur : centre sur le sommet, graduation 0 sur un côté, on lit dans le sens qui part de ce 0.',
    'Complémentaires : somme 90°. Supplémentaires : somme 180°.',
    'Opposés par le sommet : même sommet, côtés dans le prolongement les uns des autres.',
    'La bissectrice partage un angle en deux angles de même mesure.',
  ],
  competences: ['Nommer un angle, son sommet et ses côtés', 'Reconnaître un angle aigu, droit, obtus, plat',
    'Mesurer un angle au rapporteur', 'Tracer un angle de mesure donnée', 'Utiliser complémentaires, supplémentaires et bissectrice'],
  questions: [
    ['Quel est le sommet de l’angle {xOy} ?', 'Le point O', ['Le point x', 'Le point y', 'La demi-droite [Ox)'], 'C’est la lettre du milieu.'],
    ['Quels sont les côtés de l’angle {xOy} ?', 'Les demi-droites [Ox) et [Oy)', ['Les points x et y', 'Les segments [xy] et [Oy]', 'Le point O'], ''],
    ['Quelle est l’unité de mesure des angles ?', 'Le degré', ['Le centimètre', 'Le litre', 'Le pourcentage'], 'Il se note °.'],
    ['Un angle mesure 35°. Il est…', 'aigu', ['droit', 'obtus', 'plat'], '35° est entre 0° et 90°.'],
    ['Un angle mesure 90°. Il est…', 'droit', ['aigu', 'obtus', 'plat'], ''],
    ['Un angle mesure 120°. Il est…', 'obtus', ['aigu', 'droit', 'plat'], '120° est entre 90° et 180°.'],
    ['Un angle mesure 180°. Il est…', 'plat', ['aigu', 'droit', 'obtus'], ''],
    ['Quel instrument sert à mesurer un angle ?', 'Le rapporteur', ['Le compas', 'L’équerre', 'La règle graduée'], ''],
    ['Pour mesurer un angle, où place-t-on le centre du rapporteur ?', 'Sur le sommet de l’angle', ['Sur un côté, n’importe où', 'Au milieu de l’angle', 'À l’extérieur de l’angle'], ''],
    ['Deux angles sont complémentaires quand la somme de leurs mesures vaut…', '90°', ['180°', '360°', '100°'], ''],
    ['Deux angles sont supplémentaires quand la somme de leurs mesures vaut…', '180°', ['90°', '360°', '100°'], ''],
    ['Un angle mesure 35°. Combien mesure un angle complémentaire ?', '55°', ['145°', '65°', '35°'], '90 − 35 = 55.'],
    ['Un angle mesure 110°. Combien mesure un angle supplémentaire ?', '70°', ['20°', '250°', '110°'], '180 − 110 = 70.'],
    ['Qu’est-ce que la bissectrice d’un angle ?', 'Une droite qui partage l’angle en deux angles de même mesure', ['Une droite perpendiculaire à un côté', 'Le sommet de l’angle', 'Une droite parallèle à un côté'], ''],
    ['On trace la bissectrice d’un angle de 70°. Que obtient-on ?', 'Deux angles de 35°', ['Deux angles de 70°', 'Deux angles de 140°', 'Un angle de 20° et un de 50°'], '70 ÷ 2 = 35.'],
    ['Deux angles opposés par le sommet ont…', 'le même sommet et des côtés dans le prolongement les uns des autres', ['un côté commun et une somme de 90°', 'des sommets différents', 'toujours une mesure de 90°'], ''],
    ['Dans le nom {AOB}, quelle lettre désigne le sommet ?', 'O', ['A', 'B', 'Aucune'], 'Toujours la lettre du milieu.'],
    ['Entre quelles mesures se trouve un angle obtus ?', 'Entre 90° et 180°', ['Entre 0° et 90°', 'Entre 180° et 360°', 'Entre 45° et 90°'], ''],
    ['Entre quelles mesures se trouve un angle aigu ?', 'Entre 0° et 90°', ['Entre 90° et 180°', 'Entre 0° et 180°', 'Entre 100° et 180°'], ''],
    ['A ∈ [Ox) et B ∈ [Oy). Quel autre nom peut-on donner à l’angle {xOy} ?', '{AOB}', ['{OAB}', '{ABO}', '{xyO}'], 'Le sommet O reste au milieu.'],
    ['Avec le rapporteur, on lit la mesure…', 'en partant de la graduation 0 placée sur un côté de l’angle', ['toujours sur les graduations du bord', 'en partant de 180', 'n’importe comment'], ''],
    ['Tu mesures un angle aigu et tu lis 130°. Que s’est-il passé ?', 'Tu as lu la mauvaise graduation : il mesure 50°', ['C’est normal', 'L’angle est en fait obtus', 'Le rapporteur est cassé'], '180 − 130 = 50 : un angle aigu mesure moins de 90°.'],
  ],
  exercicesA: [
    { t: 'Nature des angles', e: '<p>Donne la nature (aigu, droit, obtus ou plat) des angles de mesure : 12° ; 90° ; 147° ; 89° ; 180° ; 91°.</p>',
      c: '<p>12° : aigu ; 90° : droit ; 147° : obtus ; 89° : aigu ; 180° : plat ; 91° : obtus.</p>' },
    { t: 'Calculs d’angles', e: '<p>1) Combien mesure l’angle complémentaire d’un angle de 28° ?<br>2) Combien mesure l’angle supplémentaire d’un angle de 65° ?<br>3) On trace la bissectrice d’un angle de 124°. Combien mesure chacun des deux angles obtenus ?</p>',
      c: '<p>1) 90 − 28 = <b>62°</b>. 2) 180 − 65 = <b>115°</b>. 3) 124 ÷ 2 = <b>62°</b>.</p>' },
    { t: 'Tracer des angles', e: '<p>Avec ton rapporteur, construis un angle {xOy} de 50°, puis un angle {uSv} de 125°. Indique la nature de chacun.</p>',
      c: '<p>Méthode : tracer un côté, placer le centre du rapporteur sur le sommet et le 0 sur ce côté, marquer la graduation, tracer le deuxième côté.</p><p>{xOy} = 50° est aigu (il doit être plus « fermé » qu’un angle droit). {uSv} = 125° est obtus.</p>' },
    { t: 'Bissectrice', bonus: true, e: '<p>1) Trace un angle {AOB} de 80°.<br>2) Trace sa bissectrice [Oz) à l’aide du rapporteur.<br>3) Combien mesurent {AOz} et {zOB} ?</p>',
      c: '<p>La bissectrice passe par la graduation 40. <b>{AOz} = {zOB} = 40°</b>.</p>' },
  ],
  exercicesB: [
    { t: 'Vrai ou faux ?', e: '<p>a) Un angle de 95° est aigu.<br>b) Deux angles de 45° sont complémentaires.<br>c) Deux angles droits sont supplémentaires.<br>d) Le sommet de l’angle {RST} est le point R.<br>e) La bissectrice d’un angle droit donne deux angles de 45°.</p>',
      c: '<p>a) Faux (obtus). b) Vrai (45 + 45 = 90). c) Vrai (90 + 90 = 180). d) Faux : c’est S. e) Vrai.</p>' },
    { t: 'Figure à construire', e: '<p>1) Trace un segment [AB] de 6 cm.<br>2) Trace la demi-droite [Ax) telle que {BAx} = 40°.<br>3) Du même côté, trace la demi-droite [By) telle que {ABy} = 60°.<br>4) Les deux demi-droites se coupent en C. Mesure l’angle {ACB}.</p>',
      c: '<p>Tu dois trouver environ <b>80°</b> (à 1 ou 2 degrés près). En effet, dans un triangle la somme des angles vaut 180° : 180 − 40 − 60 = 80.</p>' },
    { t: 'Supplémentaires', e: '<p>Les angles {xOy} et {yOz} sont supplémentaires et {xOy} = 47°.</p><p>1) Calcule {yOz}.<br>2) Donne la nature de chacun des deux angles.</p>',
      c: '<p>1) 180 − 47 = <b>133°</b>.</p><p>2) {xOy} est aigu, {yOz} est obtus.</p>' },
  ],
};

// Chapitre 6 – Polygones : droites particulières du triangle
PARCOURS.chapitres.ch6c = {
  numero: 'Chapitre 6', titre: 'Droites particulières', court: 'Ch. 6 – Droites particulières',
  cours: `
<div class="retenir"><p><b>Rappel :</b> la distance entre un point et une droite se mesure sur la <b>perpendiculaire</b> à la droite passant par ce point. C’est le chemin le plus court.</p></div>
${FIG.droitesTri}

<h3>1. Les médiatrices</h3>
<div class="def"><p>La <b>médiatrice</b> d’un segment est la droite qui coupe ce segment perpendiculairement en son milieu.</p></div>
<p><b>Tracé au compas :</b> ① on choisit un écartement <b>supérieur à la moitié</b> de la longueur du segment, et on le garde ; ② on trace un arc de cercle au-dessus et au-dessous du segment depuis une extrémité ; ③ on fait de même depuis l’autre extrémité ; ④ on trace la droite passant par les deux points d’intersection des arcs.</p>
<p>Un point situé sur la médiatrice d’un segment est à égale distance de ses extrémités.</p>
<div class="retenir"><p>Les trois médiatrices d’un triangle sont <b>concourantes</b> (elles se coupent en un même point). Ce point O est équidistant des trois sommets : OA = OB = OC. C’est le centre du <b>cercle circonscrit</b> au triangle, le cercle qui passe par les trois sommets.</p></div>

<h3>2. Les hauteurs</h3>
<div class="def"><p>Une <b>hauteur</b> d’un triangle est la droite qui passe par un sommet et qui est perpendiculaire au côté opposé à ce sommet.</p></div>
<p>On la trace à l’équerre.</p>
<div class="retenir"><p>Les trois hauteurs d’un triangle sont concourantes en un point H appelé <b>orthocentre</b> du triangle.</p></div>

<h3>3. Les médianes</h3>
<div class="def"><p>Une <b>médiane</b> d’un triangle est la droite qui joint un sommet au milieu du côté opposé.</p></div>
<div class="retenir"><p>Les trois médianes d’un triangle sont concourantes en un point G appelé <b>centre de gravité</b> du triangle.</p></div>

<h3>4. Les bissectrices</h3>
<div class="def"><p>La <b>bissectrice</b> d’un angle est la droite qui partage cet angle en deux angles de même mesure.</p></div>
<p>Les points de la bissectrice d’un angle sont à égale distance des deux côtés de l’angle.</p>
<p><b>Tracé au compas</b> de la bissectrice de {AOB} : ① un arc de centre O coupe les côtés en M et N ; ② sans changer l’écartement, un arc de centre M puis un arc de centre N, à l’intérieur de l’angle ; ③ ils se coupent en E ; ④ on trace la droite (OE).</p>
<div class="retenir"><p>Les trois bissectrices d’un triangle sont concourantes en un point I équidistant des trois côtés. C’est le centre du <b>cercle inscrit</b> dans le triangle : il est à l’intérieur du triangle et touche chaque côté en un seul point.</p></div>

<h3>5. Tableau pour tout retenir</h3>
<div class="defile"><table>
<tr><th>Droite</th><th>Elle passe par…</th><th>Point de concours</th></tr>
<tr><td>Médiatrice</td><td>le milieu d’un côté, perpendiculairement</td><td>centre du cercle circonscrit</td></tr>
<tr><td>Hauteur</td><td>un sommet, perpendiculairement au côté opposé</td><td>orthocentre</td></tr>
<tr><td>Médiane</td><td>un sommet et le milieu du côté opposé</td><td>centre de gravité</td></tr>
<tr><td>Bissectrice</td><td>un sommet, en partageant l’angle en deux</td><td>centre du cercle inscrit</td></tr>
</table></div>`,
  memo: [
    'Concourantes : qui se coupent en un même point.',
    'Médiatrice : perpendiculaire à un côté en son milieu. Les 3 médiatrices → centre du cercle circonscrit (passe par les 3 sommets).',
    'Hauteur : passe par un sommet, perpendiculaire au côté opposé. Les 3 hauteurs → orthocentre.',
    'Médiane : joint un sommet au milieu du côté opposé. Les 3 médianes → centre de gravité.',
    'Bissectrice : partage un angle en deux angles égaux. Les 3 bissectrices → centre du cercle inscrit (touche les 3 côtés).',
    'Compas pour la médiatrice : écartement plus grand que la moitié du segment, et on ne le change pas.',
  ],
  competences: ['Définir médiatrice, hauteur, médiane, bissectrice', 'Tracer une médiatrice au compas', 'Tracer une hauteur à l’équerre',
    'Tracer une médiane et une bissectrice', 'Nommer les quatre points de concours', 'Tracer le cercle circonscrit'],
  questions: [
    ['Qu’est-ce que la médiatrice d’un segment ?', 'La droite qui coupe ce segment perpendiculairement en son milieu', ['La droite qui passe par une extrémité', 'Une droite parallèle au segment', 'Le milieu du segment'], ''],
    ['Un point situé sur la médiatrice d’un segment est…', 'à égale distance des deux extrémités', ['au milieu du segment forcément', 'sur le segment forcément', 'plus près d’une extrémité'], ''],
    ['Où se coupent les trois médiatrices d’un triangle ?', 'Au centre du cercle circonscrit', ['À l’orthocentre', 'Au centre de gravité', 'Au centre du cercle inscrit'], ''],
    ['Qu’est-ce que le cercle circonscrit à un triangle ?', 'Le cercle qui passe par les trois sommets', ['Le cercle à l’intérieur du triangle', 'Le cercle qui passe par les milieux des côtés', 'Un cercle de rayon 3 cm'], ''],
    ['Que signifie « droites concourantes » ?', 'Des droites qui se coupent en un même point', ['Des droites parallèles', 'Des droites perpendiculaires', 'Des droites de même longueur'], ''],
    ['Qu’est-ce qu’une hauteur d’un triangle ?', 'La droite passant par un sommet et perpendiculaire au côté opposé', ['La droite joignant un sommet au milieu du côté opposé', 'La droite qui partage un angle en deux', 'Le plus grand côté'], ''],
    ['Comment s’appelle le point de concours des hauteurs ?', 'L’orthocentre', ['Le centre de gravité', 'Le centre du cercle inscrit', 'Le centre du cercle circonscrit'], ''],
    ['Qu’est-ce qu’une médiane d’un triangle ?', 'La droite joignant un sommet au milieu du côté opposé', ['La droite perpendiculaire à un côté en son milieu', 'La droite qui partage un angle en deux', 'La droite perpendiculaire au côté opposé'], ''],
    ['Comment s’appelle le point de concours des médianes ?', 'Le centre de gravité', ['L’orthocentre', 'Le centre du cercle inscrit', 'Le centre du cercle circonscrit'], ''],
    ['Qu’est-ce que la bissectrice d’un angle ?', 'La droite qui partage l’angle en deux angles de même mesure', ['La droite perpendiculaire à un côté', 'La droite qui passe par le milieu d’un côté', 'Un côté de l’angle'], ''],
    ['Où se coupent les trois bissectrices d’un triangle ?', 'Au centre du cercle inscrit', ['À l’orthocentre', 'Au centre de gravité', 'Au centre du cercle circonscrit'], ''],
    ['Qu’est-ce que le cercle inscrit dans un triangle ?', 'Le cercle à l’intérieur du triangle qui touche chaque côté en un point', ['Le cercle qui passe par les trois sommets', 'Le cercle qui entoure le triangle', 'Un cercle de centre un sommet'], ''],
    ['Quel instrument utilise-t-on pour tracer une hauteur ?', 'L’équerre', ['Le compas seul', 'Le rapporteur', 'La règle seule'], 'Une hauteur est perpendiculaire à un côté.'],
    ['Combien de médiatrices possède un triangle ?', '3', ['1', '2', '6'], 'Une par côté.'],
    ['Comment mesure-t-on la distance d’un point à une droite ?', 'Sur la perpendiculaire à la droite passant par ce point', ['Sur une parallèle à la droite', 'En prenant n’importe quel point de la droite', 'Avec le rapporteur'], 'C’est le chemin le plus court.'],
    ['O est le centre du cercle circonscrit au triangle ABC. Alors…', 'OA = OB = OC', ['OA = AB', 'O est sur le côté [AB]', 'OA + OB = OC'], 'Ce sont trois rayons du même cercle.'],
    ['Pour tracer une médiatrice au compas, l’écartement doit être…', 'supérieur à la moitié de la longueur du segment', ['inférieur à la moitié de la longueur du segment', 'égal à 1 cm', 'changé entre les deux extrémités'], 'Sinon les arcs ne se croisent pas.'],
    ['Je passe par un sommet et par le milieu du côté opposé. Je suis…', 'une médiane', ['une hauteur', 'une médiatrice', 'une bissectrice'], ''],
    ['Je passe par un sommet et je suis perpendiculaire au côté opposé. Je suis…', 'une hauteur', ['une médiane', 'une médiatrice', 'une bissectrice'], ''],
    ['Les points de la bissectrice d’un angle sont…', 'à égale distance des deux côtés de l’angle', ['à égale distance des trois sommets', 'tous sur un côté de l’angle', 'à l’extérieur de l’angle'], ''],
    ['Je coupe un côté perpendiculairement en son milieu. Je suis…', 'une médiatrice', ['une médiane', 'une hauteur', 'une bissectrice'], 'Elle ne passe pas forcément par un sommet.'],
  ],
  exercicesA: [
    { t: 'Associer', e: '<p>Associe chaque droite à sa définition et à son point de concours.</p><p>Droites : médiatrice, hauteur, médiane, bissectrice.<br>Points : orthocentre, centre de gravité, centre du cercle inscrit, centre du cercle circonscrit.</p>',
      c: '<p>Médiatrice : perpendiculaire à un côté en son milieu → centre du cercle circonscrit.</p><p>Hauteur : passe par un sommet, perpendiculaire au côté opposé → orthocentre.</p><p>Médiane : joint un sommet au milieu du côté opposé → centre de gravité.</p><p>Bissectrice : partage un angle en deux angles égaux → centre du cercle inscrit.</p>' },
    { t: 'Cercle circonscrit', e: '<p>1) Construis un triangle ABC tel que AB = 7 cm, AC = 6 cm et BC = 5 cm.<br>2) Trace au compas les médiatrices des trois côtés. Elles se coupent en O.<br>3) Trace le cercle de centre O passant par A. Que remarques-tu ?</p>',
      c: '<p>Les trois médiatrices sont concourantes en O. Le cercle de centre O passant par A passe aussi par B et C : c’est le <b>cercle circonscrit</b> au triangle, car OA = OB = OC.</p><p>Si ton cercle ne passe pas exactement par les trois sommets, reprends tes médiatrices avec un crayon bien taillé.</p>' },
    { t: 'Les hauteurs', e: '<p>1) Trace un triangle IJK non rectangle.<br>2) Trace à l’équerre ses hauteurs issues de I, de J et de K.<br>3) Que remarques-tu ?</p>',
      c: '<p>Les trois hauteurs se coupent en un même point : elles sont <b>concourantes</b>. Ce point est l’<b>orthocentre</b> du triangle.</p><p>Remarque : si le triangle a un angle obtus, il faut prolonger des côtés et l’orthocentre est à l’extérieur du triangle.</p>' },
    { t: 'Les médianes', bonus: true, e: '<p>Trace un triangle DEF. Place les milieux des trois côtés à la règle graduée, puis trace les trois médianes. Comment s’appelle leur point d’intersection G ?</p>',
      c: '<p>Les trois médianes sont concourantes en G, le <b>centre de gravité</b> du triangle.</p>' },
  ],
  exercicesB: [
    { t: 'Qui suis-je ?', e: '<p>a) Je suis le point de concours des hauteurs.<br>b) Je suis le cercle qui passe par les trois sommets d’un triangle.<br>c) Je suis le centre du cercle inscrit : quelles droites se coupent en moi ?<br>d) Je suis la droite qui joint un sommet au milieu du côté opposé.</p>',
      c: '<p>a) L’orthocentre. b) Le cercle circonscrit. c) Les trois bissectrices. d) Une médiane.</p>' },
    { t: 'Bissectrices', e: '<p>1) Construis un triangle de côtés 8 cm, 6 cm et 7 cm.<br>2) Trace les bissectrices de deux de ses angles (au compas ou au rapporteur). Elles se coupent en I.<br>3) Trace la troisième bissectrice. Passe-t-elle par I ?</p>',
      c: '<p>Oui : les trois bissectrices sont concourantes. I est le centre du <b>cercle inscrit</b> dans le triangle.</p>' },
    { t: 'Une droite, plusieurs rôles', e: '<p>Dans un triangle ABC, I est le milieu de [BC].</p><p>1) Que représente la droite (AI) pour le triangle ?<br>2) On suppose en plus que (AI) est perpendiculaire à (BC). Que représente alors (AI) pour le segment [BC] ? Que peut-on en déduire pour AB et AC ?</p>',
      c: '<p>1) (AI) joint un sommet au milieu du côté opposé : c’est une <b>médiane</b>.</p><p>2) (AI) passe par le milieu de [BC] et lui est perpendiculaire : c’est la <b>médiatrice</b> de [BC] (et aussi la hauteur issue de A). A est sur la médiatrice de [BC], donc <b>AB = AC</b> : le triangle est isocèle en A.</p>' },
  ],
};

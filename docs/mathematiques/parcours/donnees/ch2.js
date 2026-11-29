// Chapitre 2 – Introduction à la géométrie
PARCOURS.chapitres.ch2 = {
  numero: 'Chapitre 2', titre: 'Introduction à la géométrie', court: 'Ch. 2 – Géométrie',
  cours: `
<h3>1. Droite, demi-droite, segment</h3>
${FIG.droites}
<div class="retenir"><p>La <b>droite</b> qui passe par A et B se note <b>(AB)</b>.</p>
<p>La <b>demi-droite</b> d’origine A qui passe par B se note <b>[AB)</b>.</p>
<p>Le <b>segment</b> d’extrémités A et B se note <b>[AB]</b>. Sa longueur se note AB.</p></div>
<p>Des points sont <b>alignés</b> s’ils appartiennent à une même droite. Une droite est formée d’une infinité de points alignés.</p>
<p>Le <b>milieu</b> d’un segment est le point du segment situé à égale distance de ses extrémités.</p>

<h3>2. Les symboles ∈ et ∉</h3>
<p>« C appartient à la droite (AB) » se note <b>C ∈ (AB)</b>.</p>
<p>« C n’appartient pas au segment [AB] » se note <b>C ∉ [AB]</b>.</p>

<h3>3. Positions relatives de deux droites</h3>
${FIG.positions}
<div class="def"><p><b>Droites sécantes :</b> droites qui se coupent en un seul point, appelé point d’intersection.</p>
<p><b>Droites perpendiculaires :</b> droites sécantes qui forment un angle droit. On note (d₁) ⊥ (d₂).</p>
<p><b>Droites parallèles :</b> droites qui ne se coupent jamais, même si on les prolonge. On note (d₁) // (d₂).</p></div>
<p>Deux droites sont toujours soit sécantes, soit parallèles. Deux droites parallèles sont soit confondues (une infinité de points communs), soit strictement parallèles (aucun point commun).</p>

<h3>4. Trois propriétés à connaître par cœur</h3>
<div class="retenir">
<p>① Si deux droites sont parallèles, toute droite <b>parallèle</b> à l’une est <b>parallèle</b> à l’autre.</p>
<p>② Si deux droites sont parallèles, toute droite <b>perpendiculaire</b> à l’une est <b>perpendiculaire</b> à l’autre.</p>
<p>③ Si deux droites sont perpendiculaires, toute droite <b>perpendiculaire</b> à l’une est <b>parallèle</b> à l’autre.<br>(Autrement dit : deux droites perpendiculaires à une même droite sont parallèles entre elles.)</p></div>

<h3>5. Tracer une perpendiculaire, tracer une parallèle</h3>
<p><b>Perpendiculaire à (d₁) passant par A :</b> on place un côté de l’angle droit de l’équerre le long de (d₁), on fait glisser l’équerre jusqu’à ce que l’autre côté passe par A, on trace, on prolonge à la règle et on code l’angle droit.</p>
${FIG.distance}
<div class="def"><p>Si H est le point d’intersection de (d₁) et de la perpendiculaire passant par A, la <b>distance du point A à la droite (d₁)</b> est la longueur AH. C’est le chemin le plus court.</p></div>
<p><b>Parallèle à (d₁) passant par A :</b> on place un côté de l’équerre le long de (d₁), on pose la règle contre l’autre côté, puis on fait glisser l’équerre le long de la règle jusqu’au point A et on trace.</p>

<h3>6. Médiatrice d’un segment</h3>
${FIG.mediatrice}
<div class="def"><p>La <b>médiatrice</b> d’un segment est la droite qui passe par le milieu de ce segment et qui lui est perpendiculaire.</p></div>
<p><b>Tracé à l’équerre :</b> on place le milieu I à la règle graduée, puis on trace la perpendiculaire à [AB] passant par I.</p>
<p><b>Tracé au compas :</b> on trace des arcs de cercle de même rayon, de centre A puis de centre B, de chaque côté du segment. On relie les deux points d’intersection des arcs.</p>
<div class="retenir"><p>Si M est sur la médiatrice de [AB], alors <b>MA = MB</b> (M est équidistant de A et de B).</p>
<p>Si MA = MB, alors M est sur la médiatrice de [AB].</p></div>`,
  memo: [
    '(AB) : droite. [AB) : demi-droite d’origine A. [AB] : segment. AB : longueur.',
    '∈ signifie « appartient à », ∉ signifie « n’appartient pas à ».',
    'Sécantes : un seul point commun. Perpendiculaires (⊥) : sécantes en formant un angle droit. Parallèles (//) : ne se coupent jamais.',
    'Deux droites parallèles à une même droite sont parallèles entre elles.',
    'Si deux droites sont parallèles, une perpendiculaire à l’une est perpendiculaire à l’autre.',
    'Deux droites perpendiculaires à une même droite sont parallèles entre elles.',
    'Distance d’un point A à une droite : longueur AH, mesurée sur la perpendiculaire.',
    'Médiatrice de [AB] : perpendiculaire à [AB] passant par son milieu. M sur la médiatrice ⇔ MA = MB.',
  ],
  competences: ['Utiliser les notations (AB), [AB), [AB], ∈ et ∉', 'Reconnaître des droites sécantes, perpendiculaires, parallèles',
    'Utiliser les trois propriétés pour justifier', 'Tracer une perpendiculaire et une parallèle passant par un point', 'Tracer une médiatrice et utiliser MA = MB'],
  questions: [
    ['Comment note-t-on la droite qui passe par les points A et B ?', '(AB)', ['[AB]', '[AB)', 'AB'], 'Des parenthèses des deux côtés : la droite ne s’arrête pas.'],
    ['Que désigne la notation [AB) ?', 'La demi-droite d’origine A passant par B', ['Le segment d’extrémités A et B', 'La droite passant par A et B', 'La demi-droite d’origine B passant par A'], 'Le crochet est du côté de l’origine A.'],
    ['Que désigne la notation [AB] ?', 'Le segment d’extrémités A et B', ['La droite passant par A et B', 'La longueur de A à B', 'La demi-droite d’origine A'], 'Deux crochets : on s’arrête en A et en B.'],
    ['Quand dit-on que des points sont alignés ?', 'Quand ils appartiennent à une même droite', ['Quand ils sont à la même distance', 'Quand ils sont sur un même cercle', 'Quand ils sont au nombre de trois'], ''],
    ['Comment écrit-on « le point C appartient à la droite (AB) » ?', 'C ∈ (AB)', ['C ∉ (AB)', 'C // (AB)', 'C ⊥ (AB)'], '∈ se lit « appartient à ».'],
    ['Que signifie le symbole ∉ ?', 'N’appartient pas à', ['Appartient à', 'Est parallèle à', 'Est perpendiculaire à'], ''],
    ['Que sont des droites sécantes ?', 'Des droites qui se coupent en un seul point', ['Des droites qui ne se coupent jamais', 'Des droites qui ont tous leurs points communs', 'Des droites tracées à la règle'], 'Ce point est le point d’intersection.'],
    ['Que sont des droites perpendiculaires ?', 'Des droites sécantes qui forment un angle droit', ['Des droites qui ne se coupent jamais', 'Des droites qui se coupent en deux points', 'Des droites de même longueur'], ''],
    ['Deux droites ne se coupent jamais, même si on les prolonge. Elles sont…', 'parallèles', ['sécantes', 'perpendiculaires', 'alignées'], ''],
    ['(d₁) // (d₂) et (d₃) // (d₁). Que peut-on dire de (d₃) et (d₂) ?', 'Elles sont parallèles', ['Elles sont perpendiculaires', 'Elles sont sécantes', 'On ne peut rien dire'], 'Si deux droites sont parallèles, toute parallèle à l’une est parallèle à l’autre.'],
    ['(d₁) // (d₂) et (d₃) ⊥ (d₁). Que peut-on dire de (d₃) et (d₂) ?', 'Elles sont perpendiculaires', ['Elles sont parallèles', 'Elles sont confondues', 'On ne peut rien dire'], 'Si deux droites sont parallèles, toute perpendiculaire à l’une est perpendiculaire à l’autre.'],
    ['(d₁) ⊥ (d₃) et (d₂) ⊥ (d₃). Que peut-on dire de (d₁) et (d₂) ?', 'Elles sont parallèles', ['Elles sont perpendiculaires', 'Elles sont sécantes', 'On ne peut rien dire'], 'Deux droites perpendiculaires à une même droite sont parallèles.'],
    ['Quel instrument utilise-t-on pour tracer une perpendiculaire ?', 'L’équerre', ['Le rapporteur', 'Le compas seul', 'La gomme'], 'On place l’angle droit de l’équerre le long de la droite.'],
    ['H est le point où la perpendiculaire à (d) passant par A coupe (d). Que représente AH ?', 'La distance du point A à la droite (d)', ['La médiatrice de (d)', 'La longueur de la droite (d)', 'Le milieu de (d)'], 'C’est le chemin le plus court de A à la droite.'],
    ['Qu’est-ce que la médiatrice d’un segment ?', 'La droite perpendiculaire au segment qui passe par son milieu', ['La droite parallèle au segment', 'Le milieu du segment', 'Une droite qui passe par une extrémité du segment'], 'Deux conditions : milieu ET perpendiculaire.'],
    ['M est un point de la médiatrice de [AB]. Alors…', 'MA = MB', ['MA = AB', 'M est le milieu de [AB]', 'M ∈ [AB]'], 'Tout point de la médiatrice est équidistant de A et de B.'],
    ['On sait que MA = MB. Où se trouve le point M ?', 'Sur la médiatrice de [AB]', ['Sur le segment [AB] forcément', 'Sur la parallèle à (AB)', 'Au point A'], ''],
    ['[AB] mesure 10 cm et I est son milieu. Combien mesure AI ?', '5 cm', ['10 cm', '20 cm', '2,5 cm'], 'Le milieu partage le segment en deux segments de même longueur.'],
    ['Deux droites tracées sur une feuille sont toujours…', 'soit sécantes, soit parallèles', ['perpendiculaires', 'sécantes', 'parallèles'], ''],
    ['Comment appelle-t-on le point commun à deux droites sécantes ?', 'Le point d’intersection', ['Le milieu', 'L’origine', 'L’abscisse'], ''],
    ['Pour tracer une médiatrice au compas, on trace des arcs de cercle…', 'de même rayon, de centre A puis de centre B', ['de rayons différents', 'de centre le milieu du segment', 'avec une ouverture de 1 cm seulement'], 'On ne change pas l’écartement du compas entre A et B.'],
    ['Quel symbole signifie « est perpendiculaire à » ?', '⊥', ['//', '∈', '∉'], ''],
  ],
  exercicesA: [
    { t: 'Notations', e: '<p>Écris avec les symboles mathématiques :</p><p>a) Le point C appartient à la droite (AB).<br>b) Le point D n’appartient pas au segment [AB].<br>c) La droite (d₁) est perpendiculaire à la droite (d₂).<br>d) Les droites (AB) et (CD) sont parallèles.</p>',
      c: '<p>a) C ∈ (AB) ; b) D ∉ [AB] ; c) (d₁) ⊥ (d₂) ; d) (AB) // (CD).</p>' },
    { t: 'Tracer et justifier', e: '<p>1) Place trois points F, G et H non alignés. Trace la droite (FG).<br>2) Trace la droite (d₁), perpendiculaire à (FG) passant par F.<br>3) Trace la droite (d₂), parallèle à (FG) passant par H.<br>4) Que peut-on dire des droites (d₁) et (d₂) ? Justifie.</p>',
      c: '<p>4) On sait que (d₂) // (FG) et que (d₁) ⊥ (FG).</p><p>Or, si deux droites sont parallèles, toute droite perpendiculaire à l’une est perpendiculaire à l’autre.</p><p>Donc <b>(d₁) ⊥ (d₂)</b>.</p><p>Vérifie ta figure : l’angle droit en F est codé, et tu peux contrôler à l’équerre que (d₁) et (d₂) sont bien perpendiculaires.</p>' },
    { t: 'Milieu et codage', e: '<p>1) Trace un segment [TU] de longueur 7 cm et place son milieu R. Code la figure.<br>2) Combien mesure TR ?</p>',
      c: '<p>R est à 3,5 cm de T. On code TR et RU avec le même petit trait : <b>TR = RU = 3,5 cm</b>.</p>' },
    { t: 'Médiatrice', bonus: true, e: '<p>1) Trace un segment [AB] de 8 cm, puis sa médiatrice (d) au compas.<br>2) Place un point M sur (d) tel que MA = 5 cm.<br>3) Sans mesurer, combien mesure MB ? Justifie.</p>',
      c: '<p>3) M est sur la médiatrice de [AB], donc M est équidistant de A et de B : <b>MB = MA = 5 cm</b>.</p>' },
  ],
  exercicesB: [
    { t: 'Deux justifications', e: '<p>1) Place quatre points A, B, C et D (C et D en dehors de la droite (AB)).<br>2) Trace la droite (d) perpendiculaire à (AB) passant par C.<br>3) Trace la droite (d₁) perpendiculaire à (d) passant par D.<br>4) Que peut-on dire de (d₁) et (AB) ? Justifie.<br>5) Trace la droite (d₂) parallèle à (AB) passant par C. Que peut-on dire de (d) et (d₂) ? Justifie.</p>',
      c: '<p>4) (AB) ⊥ (d) et (d₁) ⊥ (d). Or, si deux droites sont perpendiculaires à une même droite, elles sont parallèles. Donc <b>(d₁) // (AB)</b>.</p><p>5) (d₂) // (AB) et (d) ⊥ (AB). Or, si deux droites sont parallèles, toute perpendiculaire à l’une est perpendiculaire à l’autre. Donc <b>(d) ⊥ (d₂)</b>.</p>' },
    { t: 'Vrai ou faux ?', e: '<p>a) Deux droites perpendiculaires sont sécantes.<br>b) Deux droites sécantes sont toujours perpendiculaires.<br>c) Le milieu d’un segment appartient à sa médiatrice.<br>d) [AB) et [BA) désignent la même demi-droite.<br>e) Si MA = MB, alors M est forcément le milieu de [AB].</p>',
      c: '<p>a) Vrai. b) Faux (il faut un angle droit). c) Vrai. d) Faux : elles n’ont pas la même origine. e) Faux : M est sur la médiatrice de [AB], pas forcément au milieu.</p>' },
    { t: 'Construction', e: '<p>1) Trace un triangle FGH tel que FG = 8 cm, FH = 11 cm et HG = 5 cm.<br>2) Trace la droite (d) parallèle à (FH) passant par G.<br>3) Place le milieu I du segment [HG]. Combien mesure HI ?</p>',
      c: '<p>1) Trace [FH] = 11 cm, puis un arc de centre F de rayon 8 cm et un arc de centre H de rayon 5 cm : ils se coupent en G.</p><p>2) Utilise l’équerre et la règle (glissement de l’équerre le long de la règle).</p><p>3) HI = 5 ÷ 2 = <b>2,5 cm</b>.</p>' },
  ],
};

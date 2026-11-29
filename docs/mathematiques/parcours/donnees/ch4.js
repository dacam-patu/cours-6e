// Chapitre 4 – Cercle
PARCOURS.chapitres.ch4 = {
  numero: 'Chapitre 4', titre: 'Cercle', court: 'Ch. 4 – Cercle',
  cours: `
<h3>1. Définition</h3>
<div class="def"><p>Un <b>cercle</b> est l’ensemble des points situés à égale distance d’un point donné, appelé le <b>centre</b>. Cette distance s’appelle le <b>rayon</b> du cercle.</p></div>
<div class="retenir"><p>Si un point A est à 3 cm du point O, alors il appartient au cercle de centre O et de rayon 3 cm.</p></div>

<h3>2. Vocabulaire</h3>
${FIG.cercle}
<div class="defile"><table>
<tr><th>Mot</th><th>Définition</th><th>Sur la figure</th></tr>
<tr><td>Centre</td><td>Point à partir duquel on trace le cercle</td><td>O</td></tr>
<tr><td>Rayon</td><td>Segment reliant le centre à un point du cercle</td><td>[OB]</td></tr>
<tr><td>Diamètre</td><td>Segment passant par le centre et reliant deux points opposés du cercle</td><td>[CD]</td></tr>
<tr><td>Corde</td><td>Segment reliant deux points du cercle (sans forcément passer par le centre)</td><td>[AC]</td></tr>
<tr><td>Arc de cercle</td><td>Portion du cercle entre deux points</td><td>l’arc BD</td></tr>
<tr><td>Disque</td><td>Surface délimitée par un cercle</td><td>tout l’intérieur</td></tr>
</table></div>
<div class="retenir"><p>Le diamètre est le <b>double</b> du rayon : diamètre = 2 × rayon.</p></div>
<p>Les points situés à <b>moins</b> que le rayon du centre sont à l’intérieur du cercle ; ceux situés à <b>plus</b> que le rayon sont à l’extérieur.</p>

<h3>3. Tracer un cercle au compas</h3>
<p>① Place un point O : c’est le centre. ② Ouvre ton compas à la mesure du rayon, à l’aide de la règle. ③ Pique la pointe sèche sur O. ④ Fais un tour complet sans bouger la pointe.</p>
<div class="astuce"><p>Le compas sert aussi à <b>reporter une longueur</b> : on garde le même écartement.</p></div>
<div class="attention"><p><b>Attention</b> à l’énoncé : « cercle de <b>diamètre</b> 5 cm » → on ouvre le compas à 2,5 cm !</p></div>

<h3>4. Programme de construction</h3>
<p>Exemple : ① Trace un segment [AB] de 6 cm. ② Trace le cercle de centre A et de rayon AB. ③ Place un point C sur ce cercle. ④ Trace le triangle ABC.</p>
<div class="retenir"><p>L’ordre des étapes est très important. Ici, B et C sont sur le cercle de centre A : AB = AC = 6 cm.</p></div>`,
  memo: [
    'Cercle : tous les points à la même distance du centre. Cette distance est le rayon.',
    'Rayon : segment du centre à un point du cercle. Diamètre : segment qui passe par le centre et relie deux points du cercle.',
    'Diamètre = 2 × rayon.',
    'Corde : segment reliant deux points du cercle. Arc : portion du cercle. Disque : surface à l’intérieur.',
    'Tous les rayons d’un même cercle ont la même longueur : si A et B sont sur le cercle de centre O, alors OA = OB.',
    'Moins que le rayon → à l’intérieur ; exactement le rayon → sur le cercle ; plus → à l’extérieur.',
  ],
  competences: ['Connaître le vocabulaire du cercle', 'Passer du rayon au diamètre et inversement',
    'Tracer un cercle de rayon ou de diamètre donné', 'Situer un point par rapport à un cercle', 'Suivre un programme de construction'],
  questions: [
    ['Qu’est-ce qu’un cercle ?', 'L’ensemble des points situés à égale distance du centre', ['Une surface ronde coloriée', 'Un segment qui passe par le centre', 'Un polygone à beaucoup de côtés'], ''],
    ['Qu’est-ce qu’un rayon ?', 'Un segment reliant le centre à un point du cercle', ['Un segment reliant deux points du cercle', 'Une portion du cercle', 'La surface à l’intérieur du cercle'], ''],
    ['Qu’est-ce qu’un diamètre ?', 'Un segment passant par le centre et reliant deux points du cercle', ['Un segment reliant le centre à un point du cercle', 'Une portion du cercle', 'Le tour du cercle'], ''],
    ['Qu’est-ce qu’une corde ?', 'Un segment reliant deux points du cercle', ['Un segment reliant le centre à un point du cercle', 'Une portion du cercle', 'Une droite à l’extérieur du cercle'], 'Elle ne passe pas forcément par le centre.'],
    ['Comment appelle-t-on une portion de cercle entre deux points ?', 'Un arc de cercle', ['Une corde', 'Un disque', 'Un rayon'], ''],
    ['Comment appelle-t-on la surface délimitée par un cercle ?', 'Un disque', ['Un arc', 'Un diamètre', 'Un centre'], ''],
    ['Un cercle a un rayon de 3 cm. Combien mesure son diamètre ?', '6 cm', ['1,5 cm', '3 cm', '9 cm'], 'Diamètre = 2 × rayon.'],
    ['Un cercle a un diamètre de 5 cm. Combien mesure son rayon ?', '2,5 cm', ['10 cm', '5 cm', '2 cm'], 'Rayon = diamètre ÷ 2.'],
    ['Le point A est à 3 cm du point O. Alors A appartient…', 'au cercle de centre O et de rayon 3 cm', ['au cercle de centre A et de rayon 3 cm', 'au cercle de centre O et de diamètre 3 cm', 'à aucun cercle'], ''],
    ['Un cercle de centre O a pour rayon 3 cm. Un point M est à 2 cm de O. Où est M ?', 'À l’intérieur du cercle', ['Sur le cercle', 'À l’extérieur du cercle', 'Au centre'], '2 cm < 3 cm.'],
    ['Quel instrument sert à tracer un cercle ?', 'Le compas', ['L’équerre', 'Le rapporteur', 'La règle seule'], ''],
    ['Quelle est la plus longue corde d’un cercle ?', 'Un diamètre', ['Un rayon', 'Un arc', 'Elles ont toutes la même longueur'], 'Un diamètre est une corde qui passe par le centre.'],
    ['Deux joueurs sont diamétralement opposés sur un cercle de rayon 9,15 m. Quelle distance les sépare ?', '18,30 m', ['9,15 m', '4,575 m', '27,45 m'], 'C’est un diamètre : 2 × 9,15.'],
    ['A et B sont deux points d’un cercle de centre O. Que peut-on dire ?', 'OA = OB', ['OA = AB', 'O est le milieu de [AB]', 'OA est le double de OB'], 'Ce sont deux rayons.'],
    ['On trace le cercle de centre A et de rayon AB. Ce cercle…', 'passe par le point B', ['passe par le point A', 'a pour centre B', 'a pour diamètre AB'], ''],
    ['Tous les rayons d’un même cercle…', 'ont la même longueur', ['sont parallèles', 'sont des diamètres', 'ont des longueurs différentes'], ''],
    ['À quoi peut aussi servir le compas ?', 'À reporter une longueur', ['À mesurer un angle', 'À tracer un angle droit', 'À tracer des parallèles'], ''],
    ['Le centre d’un cercle appartient-il au cercle ?', 'Non, mais il appartient au disque', ['Oui', 'Oui, c’est le point le plus important du cercle', 'Seulement si le rayon est petit'], 'Le centre est à 0 cm de lui-même, pas à la distance du rayon.'],
    ['On veut tracer un cercle de diamètre 8 cm. À combien ouvre-t-on le compas ?', '4 cm', ['8 cm', '16 cm', '2 cm'], 'L’écartement du compas est le rayon.'],
    ['[OB] est un rayon et [CD] un diamètre du même cercle. Alors…', 'CD = 2 × OB', ['CD = OB', 'OB = 2 × CD', 'CD = OB + 2'], ''],
  ],
  exercicesA: [
    { t: 'Vocabulaire', e: `${FIG.cercle}<p>1) Sur cette figure, nomme : le centre, un rayon, un diamètre, une corde.<br>2) Si OB = 3 cm, combien mesurent OC et CD ?</p>`,
      c: '<p>1) Centre : O. Rayon : [OB] (ou [OC], [OD]). Diamètre : [CD]. Corde : [AC] (le diamètre [CD] est aussi une corde).</p><p>2) OC = 3 cm (c’est un rayon) et CD = 2 × 3 = 6 cm.</p>' },
    { t: 'Rayon ou diamètre ?', e: '<p>1) Construis un cercle de diamètre 5 cm.<br>2) Place deux points S et T tels que [ST] soit un diamètre de ce cercle.<br>3) Combien mesure le rayon de ce cercle ?</p>',
      c: '<p>1) On ouvre le compas à 2,5 cm.</p><p>2) [ST] doit passer par le centre.</p><p>3) Rayon = 5 ÷ 2 = <b>2,5 cm</b>.</p>' },
    { t: 'Plus près, plus loin', e: '<p>1) Place un point J.<br>2) Place trois points A, B et C situés à 4,8 cm de J.<br>3) Place trois points D, E et F situés à moins de 4,8 cm de J.<br>4) Place trois points G, H et I situés à plus de 4,8 cm de J.</p>',
      c: '<p>On trace le cercle de centre J et de rayon 4,8 cm. A, B et C sont <b>sur</b> le cercle ; D, E et F sont <b>à l’intérieur</b> ; G, H et I sont <b>à l’extérieur</b>.</p>' },
    { t: 'Les cercles de Samir', bonus: true, e: '<p>Samir a tracé un cercle de centre V et de rayon 8 mm, puis un cercle de centre W et de rayon 1,6 cm. D et H sont les deux points d’intersection de ces cercles. Donne les longueurs VD, VH, WD et WH.</p>',
      c: '<p>D et H sont sur le cercle de centre V : <b>VD = VH = 8 mm</b>.</p><p>D et H sont aussi sur le cercle de centre W : <b>WD = WH = 1,6 cm</b> (16 mm).</p>' },
  ],
  exercicesB: [
    { t: 'Programme de construction', e: '<p>1) Trace un segment [AB] de 6 cm.<br>2) Trace le cercle de centre A et de rayon AB.<br>3) Place un point C sur ce cercle (non aligné avec A et B).<br>4) Trace le triangle ABC. Que peut-on dire des longueurs AB et AC ? Justifie.</p>',
      c: '<p>B et C sont deux points du cercle de centre A : [AB] et [AC] sont deux rayons, donc <b>AB = AC = 6 cm</b>. Le triangle ABC a deux côtés de même longueur : il est isocèle en A.</p>' },
    { t: 'Le rond central', e: '<p>Sur un terrain de football, le cercle central a pour rayon 9,15 m. Le joueur C est au centre. Les joueurs D et L sont sur le cercle, diamétralement opposés.</p><p>1) À quelle distance de C se trouve chacun d’eux ?<br>2) Quelle distance sépare D et L ?<br>3) Un autre joueur se trouve à 9,15 m de C. Que peut-on dire de sa position ?</p>',
      c: '<p>1) 9,15 m (le rayon).</p><p>2) [DL] est un diamètre : 2 × 9,15 = <b>18,30 m</b>.</p><p>3) Il est sur le cercle central.</p>' },
    { t: 'Zone à hachurer', e: '<p>1) Trace un segment [NS] de longueur 5,5 cm.<br>2) Hachure la zone où se trouvent tous les points situés à la fois à moins de 3 cm de N et à moins de 4 cm de S.</p>',
      c: '<p>On trace le cercle de centre N de rayon 3 cm et le cercle de centre S de rayon 4 cm. La zone cherchée est la partie commune aux deux disques (comme 3 + 4 > 5,5, les deux disques se chevauchent).</p>' },
  ],
};

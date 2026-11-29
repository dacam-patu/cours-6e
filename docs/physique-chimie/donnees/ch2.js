// Chapitre 2 – La matière
window.PC = window.PC || { chapitres: {} };
PC.chapitres.ch2 = {
  numero: 'Chapitre 2', titre: 'La matière',
  cours: `
<h3>1 et 2. Les familles de matière et les états de la matière</h3>
<p class="compteur">Rappels utiles pour les exercices 2 à 6 du chapitre. Relis aussi les parties 1 et 2 dans ton cahier.</p>
<div class="def"><p>On peut classer les matières en grandes <b>familles</b> : les <b>métaux</b>, les <b>verres</b>, les <b>matières minérales</b>, les <b>plastiques</b> et les <b>matières organiques</b>.</p></div>
<div class="defile"><table><tr><th>Objet</th><th>Matière</th><th>Famille</th></tr>
<tr><td>Taille-crayon</td><td>Aluminium</td><td>Métaux</td></tr>
<tr><td>Mine de critérium</td><td>Graphite</td><td>Matières minérales</td></tr>
<tr><td>Gomme, capuchon de tube de colle</td><td>PVC, polypropylène</td><td>Plastiques</td></tr>
<tr><td>Morceau de feuille</td><td>Papier</td><td>Matières organiques</td></tr></table></div>
<p>L’eau peut être <b>solide</b> (glace), <b>liquide</b> ou <b>gazeuse</b> (vapeur d’eau). En dessous de <b>0 °C</b>, l’eau devient solide.</p>
<div class="attention"><p><b>Ne pas confondre fondre et se dissoudre !</b></p>
<p>La <b>fusion</b> : une matière solide devient liquide quand on la chauffe (le sucre chauffé dans une casserole pour faire du caramel).</p>
<p>La <b>dissolution</b> : un solide se mélange à un liquide jusqu’à ne plus être visible (le sucre dans le café). Le sucre ne fond pas dans le café : il <b>se dissout</b>.</p></div>

<h3>3. Masse et volume</h3>
<div class="retenir"><p>La <b>masse</b> d’un objet se mesure avec une <b>balance</b>.</p>
<p>Le <b>volume</b> d’un liquide peut se mesurer avec une <b>éprouvette graduée</b>.</p>
<p>Des matières de <b>même masse</b> peuvent avoir des <b>volumes différents</b>.</p>
<p>Des matières de <b>même volume</b> peuvent avoir des <b>masses différentes</b>.</p></div>
<p><b>Vocabulaire — Tarer une balance</b> permet de déduire la masse du récipient contenant la matière à peser : la balance affiche alors seulement la masse de la matière.</p>
${FIGPC.photo('ch2-materiel', 'Matériel : verres en plastique, feutres, balance électronique, éprouvette graduée')}
<p><b>Activité : construire un verre doseur.</b> On mesure à l’éprouvette graduée 100 mL de différentes matières, puis on les pèse :</p>
<div class="defile"><table><tr><th>Matière</th><td>eau</td><td>huile</td><td>sel fin</td><td>sucre en poudre</td><td>farine</td></tr>
<tr><th>Masse de 100 mL</th><td>100 g</td><td>90 g</td><td>120 g</td><td>108 g</td><td>74 g</td></tr></table></div>
<p>Des matières différentes de même volume n’ont pas la même masse.</p>
<div class="def"><p><b>Bilan :</b> les repères de masses de différentes matières ne sont pas au même niveau sur un verre doseur, car la même masse de différentes matières n’occupe pas le même volume.</p></div>
${FIGPC.verreDoseur()}
<p class="compteur">À gauche, les repères de volume. À droite, 100 g de farine, d’eau et de sel n’arrivent pas au même niveau.</p>
<p><b>Graduer le verre en volumes :</b> mesurer 50 mL d’eau, les verser dans le verre, repérer le niveau avec un trait au feutre et écrire « 50 mL ». Recommencer en ajoutant 50 mL à chaque fois (100 mL, 150 mL…).</p>
<p><b>Graduer le verre en masses :</b> choisir une matière (riz, farine, sel, sucre, eau…), tarer la balance, peser 50 g, les verser dans le verre, repérer le niveau d’une autre couleur et écrire « 50 g ». Recommencer en ajoutant 50 g à chaque fois, puis écrire le nom de la matière au-dessus des repères.</p>

<h3>4. Densité et conductivité électrique</h3>
<p>Un échantillon de matière possède différentes <b>propriétés</b> : densité, solubilité, conductivité électrique, élasticité, etc. Chaque propriété peut être mesurée ou évaluée par une expérience : cela permet de <b>caractériser</b> un échantillon de matière et de le comparer à d’autres.</p>
<p><b>a) La densité</b></p>
<div class="duo">${FIGPC.photo('ch2-densite', 'Le capuchon en polypropylène flotte, la gomme en PVC coule')}${FIGPC.densite()}</div>
<div class="retenir"><p>Une matière qui <b>flotte</b> sur l’eau est <b>moins dense</b> que l’eau.</p>
<p>Une matière qui <b>coule</b> dans l’eau est <b>plus dense</b> que l’eau.</p>
<p>Pour un même volume, plus une matière a une grande masse, plus sa densité est grande.</p></div>
<p>Par convention, la densité de l’eau liquide est égale à <b>1</b>. Si l’échantillon coule, sa densité est supérieure à 1 ; s’il remonte en surface, sa densité est inférieure à 1.</p>
<p><b>b) La solubilité</b></p>
<div class="def"><p><b>Soluble (avec l’eau) :</b> solide qui peut se dissoudre dans l’eau liquide.</p></div>
${FIGPC.photo('ch2-solubilite', 'Solubilité du sable et du sel dans l’eau')}
${FIGPC.solubilite()}
<p>Certaines matières peuvent être dissoutes dans l’eau, d’autres non. Le <b>sable n’est pas soluble</b> dans l’eau. Le <b>sel est soluble</b> dans l’eau, mais <b>dans une certaine limite</b> : 1,0 g de sel se dissout entièrement dans 5,0 g d’eau, mais si on ajoute encore 2,0 g, il reste du sel au fond.</p>
<p><b>c) La conductivité électrique</b></p>
<div class="retenir"><p>Pour tester la conductivité électrique d’une matière, on utilise un <b>circuit électrique</b> comportant une <b>pile</b> et une <b>lampe</b>. Si la lampe brille, la matière laisse passer l’électricité.</p>
<p>Une matière <b>conductrice</b> laisse passer l’électricité. Une matière <b>isolante</b> ne la laisse pas passer.</p></div>
${FIGPC.photo('ch2-conductivite', 'Test de conductivité électrique')}
<p><b>À toi de tester :</b></p>
${FIGPC.circuit()}
<p><b>Résultats de l’activité :</b></p>
<div class="defile"><table><tr><th>Objet</th><th>Matière</th><th>Famille</th><th>Coule dans l’eau</th><th>Conducteur électrique</th></tr>
<tr><td>Capuchon de tube de colle</td><td>Polypropylène</td><td>Plastiques</td><td>Non</td><td>Non</td></tr>
<tr><td>Gomme</td><td>PVC</td><td>Plastiques</td><td>Oui</td><td>Non</td></tr>
<tr><td>Mine de critérium</td><td>Graphite</td><td>Matières minérales</td><td>Oui</td><td>Oui</td></tr>
<tr><td>Taille-crayon</td><td>Aluminium</td><td>Métaux</td><td>Oui</td><td>Oui</td></tr>
<tr><td>Morceau de feuille</td><td>Papier</td><td>Matières organiques</td><td>Oui</td><td>Non</td></tr></table></div>
<p>Le capuchon en polypropylène flotte alors que la gomme en PVC coule : <b>tous les plastiques n’ont pas la même densité</b>. L’aluminium conduit l’électricité, mais pas le polypropylène ni le papier.</p>`,
  memo: [
    'Familles de matière : métaux, verres, matières minérales, plastiques, matières organiques.',
    'La masse se mesure avec une balance. Le volume d’un liquide se mesure avec une éprouvette graduée.',
    'Tarer une balance : déduire la masse du récipient pour ne peser que la matière.',
    'Même masse ne veut pas dire même volume ; même volume ne veut pas dire même masse (100 mL d’eau : 100 g ; 100 mL d’huile : 90 g ; 100 mL de farine : 74 g).',
    'Une matière qui flotte sur l’eau est moins dense que l’eau ; une matière qui coule est plus dense que l’eau. La densité de l’eau est 1.',
    'Pour un même volume, plus une matière a une grande masse, plus sa densité est grande.',
    'Soluble : qui peut se dissoudre dans l’eau. Le sel est soluble (dans une certaine limite), le sable ne l’est pas.',
    'Test de conductivité : circuit avec une pile et une lampe. Conductrice : laisse passer l’électricité. Isolante : ne la laisse pas passer.',
    'On caractérise un échantillon de matière par ses propriétés : densité, solubilité, conductivité électrique, élasticité…',
    'Fusion : un solide devient liquide en chauffant. Dissolution : un solide se mélange à un liquide. Le sucre se dissout dans le café, il ne fond pas.',
  ],
  competences: ['Classer une matière dans sa famille', 'Mesurer une masse et un volume avec le bon instrument, en tarant la balance',
    'Expliquer pourquoi les repères d’un verre doseur ne sont pas au même niveau', 'Dire si une matière est plus ou moins dense que l’eau',
    'Dire si une matière est soluble dans l’eau', 'Décrire le test de conductivité électrique', 'Distinguer fusion et dissolution'],
  questions: [
    ['Avec quel instrument mesure-t-on la masse d’un objet ?', 'Une balance', ['Une éprouvette graduée', 'Une règle', 'Un verre doseur'], ''],
    ['Avec quel instrument peut-on mesurer le volume d’un liquide ?', 'Une éprouvette graduée', ['Une balance', 'Un tube à essais', 'Une spatule'], ''],
    ['Que permet de faire « tarer une balance » ?', 'Déduire la masse du récipient qui contient la matière à peser', ['Mesurer le volume du récipient', 'Éteindre la balance', 'Peser deux matières en même temps'], 'Après la tare, la balance affiche 0 avec le récipient posé dessus.'],
    ['100 mL d’eau ont une masse de 100 g. Et 100 mL d’huile ?', '90 g', ['100 g', '120 g', '74 g'], 'Des matières différentes de même volume n’ont pas la même masse.'],
    ['Parmi ces matières, laquelle a la plus grande masse pour 100 mL ?', 'Le sel fin (120 g)', ['L’eau (100 g)', 'L’huile (90 g)', 'La farine (74 g)'], ''],
    ['Parmi ces matières, laquelle a la plus petite masse pour 100 mL ?', 'La farine (74 g)', ['Le sucre en poudre (108 g)', 'L’eau (100 g)', 'L’huile (90 g)'], ''],
    ['Vrai ou faux : 100 g de farine et 100 g de sucre occupent le même volume.', 'Faux : la même masse de matières différentes n’occupe pas le même volume', ['Vrai, car la masse est la même', 'Vrai, car ce sont deux poudres', 'On ne peut pas savoir'], ''],
    ['Sur un verre doseur, pourquoi le repère « 100 g de farine » est-il plus haut que le repère « 100 g de sucre » ?', '100 g de farine occupent un plus grand volume que 100 g de sucre', ['La farine est plus lourde', 'C’est une erreur du fabricant', 'Le sucre est plus blanc'], '100 mL de farine ne pèsent que 74 g, il faut donc plus de 100 mL pour avoir 100 g.'],
    ['Pour graduer un verre en volumes, que verse-t-on à chaque étape ?', '50 mL d’eau mesurés à l’éprouvette graduée', ['50 g de farine pesés à la balance', 'Un verre d’eau plein', 'De l’huile jusqu’au bord'], 'On trace un trait à chaque fois : 50 mL, 100 mL, 150 mL…'],
    ['Un objet flotte sur l’eau. Que peut-on dire de sa matière ?', 'Elle est moins dense que l’eau', ['Elle est plus dense que l’eau', 'Elle est soluble dans l’eau', 'Elle est conductrice'], ''],
    ['Un objet coule dans l’eau. Que peut-on dire de sa matière ?', 'Elle est plus dense que l’eau', ['Elle est moins dense que l’eau', 'Elle est isolante', 'Elle a une densité égale à 0'], ''],
    ['Par convention, quelle est la densité de l’eau liquide ?', '1', ['0', '10', '100'], ''],
    ['Un échantillon coule dans l’eau. Sa densité est…', 'supérieure à 1', ['inférieure à 1', 'égale à 0', 'égale à 1'], ''],
    ['Le capuchon en polypropylène flotte, la gomme en PVC coule. Qu’en conclut-on ?', 'Tous les plastiques n’ont pas la même densité', ['Tous les plastiques flottent', 'Tous les plastiques coulent', 'Le PVC n’est pas un plastique'], ''],
    ['Pour un même volume, quelle matière a la plus grande densité ?', 'Celle qui a la plus grande masse', ['Celle qui a la plus petite masse', 'Celle qui est la plus claire', 'Elles ont toutes la même densité'], ''],
    ['Que signifie « soluble (avec l’eau) » ?', 'Qui peut se dissoudre dans l’eau liquide', ['Qui flotte sur l’eau', 'Qui laisse passer l’électricité', 'Qui coule dans l’eau'], ''],
    ['Le sable est-il soluble dans l’eau ?', 'Non', ['Oui, entièrement', 'Oui, dans une certaine limite', 'Seulement dans l’eau froide'], 'Après agitation et repos, le sable se retrouve au fond du tube.'],
    ['On peut dissoudre autant de sel qu’on veut dans un verre d’eau. Vrai ou faux ?', 'Faux : le sel est soluble, mais dans une certaine limite', ['Vrai', 'Faux : le sel n’est pas soluble', 'Vrai, si on agite longtemps'], 'Avec trop de sel, il en reste au fond.'],
    ['Quel matériel utilise-t-on pour tester la conductivité électrique d’une matière ?', 'Un circuit électrique avec une pile et une lampe', ['Une balance et une éprouvette', 'Un bécher rempli d’eau', 'Un filtre et un entonnoir'], ''],
    ['Dans le test de conductivité, la lampe brille. La matière testée est…', 'conductrice', ['isolante', 'soluble', 'moins dense que l’eau'], 'Elle laisse passer l’électricité.'],
    ['Qu’est-ce qu’une matière isolante ?', 'Une matière qui ne laisse pas passer l’électricité', ['Une matière qui laisse passer l’électricité', 'Une matière qui flotte', 'Une matière qui ne se dissout pas'], ''],
    ['Laquelle de ces matières conduit l’électricité ?', 'L’aluminium', ['Le papier', 'Le polypropylène', 'Le PVC'], 'L’aluminium est un métal.'],
    ['La mine de critérium (graphite) conduit-elle l’électricité ?', 'Oui', ['Non', 'Seulement dans l’eau', 'Seulement si elle est chaude'], 'Dans l’activité, le graphite est noté conducteur.'],
    ['À quelle famille appartient l’aluminium ?', 'Les métaux', ['Les plastiques', 'Les matières organiques', 'Les verres'], ''],
    ['À quelle famille appartient le papier ?', 'Les matières organiques', ['Les matières minérales', 'Les métaux', 'Les plastiques'], ''],
    ['À quelle famille appartient le PVC d’une gomme ?', 'Les plastiques', ['Les métaux', 'Les matières minérales', 'Les matières organiques'], ''],
    ['Laquelle de ces listes ne contient que des propriétés de la matière ?', 'Densité, solubilité, conductivité électrique', ['Balance, éprouvette, pile', 'Métal, verre, plastique', 'Solide, liquide, gaz'], ''],
    ['On met un sucre dans son café et on ne le voit plus. Que s’est-il passé ?', 'Le sucre s’est dissous', ['Le sucre a fondu', 'Le sucre s’est évaporé', 'Le sucre a gelé'], 'Fondre, c’est devenir liquide en chauffant. Ici le sucre se mélange au café : c’est une dissolution.'],
    ['On chauffe du sucre en poudre dans une casserole : il devient liquide. Comment s’appelle ce phénomène ?', 'La fusion', ['La dissolution', 'La solidification', 'L’évaporation'], ''],
    ['En dessous de quelle température l’eau devient-elle solide ?', '0 °C', ['100 °C', '15 °C', '−50 °C'], ''],
    ['Dans l’eau très salée de la mer Morte, le corps humain flotte sans difficulté. Il est donc…', 'moins dense que l’eau de la mer Morte', ['plus dense que l’eau de la mer Morte', 'soluble dans l’eau salée', 'conducteur'], ''],
  ],
  exercices: [
    { t: 'Légender un dessin (exercice 2)', e: FIGPC.photo('ch2-ex2', 'Dessin à légender', 480) + '<p>Associe chaque numéro à l’un des mots suivants : <b>métal, minéral, verre, plastique, matière organique</b>.</p>',
      c: '<p>1) <b>métal</b> (la tour Eiffel)<br>2) <b>verre</b> (le gratte-ciel)<br>3) <b>minéral</b> (la montagne)<br>4) <b>plastique</b> (la bouteille)<br>5) <b>matière organique</b> (l’arbre)</p>' },
    { t: 'Traînée blanche (exercice 3)', e: FIGPC.photo('ch2-ex3', 'Traînée blanche derrière un avion', 480) + '<p>Lorsqu’un avion se déplace, ses réacteurs rejettent de la vapeur d’eau. Quand l’avion est à une altitude suffisante, on voit apparaître derrière lui une traînée blanche. Lors d’un vol, on a relevé les températures de l’air :</p><div class="defile"><table><tr><th>Altitude (m)</th><td>0</td><td>1 000</td><td>2 000</td><td>2 300</td><td>5 000</td><td>10 000</td></tr><tr><th>Température de l’air (°C)</th><td>15</td><td>8,5</td><td>2</td><td>0</td><td>−17,5</td><td>−50</td></tr></table></div><p>1) Explique, en utilisant les informations du tableau, de quoi peuvent être formées les traînées blanches derrière un avion volant à 10 000 m d’altitude.<br>2) En dessous de quelle altitude ce phénomène ne se produit-il pas ?</p>',
      c: '<p>1) À 10 000 m, la température est si basse (−50 °C) que la vapeur d’eau rejetée par les réacteurs devient <b>solide</b>. Les traînées blanches sont constituées de petits <b>cristaux de glace</b>.</p><p>2) Ce phénomène ne peut pas se produire si l’avion vole en dessous de <b>2 300 m</b>, car la température de l’air est alors supérieure à 0 °C.</p>' },
    { t: 'La mer Morte (exercice 4)', e: FIGPC.photo('ch2-ex4', 'Un baigneur flotte sur la mer Morte', 480) + '<p>Habituellement, lorsqu’on se baigne, notre corps coule, ce qui nous oblige à nager pour rester à la surface. Ce n’est pas le cas dans l’eau très salée de la mer Morte, où les corps humains flottent sans difficulté.</p><p>1) Le corps humain est-il habituellement plus dense ou moins dense que l’eau de mer ?<br>2) Le corps humain est-il plus dense ou moins dense que l’eau de la mer Morte ?<br>3) D’où peut provenir, d’après le texte, la densité élevée de l’eau de la mer Morte ?</p>',
      c: '<p>1) Habituellement, le corps coule : il est <b>plus dense</b> que l’eau de mer.</p><p>2) Dans la mer Morte, le corps flotte : il est <b>moins dense</b> que l’eau de la mer Morte.</p><p>3) L’eau de la mer Morte est <b>très salée</b> : c’est la grande quantité de sel dissous qui la rend plus dense.</p>' },
    { t: 'Température ressentie (exercice 5, tâche complexe)', e: '<p>Chaque hiver, les bulletins météo parlent de la température ressentie, toujours inférieure à la température réelle. Elle est calculée pour tenir compte du vent : lorsque le vent souffle, il fait s’évaporer plus rapidement l’eau à la surface de notre corps, ce qui lui retire de l’énergie. Ce qui provoque la sensation de froid, ce n’est pas la température, c’est la quantité d’énergie qui s’échappe. C’est comme lorsqu’on touche un morceau de bois et un morceau de métal placés dans la même pièce, donc à la même température : le métal paraît plus froid car il conduit mieux la chaleur que le bois.</p><p><b>À +4 °C mesurés mais −5 °C « ressentis », l’eau risque-t-elle de se solidifier ?</b> Rédige une réponse argumentée.</p>',
      c: '<p><b>Non</b>, l’eau ne risque pas de se solidifier.</p><p>L’eau devient solide lorsque sa température descend en dessous de 0 °C. Or la température réelle, celle qui est mesurée, est de +4 °C : elle est supérieure à 0 °C.</p><p>La température « ressentie » de −5 °C n’est pas une vraie température : c’est une sensation de froid sur notre corps, due au vent. Elle ne concerne pas l’eau d’une flaque ou d’un lac.</p>' },
    { t: 'Le sucre dans tous ses états (exercice 6)', e: FIGPC.photo('ch2-ex6', 'a : café sucré, b : sucre chauffé, c : sucre pétillant') + '<p><b>a.</b> Du café sucré : un morceau de sucre est plongé dans le café.<br><b>b.</b> Pour faire du caramel, la première étape consiste à faire chauffer du sucre en poudre dans une casserole : on voit du sucre solide et du sucre liquide.<br><b>c.</b> Au contact de la salive ou de l’eau, le sucre pétillant éclate : c’est le résultat de la transformation d’un constituant des cristaux de sucre en un gaz, le dioxyde de carbone.</p><p>1) Critique les phrases de Noah et Chloé et corrige-les : « Le sucre a entièrement fondu dans le café ! » ; « Le sucre pétillant subit une ébullition quand on le met dans la bouche. »<br>2) Attribue à chaque situation le nom du phénomène qui correspond : fusion, dissolution, transformation chimique.<br>3) Quelle est la différence entre une dissolution et une fusion ?</p>',
      c: '<p>1) Le sucre n’a pas fondu : il s’est <b>entièrement dissous</b> dans le café. Le sucre pétillant ne subit pas une ébullition : il subit une <b>transformation chimique</b> (un gaz qui n’était pas là au départ apparaît).</p><p>2) a : <b>dissolution</b> · b : <b>fusion</b> · c : <b>transformation chimique</b>.</p><p>3) Lors d’une <b>fusion</b>, une seule matière passe de l’état solide à l’état liquide quand on la chauffe. Lors d’une <b>dissolution</b>, un solide se mélange à un liquide : il faut deux constituants.</p>' },
    { t: 'Caractériser une matière', e: '<p>Tom teste trois objets. Voici ses résultats :</p><div class="defile"><table><tr><th>Objet</th><th>Dans l’eau</th><th>Lampe du circuit</th></tr><tr><td>Clé en acier</td><td>coule</td><td>brille</td></tr><tr><td>Bouchon en liège</td><td>flotte</td><td>ne brille pas</td></tr><tr><td>Règle en plastique</td><td>coule</td><td>ne brille pas</td></tr></table></div><p>1) Quels objets sont plus denses que l’eau ?<br>2) Quel objet est conducteur ? Lesquels sont isolants ?<br>3) Quelle expérience ferais-tu pour montrer que le sucre est soluble dans l’eau mais pas le sable ?</p>',
      c: '<p>1) La <b>clé</b> et la <b>règle</b> coulent : leurs matières sont plus denses que l’eau. Le liège flotte : il est moins dense que l’eau.</p><p>2) La <b>clé en acier</b> est conductrice (la lampe brille). Le <b>liège</b> et le <b>plastique</b> sont isolants.</p><p>3) Dans deux tubes à essais contenant la même quantité d’eau, je verse la même masse de sucre dans l’un et de sable dans l’autre. J’agite puis je laisse reposer : le sucre n’est plus visible (il s’est dissous), le sable est retombé au fond (il n’est pas soluble).</p>' },
  ],
};

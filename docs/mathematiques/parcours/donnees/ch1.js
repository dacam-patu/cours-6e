// Chapitre 1 – Nombres entiers et nombres décimaux
// Notation des textes : 7//10 = fraction, {ABC} = angle. Ajouter les nouvelles questions À LA FIN de la liste.
PARCOURS.chapitres.ch1 = {
  numero: 'Chapitre 1', titre: 'Nombres entiers et décimaux', court: 'Ch. 1 – Nombres',
  cours: `
<h3>1. Nombres entiers et nombres décimaux</h3>
<div class="def"><p><b>Nombre entier :</b> nombre qui n’a pas de chiffre après la virgule. Exemples : 1 ; 6 ; 978.</p>
<p><b>Nombre décimal :</b> nombre qui peut s’écrire avec une virgule et un nombre <b>fini</b> de chiffres après la virgule. Exemples : 12,78 ; 102,4.</p></div>
<p>Un nombre entier est un nombre décimal particulier, dont la virgule n’est pas notée (6 = 6,0).</p>
<div class="retenir"><p>La <b>partie entière</b> est à gauche de la virgule, la <b>partie décimale</b> est à droite.</p>
<p>Un nombre décimal peut s’écrire sous forme de fraction décimale : 24,19 = 2419//100 et 0,978 = 978//1000.</p></div>
<p><b>Écrire en lettres :</b> « mille » est invariable. « vingt » et « cent » ne prennent pas de « s » s’ils sont suivis d’un autre nombre : 300 s’écrit « trois cents », 307 s’écrit « trois cent sept ».</p>

<h3>2. Écriture décimale et rang des chiffres</h3>
<div class="defile"><table class="num"><tr><th>Dizaines de milliers</th><th>Milliers</th><th>Centaines</th><th>Dizaines</th><th>Unités</th><th></th><th>Dixièmes</th><th>Centièmes</th><th>Millièmes</th></tr>
<tr><td>6</td><td>5</td><td>4</td><td>3</td><td>0</td><td>,</td><td>1</td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td>2</td><td>,</td><td>9</td><td>7</td><td>8</td></tr></table></div>
<p>Dans 65 430,1 : le chiffre des dizaines de milliers est 6, celui des centaines est 4. Dans 2,978 : le chiffre des dixièmes est 9, celui des millièmes est 8.</p>
<p>7//10 = 0,7 (7 dixièmes) ; 7//100 = 0,07 (7 centièmes) ; 7//1000 = 0,007 (7 millièmes).</p>

<h3>3. Décomposer un nombre</h3>
<p>65 430,1 = (6 × 10 000) + (5 × 1 000) + (4 × 100) + (3 × 10) + (0 × 1) + (1 × 0,1)</p>
<p>24,368 = 20 + 4 + 3//10 + 6//100 + 8//1000</p>

<h3>4. Demi-droite graduée</h3>
<div class="def"><p>Une <b>demi-droite graduée</b> a une origine (le nombre 0), une unité de longueur (le nombre 1) et un sens.</p>
<p>Le nombre associé à un point s’appelle son <b>abscisse</b>. On note A(0,4).</p></div>
<svg class="axe" data-axe="0,2" data-points="4:A(0,4);13:B(1,3);19:C(1,9)"></svg>
<p>Ici l’unité est partagée en 10 : chaque graduation vaut 1//10 = 0,1. B est sur la 13<sup>e</sup> graduation après 0 : son abscisse est 13//10 = 1,3.</p>

<h3>5. Comparer, ranger, encadrer, intercaler</h3>
<div class="retenir"><p><b>Pour comparer</b> deux décimaux : on compare d’abord les parties entières. Si elles sont égales, on compare les dixièmes, puis les centièmes, etc.</p></div>
<p>309,5 > 67,7 ; 54,3 > 52,6 ; 73,5 > 73,2 (même partie entière, mais 5 > 2 aux dixièmes).</p>
<div class="attention"><p><b>Attention !</b> 24,6 > 24,35 car on compare les dixièmes : 6 > 3. On peut écrire 24,6 = 24,60 pour s’aider.</p></div>
<p><b>Ordre croissant :</b> du plus petit au plus grand. <b>Ordre décroissant :</b> du plus grand au plus petit.</p>
<p><b>Encadrer :</b> 24 < 24,6 < 25 est un encadrement de 24,6 par deux entiers consécutifs.</p>
<p><b>Intercaler :</b> trouver un nombre entre deux autres : 3,1 < 3,14 < 3,2.</p>

<h3>6. Ordre de grandeur et valeur approchée</h3>
<p>Un <b>ordre de grandeur</b> s’obtient en arrondissant les nombres avant de calculer : 986 + 504 ≈ 1 000 + 500 = 1 500.</p>
<p><b>Valeur approchée au centième :</b> 21,1266 ≈ 21,13 (le chiffre suivant, 6, fait arrondir au-dessus).</p>`,
  memo: [
    'Partie entière à gauche de la virgule, partie décimale à droite.',
    'Rangs après la virgule : dixièmes, centièmes, millièmes. 7//10 = 0,7 ; 7//100 = 0,07 ; 7//1000 = 0,007.',
    'Un entier est un décimal particulier : 4,5 = 4,50 (les zéros à la fin ne changent rien).',
    'L’abscisse d’un point est le nombre associé à ce point sur la demi-droite graduée : A(1,3).',
    'Comparer : d’abord les parties entières, puis dixièmes, centièmes… Piège : 24,6 > 24,35.',
    'Croissant = du plus petit au plus grand. Encadrer : 24 < 24,6 < 25. Intercaler : 3,1 < 3,14 < 3,2.',
    '« mille » est invariable ; trois cents mais trois cent sept.',
  ],
  competences: ['Identifier le rang d’un chiffre', 'Décomposer un nombre', 'Passer d’une fraction décimale à l’écriture décimale',
    'Lire et placer une abscisse', 'Comparer et ranger des décimaux', 'Encadrer et intercaler'],
  questions: [
    ['Dans 345,782, quel est le chiffre des centièmes ?', '8', ['7', '2', '5'], 'C’est le deuxième chiffre après la virgule.'],
    ['Quelle est la partie entière de 125,67 ?', '125', ['67', '12', '12567'], 'Elle est à gauche de la virgule.'],
    ['37//100 = ?', '0,37', ['3,7', '0,037', '37,100'], '37 centièmes.'],
    ['Quelle fraction est égale à 4,28 ?', '428//100', ['428//10', '428//1000', '42//100'], 'Deux chiffres après la virgule : des centièmes.'],
    ['Quel est le plus grand nombre ?', '7,2', ['7,12', '7,09', '7,19'], '7,2 = 7,20.'],
    ['Quelle est la décomposition de 35,47 ?', '30 + 5 + 0,4 + 0,07', ['30 + 5 + 0,04 + 0,7', '35 + 47', '30 + 5 + 4 + 7'], '4 dixièmes et 7 centièmes.'],
    ['Quelle liste est rangée dans l’ordre croissant ?', '3,1 ; 3,25 ; 3,5', ['3,5 ; 3,25 ; 3,1', '3,1 ; 3,5 ; 3,25', '3,25 ; 3,1 ; 3,5'], 'Croissant : du plus petit au plus grand.'],
    ['Quel nombre peut-on intercaler entre 4,2 et 4,3 ?', '4,25', ['4,32', '4,02', '4,19'], '4,20 < 4,25 < 4,30.'],
    ['Quel est l’encadrement de 12,85 par deux entiers consécutifs ?', '12 < 12,85 < 13', ['11 < 12,85 < 12', '13 < 12,85 < 14', '10 < 12,85 < 20'], 'Les entiers consécutifs sont 12 et 13.'],
    ['Que vaut le chiffre 6 dans 25,064 ?', '6 centièmes', ['6 unités', '6 dixièmes', '6 millièmes'], '0,06.'],
    ['Comment s’écrit « trois cent cinq mille huit » en chiffres ?', '305 008', ['350 008', '305 080', '3 005 008'], '305 milliers et 8 unités.'],
    ['7 + 3//10 + 5//100 = ?', '7,35', ['7,035', '7,53', '73,5'], '7 unités, 3 dixièmes, 5 centièmes.'],
    ['Quels nombres sont égaux ?', '4,5 et 4,50', ['4,5 et 4,05', '4,5 et 4,005', '4,5 et 45'], 'Les zéros à la fin de la partie décimale ne changent pas la valeur.'],
    ['Une unité est partagée en 10 graduations. Que vaut une graduation ?', '0,1', ['1', '0,01', '10'], 'Un dixième.'],
    ['Quel est un ordre de grandeur de 986 + 504 ?', '1 500', ['500', '1 000', '2 000'], 'Environ 1 000 + 500.'],
    ['Quelle est la valeur approchée au centième de 12,786 ?', '12,79', ['12,78', '12,8', '12,76'], 'Le chiffre des millièmes est 6 : on arrondit au-dessus.'],
    ['67 × 28 = ?', '1 876', ['1 776', '1 976', '2 876'], '67 × 20 = 1 340 et 67 × 8 = 536.'],
    ['Comment s’écrit « 76 millièmes » ?', '0,076', ['0,76', '7,6', '0,0076'], '76//1000.'],
    ['Quel est le plus petit nombre ?', '0,05', ['0,5', '0,505', '0,55'], '0,05 < 0,50.'],
    ['Quel signe faut-il entre 9,101 et 9,0101 ?', '>', ['<', '=', 'On ne peut pas savoir'], 'Aux dixièmes : 1 > 0.'],
    ['Quel est le chiffre des centaines dans 149 597 871 ?', '8', ['7', '5', '9'], 'Troisième chiffre en partant de la droite.'],
    ['Quelle est l’écriture décimale de 489//100 ?', '4,89', ['48,9', '0,489', '489,100'], '489 centièmes.'],
    ['Programme de calcul : choisir 17, multiplier par 5, ajouter 12, soustraire 7. Résultat ?', '90', ['85', '97', '80'], '17 × 5 = 85 ; 85 + 12 = 97 ; 97 − 7 = 90.'],
    ['Quel nombre est compris entre 0,17 et 0,18 ?', '0,175', ['0,16', '0,185', '0,19'], '0,170 < 0,175 < 0,180.'],
    ['Comment écrit-on 300 en lettres ?', 'trois cents', ['trois cent', 'trois-cents-zéro', 'troi cents'], '« cent » prend un s quand il n’est suivi d’aucun autre nombre.'],
    ['Comment écrit-on 307 en lettres ?', 'trois cent sept', ['trois cents sept', 'trois cents et sept', 'trois sept'], '« cent » est suivi d’un autre nombre : pas de s.'],
    ['Sur une demi-droite graduée, comment appelle-t-on le nombre associé à un point ?', 'Son abscisse', ['Son origine', 'Son unité', 'Sa graduation'], 'On note par exemple A(3).'],
    ['24,19 = ?', '2419//100', ['2419//10', '2419//1000', '24//19'], 'Deux chiffres après la virgule : des centièmes.'],
    ['Quel signe faut-il entre 24,6 et 24,35 ?', '>', ['<', '=', 'On ne peut pas savoir'], 'On compare les dixièmes : 6 > 3.'],
    ['Quelle liste est rangée dans l’ordre décroissant ?', '8,7 ; 8,12 ; 5,04', ['5,04 ; 8,12 ; 8,7', '8,12 ; 8,7 ; 5,04', '8,7 ; 5,04 ; 8,12'], 'Décroissant : du plus grand au plus petit, et 8,7 = 8,70 > 8,12.'],
  ],
  exercicesA: [
    { t: 'Numération', e: '<p>La distance moyenne entre la Terre et le Soleil est de 149 597 871 km. Pour ce nombre, donne :</p><p>a) le chiffre des centaines de mille ; b) le chiffre des dizaines de millions ; c) le chiffre des centaines.</p>',
      c: '<p>a) 5 ; b) 4 ; c) 8.</p>' },
    { t: 'Écrire et décomposer', e: '<p>1) Écris en chiffres : a) treize mille cinq cent vingt-trois ; b) trois cent cinq millions trente mille huit.</p><p>2) Décompose 24 568 comme dans le cours.</p>',
      c: '<p>1) a) 13 523 ; b) 305 030 008.</p><p>2) 24 568 = (2 × 10 000) + (4 × 1 000) + (5 × 100) + (6 × 10) + 8.</p>' },
    { t: 'Fractions décimales', e: '<p>Donne l’écriture décimale de : A = 12//100 ; B = 489//100 ; C = 51//10 ; D = 54//1000 ; E = 5 + 3//10 + 8//100.</p>',
      c: '<p>A = 0,12 ; B = 4,89 ; C = 5,1 ; D = 0,054 ; E = 5,38.</p>' },
    { t: 'Comparer et ranger', e: '<p>1) Compare : a) 17,1 et 17,09 ; b) 9,101 et 9,0101 ; c) 12,78 et 12,8 ; d) 0,004 et 0,0035.</p><p>2) Range dans l’ordre croissant : 3,41 ; 8,12 ; 5,04 ; 8,7 ; 3,102 ; 14.</p>',
      c: '<p>1) a) 17,1 > 17,09 ; b) 9,101 > 9,0101 ; c) 12,78 < 12,8 ; d) 0,004 > 0,0035.</p><p>2) 3,102 < 3,41 < 5,04 < 8,12 < 8,7 < 14.</p>' },
    { t: 'Abscisses', bonus: true, e: '<p>Trace une demi-droite graduée de 2 à 5, en partageant chaque unité en 10. Place I(3,4), F(2,8), N(3,9) et D(4,3).</p>',
      c: '<svg class="axe" data-axe="2,5" data-points="8:F;14:I;19:N;23:D"></svg><p>F est sur la 8<sup>e</sup> graduation après 2, I sur la 4<sup>e</sup> après 3, N sur la 9<sup>e</sup> après 3, D sur la 3<sup>e</sup> après 4.</p>' },
  ],
  exercicesB: [
    { t: 'Programme de calcul', e: '<p>Programme : choisir un nombre, le multiplier par 5, ajouter 12 au résultat, soustraire 7 au résultat.</p><p>Qu’obtient-on en choisissant : a) 25 ? b) 31 ?</p>',
      c: '<p>a) 25 × 5 = 125 ; 125 + 12 = 137 ; 137 − 7 = <b>130</b>.</p><p>b) 31 × 5 = 155 ; 155 + 12 = 167 ; 167 − 7 = <b>160</b>.</p>' },
    { t: 'Encadrer et intercaler', e: '<p>1) Complète avec un nombre décimal : a) 0,17 < … < 0,18 ; b) 3,25 < … < 3,26.</p><p>2) Encadre 82,37 par deux entiers consécutifs.</p><p>3) Complète : 17,63 < …//1000 < 17,64.</p>',
      c: '<p>1) Par exemple a) 0,175 ; b) 3,254.</p><p>2) 82 < 82,37 < 83.</p><p>3) Par exemple 17635//1000 (= 17,635).</p>' },
    { t: 'Problème', e: '<p>M. Lafon commande une voiture à 18 900 €. Il ajoute une climatisation à 1 485 €, la peinture métallisée à 890 € et quatre jantes à 115 € la jante. Le vendeur lui accorde une remise de 1 500 €. Combien va-t-il payer ?</p>',
      c: '<p>Jantes : 4 × 115 = 460 €.</p><p>18 900 + 1 485 + 890 + 460 = 21 735 €.</p><p>21 735 − 1 500 = <b>20 235 €</b>. M. Lafon paiera 20 235 €.</p>' },
    { t: 'Opérations', e: '<p>1) Pose et calcule : a) 745 + 567 + 398 ; b) 25 568 − 19 891 ; c) 239 × 405.</p><p>2) Donne un ordre de grandeur de 187 × 18.</p>',
      c: '<p>1) a) 1 710 ; b) 5 677 ; c) 96 795.</p><p>2) 187 × 18 ≈ 200 × 20 = 4 000.</p>' },
    { t: 'Valeur approchée', bonus: true, e: '<p>Le convertisseur de Jules affiche 21,1266 € et 35,4926 €. Donne une valeur approchée au centime d’euro de chaque prix.</p>',
      c: '<p>21,1266 € ≈ <b>21,13 €</b> ; 35,4926 € ≈ <b>35,49 €</b>.</p>' },
  ],
};

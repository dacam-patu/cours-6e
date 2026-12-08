// 3e – Chapitre 2 : L'infiniment petit (d'après le diaporama, les activités documentaires et l'exercice du professeur)
window.LECONS = window.LECONS || { chapitres: {} };
(function () {
  const N = PC3.n;
  LECONS.chapitres.ch2 = {
    numero: 'Chapitre 2', titre: 'L’infiniment petit',
    cours: `
<h3>1. L’histoire de la représentation de l’atome</h3>
<div class="def"><p><b>Modèle :</b> représentation permettant de prévoir ou d’expliquer le fonctionnement d’un objet.</p>
<p><b>Insécable :</b> que l’on ne peut pas couper.</p></div>
<p>Le modèle de l’atome, proposé dès l’Antiquité, s’est progressivement complexifié. Touche chaque date pour voir le modèle du scientifique :</p>
${PC3.modeles()}
<div class="defile"><table><tr><th>Date</th><th>Scientifique</th><th>Son idée de l’atome</th></tr>
<tr><td>400 av. J.-C.</td><td>Démocrite et Leucippe</td><td>Petites particules indivisibles (« atomos » = insécable)</td></tr>
<tr><td>1810</td><td>Dalton</td><td>Sphère pleine, comme une boule de billard</td></tr>
<tr><td>1897</td><td>Thomson</td><td>Découvre l’électron : sphère positive truffée d’électrons négatifs (« plum pudding »)</td></tr>
<tr><td>1911 – 1913</td><td>Rutherford et Bohr</td><td>Atome essentiellement vide, noyau central positif, électrons autour (modèle planétaire)</td></tr>
<tr><td>1925</td><td>Schrödinger</td><td>Nuage électronique autour du noyau</td></tr>
<tr><td>1932</td><td>Chadwick</td><td>Découvre les neutrons dans le noyau</td></tr></table></div>
<div class="retenir"><p><b>Conclusion :</b> la représentation de l’atome a évolué <b>au fur et à mesure des découvertes</b>. D’une boule homogène, son modèle s’est complexifié depuis l’Antiquité. On sait depuis le début du XX<sup>e</sup> siècle qu’il est constitué d’un <b>noyau positif</b> et d’<b>électrons négatifs</b> en mouvement incessant autour du noyau.</p></div>

<h3>2. La structure de l’atome</h3>
<p><b>La découverte du noyau.</b> En 1911, Ernest Rutherford, Hans Geiger et Ernest Marsden bombardent une feuille d’or très fine avec des particules chargées positivement. La grande majorité des particules <b>traversent la feuille sans être déviées</b> ; d’autres sont déviées ou repoussées. Ils en déduisent que les atomes d’or sont <b>essentiellement composés de vide</b>, et qu’ils contiennent des grains de matière très petits chargés positivement : les <b>noyaux</b>.</p>
<p><b>Les particules de l’atome</b> (exemple de l’atome de carbone ${N(12, 6, 'C')}) :</p>
<div class="defile"><table><tr><th>Particule</th><th>Où ?</th><th>Charge électrique</th><th>Masse</th></tr>
<tr><td><span class="pastille proton"></span><b>Proton</b></td><td>dans le noyau</td><td>positive (+e)</td><td>1,7 × 10<sup>−27</sup> kg</td></tr>
<tr><td><span class="pastille neutron"></span><b>Neutron</b></td><td>dans le noyau</td><td>nulle (zéro charge)</td><td>1,7 × 10<sup>−27</sup> kg</td></tr>
<tr><td><span class="pastille electron"></span><b>Électron</b></td><td>autour du noyau</td><td>négative (−e)</td><td>9,1 × 10<sup>−31</sup> kg</td></tr></table></div>
<p>Les protons et les neutrons sont les <b>nucléons</b> (les particules du noyau).</p>
<div class="attention"><p><b>Les dimensions.</b> Rayon de l’atome : 10<sup>−10</sup> m. Rayon du noyau : 10<sup>−15</sup> m. Le noyau est donc <b>100 000 fois plus petit</b> que l’atome : l’atome est fait à 99,999999 % de <b>vide</b>.</p>
<p>Un électron est environ 2 000 fois plus léger qu’un nucléon : presque <b>toute la masse de l’atome est dans son noyau</b>.</p></div>
<p><b>La notation d’un atome.</b> Un élément chimique est caractérisé par son nombre de protons, ou <b>numéro atomique</b>, noté <b>Z</b>.</p>
<div class="def"><p class="grand-symbole">${N('A', 'Z', 'X')}</p>
<p><b>X</b> : symbole de l’élément.<br><b>Z</b> (en bas) : numéro atomique = nombre de <b>protons</b>.<br><b>A</b> (en haut) : nombre de masse = nombre de <b>nucléons</b> (protons + neutrons).</p>
<p>Nombre de neutrons = <b>A − Z</b>. Nombre d’électrons = nombre de protons = <b>Z</b> (l’atome est électriquement neutre).</p></div>
<p>Choisis un atome pour voir sa composition :</p>
${PC3.atome()}
<p><b>Exemples du cours.</b></p>
<ul><li>Atome de cuivre : son nombre de protons est égal à 29, donc l’atome de cuivre possède <b>29 électrons</b>.</li>
<li>L’atome d’oxygène 16 se note ${N(16, 8, 'O')}. Son nombre de protons est égal à 8, donc il possède également 8 électrons. Son nombre de nucléons est égal à 16, donc il possède 16 − 8 = <b>8 neutrons</b>.</li>
<li>L’atome d’oxygène 18 se note ${N(18, 8, 'O')} : 8 protons, 8 électrons et 18 − 8 = <b>10 neutrons</b>.</li></ul>
<p class="compteur">Un atome est souvent nommé selon son nombre de masse : carbone 12, oxygène 18, uranium 238…</p>
<div class="retenir"><p><b>Conclusion :</b></p>
<p>La matière est constituée d’atomes. Les atomes sont eux-mêmes formés d’un <b>noyau central</b> et d’<b>électrons</b> entre lesquels règne le <b>vide</b>. On dit que la matière a une <b>structure lacunaire</b>.</p>
<p>Le noyau atomique est constitué de <b>nucléons</b> : des <b>protons</b> chargés positivement et des <b>neutrons</b> électriquement neutres. Le <b>numéro atomique</b> noté <b>Z</b> est le nombre de protons contenus dans le noyau de l’atome.</p>
<p>Un électron porte une charge électrique <b>négative</b>, opposée à celle du proton. Un atome étant <b>électriquement neutre</b>, il contient <b>autant d’électrons que de protons</b>.</p></div>

<h3>3. Le tableau périodique des éléments</h3>
<div class="def"><p><b>Élément chimique :</b> ensemble des atomes et des ions (particules chargées) possédant le même numéro atomique Z.</p>
<p><b>Numéro atomique :</b> nombre de charges positives que possède l’élément, noté Z.</p></div>
<p>Touche une case du tableau :</p>
${PC3.tableau()}
<p><b>Réponses de l’activité.</b></p>
<ul><li>Symbole du sodium : <b>Na</b> ; symbole de l’argon : <b>Ar</b>.</li>
<li>Les charges positives sont situées au centre de l’atome, dans son <b>noyau</b>.</li>
<li>Symbole de l’atome de cuivre : <b>Cu</b> ; son numéro atomique : <b>29</b>. Il possède donc 29 charges positives et 29 électrons, soit 29 charges négatives, puisque l’atome possède autant de chaque type de charges.</li>
<li>L’élément dont le numéro atomique est égal à 11 est le <b>sodium</b>.</li>
<li>Les gaz nobles présents dans l’air sont tous dans la <b>colonne 18</b>.</li>
<li>Les métaux précieux les plus utilisés en bijouterie sont dans la <b>colonne 11</b>.</li></ul>
<p class="compteur">Le sodium est un métal mou et argenté, très bon conducteur électrique. L’argon est, après le diazote et le dioxygène, le 3<sup>e</sup> gaz le plus présent dans l’atmosphère : on l’utilise dans les ampoules à incandescence.</p>
<div class="retenir"><p><b>Conclusion :</b></p>
<p>Le tableau périodique classe les éléments chimiques par ordre de <b>numéro atomique croissant</b>.</p>
<p>Le numéro atomique Z indique le <b>nombre de protons</b> (charges positives) que possède le noyau d’un atome.</p>
<p>Les éléments d’une même <b>colonne</b> (appelée aussi <b>famille</b>) ont des <b>propriétés chimiques très semblables</b>.</p></div>

<h3>Activité documentaire n°4 — Les terres rares</h3>
<ul><li>Les terres rares regroupent <b>17 métaux</b> du tableau périodique (scandium, yttrium et les métaux de la ligne du lanthane). Elles proviennent de la <b>croûte terrestre</b>.</li>
<li>Elles sont environ <b>5 fois plus abondantes que le cuivre</b>.</li>
<li>Elles sont qualifiées de « rares » car leur <b>concentration dans les minerais est très faible</b> : leur séparation est difficile.</li>
<li>Elles sont devenues indispensables pour l’économie car elles sont utilisées dans les <b>nouvelles technologies</b> (éoliennes, voitures électriques, smartphones, ordinateurs, ampoules LED, écrans plats…).</li>
<li>Leur exploitation rejette des <b>produits toxiques</b> (métaux lourds, acides, éléments radioactifs) ; leur isolation et leur exportation génèrent énormément de <b>gaz à effet de serre</b> (GES).</li>
<li>Il faut chercher des <b>alternatives</b> : on produit de plus en plus d’objets à l’aide des terres rares, et la transition écologique ne pourra pas se faire tant que ce sera le cas.</li></ul>

<h3>4. Le courant électrique dans les métaux</h3>
<div class="def"><p>La plupart des électrons d’un atome de métal sont <b>liés au noyau</b>, mais certains électrons, appelés <b>électrons libres</b>, peuvent se déplacer avec facilité d’un atome à l’autre.</p></div>
<p>Ouvre puis ferme l’interrupteur et observe les électrons libres (en bleu) :</p>
${PC3.courant()}
<div class="retenir"><p><b>Conclusion :</b></p>
<p>Quand il n’y a <b>pas de courant</b>, les électrons libres se déplacent de façon <b>aléatoire</b> dans le métal.</p>
<p>Quand le <b>courant circule</b>, les électrons libres se déplacent <b>tous dans le même sens</b>, du <b>– vers le +</b>. Ils se déplacent donc en <b>sens inverse du sens conventionnel du courant</b> (qui va du + vers le –).</p></div>`,
    memo: [
      'Modèle : représentation permettant de prévoir ou d’expliquer le fonctionnement d’un objet. Le modèle de l’atome a évolué au fur et à mesure des découvertes.',
      'Démocrite (400 av. J.-C.) : particules insécables · Dalton (1810) : boule de billard · Thomson (1897) : découvre l’électron, « plum pudding » · Rutherford et Bohr (1911-1913) : noyau positif et vide, modèle planétaire · Schrödinger (1925) : nuage électronique · Chadwick (1932) : neutrons.',
      'Un atome = un noyau central + des électrons, avec du vide entre eux : la matière a une structure lacunaire.',
      'Noyau = nucléons : protons (charge positive) et neutrons (charge nulle). Électrons : charge négative, opposée à celle du proton.',
      'Un atome est électriquement neutre : il contient autant d’électrons que de protons.',
      'Rayon de l’atome : 10<sup>−10</sup> m ; rayon du noyau : 10<sup>−15</sup> m (100 000 fois plus petit). Presque toute la masse est dans le noyau.',
      'Notation ' + N('A', 'Z', 'X') + ' : Z = numéro atomique = nombre de protons ; A = nombre de nucléons ; nombre de neutrons = A − Z ; nombre d’électrons = Z.',
      'Exemple : ' + N(18, 8, 'O') + ' → 8 protons, 8 électrons, 18 − 8 = 10 neutrons.',
      'Le tableau périodique classe les éléments par numéro atomique Z croissant. Les éléments d’une même colonne (famille) ont des propriétés chimiques très semblables.',
      'Colonne 18 : gaz nobles. Colonne 11 : métaux précieux (cuivre, argent, or). Na = sodium (Z = 11), Ar = argon, Cu = cuivre (Z = 29).',
      'Terres rares : 17 métaux, peu concentrés dans les minerais, indispensables aux nouvelles technologies, mais leur exploitation pollue (produits toxiques, gaz à effet de serre).',
      'Dans un métal, des électrons libres peuvent se déplacer d’un atome à l’autre. Sans courant : mouvement aléatoire. Avec courant : tous dans le même sens, du – vers le +, en sens inverse du sens conventionnel du courant.',
    ],
    competences: ['Raconter l’évolution du modèle de l’atome et associer chaque scientifique à son modèle',
      'Décrire la constitution d’un atome (noyau, protons, neutrons, électrons) et les charges de chaque particule',
      'Expliquer pourquoi un atome est électriquement neutre',
      'Expliquer ce qu’est la structure lacunaire de la matière, avec les ordres de grandeur (10⁻¹⁰ m et 10⁻¹⁵ m)',
      'Donner la composition d’un atome à partir de sa notation (A, Z)',
      'Utiliser le tableau périodique : symbole, numéro atomique, colonne (famille)',
      'Retrouver un atome à partir de son nombre d’électrons',
      'Expliquer ce que sont les terres rares et les problèmes posés par leur exploitation',
      'Décrire le déplacement des électrons libres dans un métal, avec et sans courant'],
    questions: [
      // 1. Histoire du modèle de l'atome
      ['Que signifie le mot grec « atomos » ?', 'Insécable : que l’on ne peut pas couper', ['Invisible', 'Très petit', 'Vide'], ''],
      ['Qui sont les premiers à suggérer que la matière est faite de petites particules indivisibles ?', 'Démocrite et Leucippe', ['Dalton', 'Rutherford et Bohr', 'Thomson'], 'Vers 400 av. J.-C., en Grèce.'],
      ['À quelle époque Démocrite propose-t-il l’idée d’atome ?', 'Vers 400 av. J.-C.', ['En 1810', 'En 1897', 'En 1911'], ''],
      ['En 1810, comment John Dalton représente-t-il les atomes ?', 'Par des sphères pleines, semblables à des boules de billard', ['Par un nuage d’électrons', 'Par un noyau entouré d’électrons', 'Par une sphère truffée d’électrons'], ''],
      ['Quel scientifique découvre l’électron en 1897 ?', 'Joseph Thomson', ['James Chadwick', 'John Dalton', 'Erwin Schrödinger'], ''],
      ['Comment Thomson imagine-t-il l’atome ?', 'Une sphère positive et compacte, « truffée » d’électrons négatifs', ['Un noyau positif entouré de vide', 'Une boule pleine sans aucune charge', 'Un noyau fait de protons et de neutrons'], 'C’est le modèle du « plum pudding ».'],
      ['Qui constate en 1911 que l’atome est essentiellement vide, avec un noyau central positif ?', 'Ernest Rutherford', ['John Dalton', 'Démocrite', 'Joseph Thomson'], ''],
      ['Comment appelle-t-on le modèle de Rutherford, amélioré par Niels Bohr ?', 'Le modèle planétaire', ['Le modèle du plum pudding', 'Le modèle de la boule de billard', 'Le nuage électronique'], 'Les électrons tournent autour du noyau comme des planètes.'],
      ['Qu’apporte Schrödinger en 1925 ?', 'L’idée du nuage électronique autour du noyau', ['La découverte de l’électron', 'La découverte du neutron', 'L’idée que l’atome est une boule pleine'], 'Les électrons ont un mouvement désordonné, mais plus de chances d’être dans certaines zones.'],
      ['Que découvre James Chadwick en 1932 ?', 'Les neutrons, particules neutres du noyau', ['Les électrons', 'Les protons', 'Le vide dans l’atome'], ''],
      ['Qu’est-ce qu’un modèle en sciences ?', 'Une représentation permettant de prévoir ou d’expliquer le fonctionnement d’un objet', ['Une photographie exacte de l’objet', 'Une expérience réalisée au laboratoire', 'Un objet que l’on ne peut pas couper'], ''],
      ['Quel est le bon ordre chronologique ?', 'Démocrite, Dalton, Thomson, Rutherford, Schrödinger, Chadwick', ['Dalton, Démocrite, Thomson, Chadwick, Rutherford, Schrödinger', 'Démocrite, Thomson, Dalton, Rutherford, Chadwick, Schrödinger', 'Démocrite, Dalton, Rutherford, Thomson, Schrödinger, Chadwick'], '400 av. J.-C., 1810, 1897, 1911, 1925, 1932.'],
      ['Dans l’expérience de Rutherford, que bombarde-t-on avec des particules chargées positivement ?', 'Une feuille d’or très fine', ['Une plaque de cuivre épaisse', 'Un gaz noble', 'Une goutte d’eau'], ''],
      ['Dans l’expérience de Rutherford, la grande majorité des particules traversent la feuille sans être déviées. Qu’en déduit-on ?', 'Les atomes sont essentiellement composés de vide', ['Les atomes sont des boules pleines', 'Les atomes n’existent pas', 'Les atomes sont tous chargés négativement'], ''],
      ['Dans l’expérience de Rutherford, quelques particules positives sont déviées ou repoussées. Pourquoi ?', 'Elles rencontrent un grain de matière très petit chargé positivement : le noyau', ['Elles rencontrent un électron très lourd', 'Elles sont attirées par le vide', 'La feuille d’or est trop épaisse'], 'Deux charges positives se repoussent.'],
      ['Pourquoi le modèle de l’atome a-t-il changé au cours de l’histoire ?', 'Il a évolué au fur et à mesure des découvertes', ['Les atomes ont changé de forme', 'Les scientifiques n’étaient jamais d’accord par principe', 'Il est tiré au sort à chaque siècle'], ''],
      // 2. Structure de l'atome
      ['De quoi un atome est-il formé ?', 'D’un noyau central et d’électrons', ['Uniquement de protons', 'D’un noyau et de molécules', 'D’électrons et de vide seulement'], ''],
      ['De quoi le noyau d’un atome est-il constitué ?', 'De nucléons : des protons et des neutrons', ['D’électrons et de protons', 'D’électrons et de neutrons', 'Uniquement de neutrons'], ''],
      ['Quelle est la charge électrique d’un proton ?', 'Positive', ['Négative', 'Nulle', 'Tantôt positive, tantôt négative'], ''],
      ['Quelle est la charge électrique d’un neutron ?', 'Nulle : il est électriquement neutre', ['Positive', 'Négative', 'Opposée à celle de l’électron'], ''],
      ['Quelle est la charge électrique d’un électron ?', 'Négative', ['Positive', 'Nulle', 'Identique à celle du proton'], 'Elle est opposée à celle du proton.'],
      ['Quelles sont les particules chargées dans un atome ?', 'Les protons et les électrons', ['Les protons et les neutrons', 'Les neutrons et les électrons', 'Seulement les électrons'], 'Protons : charge positive. Électrons : charge négative. Les neutrons ne sont pas chargés.'],
      ['Pourquoi un atome est-il électriquement neutre ?', 'Il contient autant d’électrons que de protons', ['Il ne contient aucune particule chargée', 'Il contient autant de neutrons que de protons', 'Ses électrons sont neutres'], 'Les charges positives et négatives se compensent.'],
      ['Que représente le numéro atomique Z ?', 'Le nombre de protons du noyau', ['Le nombre de neutrons', 'Le nombre de nucléons', 'La masse de l’atome en kg'], ''],
      ['Que représente le nombre de masse A ?', 'Le nombre de nucléons (protons + neutrons)', ['Le nombre de protons', 'Le nombre d’électrons', 'Le nombre de neutrons'], ''],
      ['Comment calcule-t-on le nombre de neutrons d’un atome ?', 'A − Z', ['A + Z', 'Z − A', 'A × Z'], 'Nucléons moins protons.'],
      ['Que signifie « la matière a une structure lacunaire » ?', 'Elle est essentiellement constituée de vide', ['Elle est entièrement pleine', 'Elle est faite de liquide', 'Elle n’a pas de noyau'], 'Entre le noyau et les électrons règne le vide.'],
      ['Qu’y a-t-il entre le noyau et les électrons d’un atome ?', 'Du vide', ['De l’air', 'De l’eau', 'Des neutrons'], ''],
      ['Quel est l’ordre de grandeur du rayon d’un atome ?', '10<sup>−10</sup> m', ['10<sup>−15</sup> m', '10<sup>−3</sup> m', '10<sup>10</sup> m'], ''],
      ['Quel est l’ordre de grandeur du rayon d’un noyau ?', '10<sup>−15</sup> m', ['10<sup>−10</sup> m', '10<sup>−5</sup> m', '10<sup>−27</sup> m'], ''],
      ['Combien de fois le noyau est-il plus petit que l’atome ?', 'Environ 100 000 fois', ['Environ 10 fois', 'Environ 1 000 fois', 'Environ 2 fois'], '10<sup>−10</sup> ÷ 10<sup>−15</sup> = 10<sup>5</sup> = 100 000.'],
      ['Où est concentrée presque toute la masse d’un atome ?', 'Dans son noyau', ['Dans ses électrons', 'Dans le vide', 'Elle est répartie partout de la même façon'], 'Un électron est environ 2 000 fois plus léger qu’un nucléon.'],
      ['Quelle est la particule la plus légère ?', 'L’électron', ['Le proton', 'Le neutron', 'Le nucléon'], '9,1 × 10<sup>−31</sup> kg contre 1,7 × 10<sup>−27</sup> kg.'],
      ['Combien de protons possède l’atome de carbone ' + N(12, 6, 'C') + ' ?', '6', ['12', '18', '3'], 'Z = 6, le nombre du bas.'],
      ['Combien de neutrons possède l’atome de carbone ' + N(12, 6, 'C') + ' ?', '6', ['12', '18', '0'], '12 − 6 = 6.'],
      ['L’atome de cuivre a pour numéro atomique Z = 29. Combien d’électrons possède-t-il ?', '29', ['58', '0', 'On ne peut pas savoir'], 'Autant d’électrons que de protons.'],
      ['Combien de neutrons possède l’atome d’oxygène ' + N(16, 8, 'O') + ' ?', '8', ['16', '24', '10'], '16 − 8 = 8.'],
      ['Combien de neutrons possède l’atome d’oxygène ' + N(18, 8, 'O') + ' ?', '10', ['8', '18', '26'], '18 − 8 = 10.'],
      ['Qu’est-ce qui différencie l’oxygène 16 de l’oxygène 18 ?', 'Le nombre de neutrons', ['Le nombre de protons', 'Le nombre d’électrons', 'Le symbole'], 'Tous deux ont 8 protons et 8 électrons, mais 8 ou 10 neutrons.'],
      ['Quelle est la composition de l’atome de sodium ' + N(23, 11, 'Na') + ' ?', '11 protons, 12 neutrons, 11 électrons', ['23 protons, 11 neutrons, 23 électrons', '11 protons, 23 neutrons, 11 électrons', '12 protons, 11 neutrons, 12 électrons'], ''],
      ['Sur un schéma, on compte 7 électrons autour du noyau d’un atome. De quel atome s’agit-il ?', 'L’azote N (Z = 7)', ['Le lithium Li', 'Le carbone C', 'L’oxygène O'], '7 électrons donc 7 protons : Z = 7, c’est l’azote.'],
      ['Combien de nucléons possède l’atome d’aluminium ' + N(27, 13, 'Al') + ' ?', '27', ['13', '14', '40'], 'A = 27, le nombre du haut.'],
      ['Un atome possède 17 protons et 18 neutrons. Quel est son nombre de masse A ?', '35', ['17', '18', '1'], 'A = 17 + 18 = 35 (c’est le chlore 35).'],
      ['Dans la notation ' + N('A', 'Z', 'X') + ', que représente le nombre écrit en bas ?', 'Le numéro atomique Z (nombre de protons)', ['Le nombre de neutrons', 'Le nombre de nucléons', 'La colonne du tableau périodique'], ''],
      ['Combien de neutrons possède l’atome de fer ' + N(56, 26, 'Fe') + ' ?', '30', ['26', '56', '82'], '56 − 26 = 30.'],
      ['Un atome possède 13 protons. Combien a-t-il d’électrons ?', '13', ['26', '14', '0'], ''],
      ['Dans « uranium 238 », que représente le nombre 238 ?', 'Le nombre de nucléons (nombre de masse)', ['Le nombre de protons', 'Le nombre d’électrons', 'Le numéro de la colonne'], 'Un atome est souvent nommé selon son nombre de masse.'],
      ['Quelle est la charge du noyau d’un atome ?', 'Positive', ['Négative', 'Nulle', 'Cela dépend de l’atome'], 'Il contient des protons (positifs) et des neutrons (neutres).'],
      ['Quelle est la composition de l’atome de chlore ' + N(35, 17, 'Cl') + ' ?', '17 protons, 18 neutrons, 17 électrons', ['35 protons, 17 neutrons, 35 électrons', '17 protons, 35 neutrons, 17 électrons', '18 protons, 17 neutrons, 18 électrons'], ''],
      // 3. Tableau périodique
      ['Dans quel ordre le tableau périodique classe-t-il les éléments chimiques ?', 'Par numéro atomique croissant', ['Par ordre alphabétique', 'Par date de découverte', 'Par couleur'], ''],
      ['Que peut-on dire des éléments d’une même colonne du tableau périodique ?', 'Ils ont des propriétés chimiques très semblables', ['Ils ont le même numéro atomique', 'Ils ont le même symbole', 'Ils ont le même nombre de protons'], ''],
      ['Quel autre nom donne-t-on à une colonne du tableau périodique ?', 'Une famille', ['Une période', 'Un modèle', 'Un noyau'], 'Les lignes, elles, s’appellent des périodes.'],
      ['Quel est le symbole chimique du sodium ?', 'Na', ['So', 'S', 'Sd'], ''],
      ['Quel est le symbole chimique de l’argon ?', 'Ar', ['Ag', 'A', 'An'], 'Ag est le symbole de l’argent.'],
      ['Quel est l’élément dont le numéro atomique est égal à 11 ?', 'Le sodium', ['Le carbone', 'L’argon', 'Le cuivre'], ''],
      ['Quel est le numéro atomique du cuivre Cu ?', '29', ['11', '18', '63'], ''],
      ['Dans quelle colonne du tableau périodique se trouvent les gaz nobles ?', 'La colonne 18', ['La colonne 1', 'La colonne 11', 'La colonne 8'], 'Hélium, néon, argon, krypton, xénon…'],
      ['Dans quelle colonne se trouvent les métaux précieux les plus utilisés en bijouterie ?', 'La colonne 11', ['La colonne 18', 'La colonne 1', 'La colonne 2'], 'Cuivre, argent, or.'],
      ['Qu’est-ce qu’un élément chimique ?', 'L’ensemble des atomes et des ions possédant le même numéro atomique Z', ['L’ensemble des atomes ayant le même nombre de neutrons', 'Un mélange de plusieurs atomes différents', 'Une colonne du tableau périodique'], ''],
      ['Quel est le symbole chimique de l’azote ?', 'N', ['Az', 'A', 'Na'], ''],
      ['Où se trouvent les charges positives dans un atome ?', 'Au centre de l’atome, dans son noyau', ['Autour du noyau', 'Dans les électrons', 'Partout dans le vide'], ''],
      ['Combien de colonnes le tableau périodique comporte-t-il ?', '18', ['5', '8', '10'], ''],
      ['Quel gaz noble est le 3<sup>e</sup> gaz le plus présent dans l’atmosphère terrestre ?', 'L’argon', ['L’hélium', 'Le néon', 'Le dioxygène'], 'Après le diazote et le dioxygène.'],
      // Terres rares
      ['Combien de métaux les terres rares regroupent-elles ?', '17', ['5', '54', '118'], 'Le scandium, l’yttrium et les métaux de la ligne du lanthane.'],
      ['Pourquoi les terres rares sont-elles qualifiées de « rares » ?', 'Leur concentration dans les minerais est très faible', ['Il n’y en a presque pas dans la croûte terrestre', 'Elles n’existent que dans un seul pays', 'Elles sont invisibles'], 'Elles sont pourtant plus abondantes que le cuivre.'],
      ['Comment est l’abondance des terres rares par rapport à celle du cuivre ?', 'Environ 5 fois plus grande', ['Environ 5 fois plus petite', 'Exactement la même', 'Environ 1 000 fois plus petite'], ''],
      ['Pourquoi les terres rares sont-elles devenues indispensables pour l’économie ?', 'Elles sont utilisées dans les nouvelles technologies (éoliennes, smartphones…)', ['Elles servent à fabriquer le papier', 'Elles remplacent l’eau potable', 'Elles servent de nourriture'], ''],
      ['Quel est l’impact de l’exploitation des terres rares sur l’environnement ?', 'Rejet de produits toxiques et beaucoup de gaz à effet de serre', ['Aucun impact', 'Elle nettoie les fleuves', 'Elle refroidit la planète'], ''],
      // 4. Courant électrique dans les métaux
      ['Qu’appelle-t-on « électrons libres » dans un métal ?', 'Des électrons qui peuvent se déplacer avec facilité d’un atome à l’autre', ['Des électrons qui sont dans le noyau', 'Des électrons sans charge électrique', 'Des électrons qui sortent du métal'], ''],
      ['L’interrupteur est ouvert. Comment se déplacent les électrons libres dans le métal ?', 'De façon aléatoire', ['Tous du – vers le +', 'Tous du + vers le –', 'Ils sont parfaitement immobiles'], 'Le courant ne circule pas.'],
      ['L’interrupteur est fermé. Comment se déplacent les électrons libres ?', 'Tous dans le même sens, du – vers le +', ['Tous dans le même sens, du + vers le –', 'De façon aléatoire', 'Ils restent liés au noyau'], ''],
      ['Quel est le sens conventionnel du courant électrique ?', 'Du + vers le –', ['Du – vers le +', 'Il n’a pas de sens', 'Dans les deux sens à la fois'], ''],
      ['Par rapport au sens conventionnel du courant, les électrons libres se déplacent…', 'en sens inverse', ['dans le même sens', 'perpendiculairement', 'sans aucun lien'], 'Électrons : du – vers le +. Courant : du + vers le –.'],
      ['Dans un fil de cuivre parcouru par un courant, quelles particules se déplacent d’un atome à l’autre ?', 'Les électrons libres', ['Les protons', 'Les neutrons', 'Les noyaux'], ''],
      ['Dans un atome de métal, la plupart des électrons sont…', 'liés au noyau', ['libres', 'dans le noyau', 'chargés positivement'], 'Seuls certains électrons, les électrons libres, peuvent passer d’un atome à l’autre.'],
      ['Pourquoi les métaux conduisent-ils le courant électrique ?', 'Ils possèdent des électrons libres', ['Ils n’ont pas de noyau', 'Leurs protons se déplacent', 'Ils sont faits de vide'], ''],
    ],
    exercices: [
      { t: 'Composition d’un atome (entraînement sans fin)',
        e: '<p>Ici tu peux répondre directement à l’écran. Un atome est tiré au hasard : donne son nombre de protons, de neutrons et d’électrons. Fais-en au moins dix !</p>' + PC3.entrainement(),
        c: '<p><b>Méthode :</b> dans ' + N('A', 'Z', 'X') + ', le nombre du bas Z est le nombre de <b>protons</b>. L’atome est neutre : il a autant d’<b>électrons</b> (Z). Le nombre du haut A est le nombre de nucléons : nombre de <b>neutrons</b> = A − Z.</p>' },
      { t: 'Retrouver un atome (exercice 1 du professeur)',
        e: PC3.mystere(7) + '<p>1. Quel est le nom de l’atome ci-dessus ? (Aide-toi du tableau périodique des éléments.)</p><p><b>Accompagnement :</b><br>a. L’atome est-il neutre ? Quel est le lien entre le nombre de protons et d’électrons ?<br>b. Quel est le nombre d’électrons ? Déduis-en le nombre de protons.<br>c. Quel est le numéro atomique ? À quel élément correspond-il ?</p>',
        c: '<p>On observe <b>7 électrons</b>. Or l’atome étant électriquement neutre, il possède autant de protons que d’électrons. On en déduit que cet atome possède <b>7 protons</b> : il a donc pour numéro atomique <b>7</b>. D’après le tableau de classification périodique des éléments, on peut donc conclure qu’il s’agit de l’atome d’<b>azote N</b>.</p>' },
      { t: 'Compléter un tableau',
        e: '<p>Recopie et complète le tableau.</p><div class="defile"><table><tr><th>Atome</th><th>Notation</th><th>Protons</th><th>Neutrons</th><th>Électrons</th><th>Nucléons</th></tr>' +
          '<tr><td>Lithium</td><td>' + N(7, 3, 'Li') + '</td><td class="blanc">…</td><td class="blanc">…</td><td class="blanc">…</td><td class="blanc">…</td></tr>' +
          '<tr><td>Fluor</td><td>' + N(19, 9, 'F') + '</td><td class="blanc">…</td><td class="blanc">…</td><td class="blanc">…</td><td class="blanc">…</td></tr>' +
          '<tr><td>Magnésium</td><td>' + N('…', '…', 'Mg') + '</td><td>12</td><td>12</td><td class="blanc">…</td><td class="blanc">…</td></tr>' +
          '<tr><td>Phosphore</td><td>' + N('…', '…', 'P') + '</td><td class="blanc">…</td><td>16</td><td>15</td><td class="blanc">…</td></tr>' +
          '<tr><td>Potassium</td><td>' + N('…', '…', 'K') + '</td><td>19</td><td class="blanc">…</td><td class="blanc">…</td><td>39</td></tr>' +
          '<tr><td>Fer</td><td>' + N(56, '…', 'Fe') + '</td><td class="blanc">…</td><td>30</td><td class="blanc">…</td><td class="blanc">…</td></tr></table></div>',
        c: '<div class="defile"><table><tr><th>Atome</th><th>Notation</th><th>Protons</th><th>Neutrons</th><th>Électrons</th><th>Nucléons</th></tr>' +
          '<tr><td>Lithium</td><td>' + N(7, 3, 'Li') + '</td><td>3</td><td>7 − 3 = 4</td><td>3</td><td>7</td></tr>' +
          '<tr><td>Fluor</td><td>' + N(19, 9, 'F') + '</td><td>9</td><td>19 − 9 = 10</td><td>9</td><td>19</td></tr>' +
          '<tr><td>Magnésium</td><td>' + N(24, 12, 'Mg') + '</td><td>12</td><td>12</td><td>12</td><td>12 + 12 = 24</td></tr>' +
          '<tr><td>Phosphore</td><td>' + N(31, 15, 'P') + '</td><td>15</td><td>16</td><td>15</td><td>15 + 16 = 31</td></tr>' +
          '<tr><td>Potassium</td><td>' + N(39, 19, 'K') + '</td><td>19</td><td>39 − 19 = 20</td><td>19</td><td>39</td></tr>' +
          '<tr><td>Fer</td><td>' + N(56, 26, 'Fe') + '</td><td>56 − 30 = 26</td><td>30</td><td>26</td><td>56</td></tr></table></div>' +
          '<p>À chaque fois : électrons = protons = Z (atome neutre) et nucléons = protons + neutrons = A.</p>' },
      { t: 'La structure de l’atome (activité documentaire n°2)',
        e: '<p>1. Quelles sont les particules chargées dans un atome ?<br>2. Compare le nombre de protons et d’électrons dans un atome. Justifie.<br>3. Recherche le nombre de protons, et donc d’électrons, d’un atome de cuivre à l’aide de la classification périodique.<br>4. Donne la composition de l’atome d’oxygène 16 et de l’atome d’oxygène 18 (pour l’oxygène, Z = 8).</p>',
        c: '<p>1. Les particules chargées dans un atome sont les <b>protons</b>, chargés positivement, et les <b>électrons</b>, chargés négativement.</p><p>2. Le nombre de protons est <b>égal</b> au nombre d’électrons dans un atome, donc un atome est électriquement neutre.</p><p>3. Dans l’atome de cuivre, le nombre de protons est égal à 29, donc l’atome de cuivre possède <b>29 électrons</b>.</p><p>4. L’atome d’oxygène 16 se note ' + N(16, 8, 'O') + '. Son nombre de protons est égal à 8, donc il possède également 8 électrons. Son nombre de nucléons est égal à 16, donc il possède (16 − 8) soit <b>8 neutrons</b>.<br>L’atome d’oxygène 18 se note ' + N(18, 8, 'O') + '. Nombre de protons et d’électrons = 8. Nombre de neutrons = 18 − 8 = <b>10</b>.</p>' },
      { t: 'Utiliser le tableau périodique (activité documentaire n°3)',
        e: PC3.tableau() + '<p>1. Indique le symbole chimique du sodium et celui de l’argon.<br>2. Où se trouvent les charges positives dans un atome ?<br>3. a) Relève le symbole de l’atome de cuivre et donne la valeur de son numéro atomique.<br>b) Déduis-en le nombre de charges positives du noyau de l’atome de cuivre et le nombre d’électrons que possède cet atome.<br>4. a) Identifie l’élément dont le numéro atomique est égal à 11.<br>b) Recherche quelle colonne ne contient que des gaz présents dans l’air, appelés gaz nobles.<br>c) Recherche la colonne qui correspond aux métaux précieux les plus utilisés en bijouterie.<br>5. Liste les informations proposées par le tableau périodique des éléments. Illustre cette liste à l’aide d’un exemple.</p>',
        c: '<p>1. Symbole du sodium : <b>Na</b> ; symbole de l’argon : <b>Ar</b>.</p><p>2. Les charges positives sont situées au centre de l’atome, dans son <b>noyau</b>.</p><p>3. a) Symbole de l’atome de cuivre : <b>Cu</b> ; son numéro atomique : <b>29</b>.<br>b) L’atome de cuivre possède donc 29 charges positives et 29 électrons, soit 29 charges négatives, puisque l’atome possède autant de chaque type de charges.</p><p>4. a) L’élément dont le numéro atomique est égal à 11 est le <b>sodium</b>.<br>b) Les gaz nobles présents dans l’air sont tous dans la <b>colonne n° 18</b>.<br>c) Les métaux précieux les plus utilisés en bijouterie sont dans la <b>colonne n° 11</b>.</p><p>5. Le tableau donne, pour chaque élément : son <b>nom</b>, son <b>symbole</b>, son <b>numéro atomique Z</b> (nombre de protons), sa <b>colonne</b> (famille) et sa <b>période</b> (ligne). Exemple : le carbone, symbole C, Z = 6, colonne 14, période 2. Les éléments sont classés par numéro atomique croissant, et ceux d’une même colonne ont des propriétés chimiques très semblables.</p>' },
      { t: 'L’histoire du modèle de l’atome (activité documentaire n°1)',
        e: '<p>1. Associe chaque scientifique à son modèle :<br><b>Scientifiques :</b> Démocrite · Dalton · Thomson · Rutherford et Bohr · Schrödinger · Chadwick<br><b>Modèles :</b> a) sphère positive truffée d’électrons · b) nuage électronique · c) petites particules insécables · d) noyau fait de protons et de neutrons · e) sphère pleine (boule de billard) · f) noyau central positif, électrons en orbite, beaucoup de vide</p><p>2. Rédige quelques lignes pour expliquer en quoi le modèle de l’atome s’est progressivement enrichi.</p>',
        c: '<p>1. Démocrite : <b>c</b> · Dalton : <b>e</b> · Thomson : <b>a</b> · Rutherford et Bohr : <b>f</b> · Schrödinger : <b>b</b> · Chadwick : <b>d</b>.</p><p>2. Dans l’Antiquité, Démocrite imagine des particules insécables. En 1810, Dalton les représente par des sphères pleines. En 1897, Thomson découvre l’électron : l’atome contient donc des charges négatives dans une sphère positive. En 1911, Rutherford montre que l’atome est surtout fait de vide, avec un noyau central positif autour duquel se déplacent les électrons. En 1925, Schrödinger remplace les orbites par un nuage électronique. En 1932, Chadwick découvre que le noyau contient aussi des neutrons.<br><b>La représentation de l’atome a évolué au fur et à mesure des découvertes.</b></p>' },
      { t: 'Du vide, encore du vide',
        e: '<p>Le rayon d’un atome est d’environ 10<sup>−10</sup> m et celui de son noyau d’environ 10<sup>−15</sup> m.</p><p>1. Combien de fois le noyau est-il plus petit que l’atome ?<br>2. On représente le noyau par une bille de 1 cm de rayon. Quel serait, à la même échelle, le rayon de l’atome ? Donne le résultat en kilomètres.<br>3. Quel mot utilise-t-on pour décrire cette structure de la matière ?</p>',
        c: '<p>1. 10<sup>−10</sup> ÷ 10<sup>−15</sup> = 10<sup>−10 − (−15)</sup> = 10<sup>5</sup> : le noyau est <b>100 000 fois plus petit</b> que l’atome.</p><p>2. Rayon de l’atome à cette échelle : 1 cm × 100 000 = 100 000 cm = 1 000 m = <b>1 km</b>. Les électrons seraient à un kilomètre de la bille !</p><p>3. Entre le noyau et les électrons règne le vide : la matière a une <b>structure lacunaire</b>.</p>' },
      { t: 'Où est la masse de l’atome ?',
        e: '<p>On étudie l’atome de carbone ' + N(12, 6, 'C') + '. Données : masse d’un nucléon (proton ou neutron) : 1,7 × 10<sup>−27</sup> kg ; masse d’un électron : 9,1 × 10<sup>−31</sup> kg.</p><p>1. Donne la composition de cet atome.<br>2. Calcule la masse de son noyau.<br>3. Calcule la masse de l’ensemble de ses électrons.<br>4. Compare ces deux masses et conclus.</p>',
        c: '<p>1. Z = 6 : <b>6 protons</b> et <b>6 électrons</b>. A = 12 : 12 − 6 = <b>6 neutrons</b>.</p><p>2. Le noyau contient 12 nucléons : 12 × 1,7 × 10<sup>−27</sup> = 20,4 × 10<sup>−27</sup> = <b>2,04 × 10<sup>−26</sup> kg</b>.</p><p>3. 6 × 9,1 × 10<sup>−31</sup> = 54,6 × 10<sup>−31</sup> = <b>5,46 × 10<sup>−30</sup> kg</b>.</p><p>4. (2,04 × 10<sup>−26</sup>) ÷ (5,46 × 10<sup>−30</sup>) ≈ 3 700. Le noyau est environ 3 700 fois plus lourd que tous les électrons réunis : <b>presque toute la masse de l’atome est concentrée dans son noyau</b>.</p>' },
      { t: 'Le courant dans un fil de cuivre',
        e: '<p>Un circuit est formé d’une pile, d’un interrupteur, d’une lampe et de fils de cuivre.</p><p>1. Comment appelle-t-on les électrons qui peuvent passer d’un atome de cuivre à l’autre ?<br>2. L’interrupteur est ouvert. Décris le mouvement de ces électrons.<br>3. L’interrupteur est fermé. Décris le mouvement de ces électrons.<br>4. Quel est le sens conventionnel du courant ? Compare-le au sens de déplacement des électrons.<br>5. Les noyaux des atomes de cuivre se déplacent-ils dans le fil ?</p>',
        c: '<p>1. Ce sont les <b>électrons libres</b>.</p><p>2. Interrupteur ouvert : le courant ne circule pas. Les électrons libres se déplacent de façon <b>aléatoire</b> dans le métal.</p><p>3. Interrupteur fermé : le courant circule. Les électrons libres se déplacent <b>tous dans le même sens, du – vers le +</b>.</p><p>4. Le sens conventionnel du courant va <b>du + vers le –</b> (à l’extérieur de la pile). Les électrons libres se déplacent donc en <b>sens inverse</b> du sens conventionnel du courant.</p><p>5. Non : les noyaux restent à leur place, et la plupart des électrons restent liés à leur noyau. Seuls les électrons libres se déplacent.</p>' },
      { t: 'Les terres rares (activité documentaire n°4)',
        e: '<p><b>Doc. 1 — Origine et abondance.</b> Les terres rares ont été découvertes à la fin du XVIII<sup>e</sup> siècle dans des minerais. Elles regroupent dix-sept métaux du tableau périodique (scandium, yttrium et métaux de la ligne du lanthane). Elles sont plus abondantes que certains métaux couramment utilisés et assez répandues dans la croûte terrestre. Elles sont cependant qualifiées de « rares », car plusieurs d’entre elles coexistent dans les minerais et en faibles concentrations. Cela rend leur séparation difficile et les quantités extraites sont limitées.</p>' +
          '<div class="defile"><table><tr><th>Élément</th><td>Terres rares</td><td>C</td><td>Ni</td><td>Cr</td><td>Zn</td><td>Cu</td><td>Co</td></tr><tr><th>Abondance dans la croûte terrestre (parties par million, environ)</th><td>350</td><td>250</td><td>105</td><td>105</td><td>90</td><td>70</td><td>30</td></tr></table></div>' +
          '<p><b>Doc. 2 — Mines de terres rares et pollutions.</b> Les terres rares ont des propriétés magnétiques, optiques, etc. très recherchées dans l’industrie des nouvelles technologies (éoliennes, voitures électriques, smartphones, ordinateurs, ampoules LED, écrans plats, etc.). Leur exploitation est donc en pleine expansion dans le monde. Aujourd’hui, la plupart des gisements exploitables se trouvent dans des pays aux normes environnementales peu exigeantes et leur exploitation rejette des produits toxiques (métaux lourds, acides, éléments radioactifs, etc.). Par exemple, à Baotou (Chine), des effluents nocifs forment un lac artificiel de 10 km² qui déborde régulièrement dans le fleuve Jaune. Cette industrie génère également une quantité considérable de gaz à effet de serre pour isoler et exporter les terres rares.</p>' +
          '<p>1. Qu’appelle-t-on les terres rares ? D’où proviennent-elles ?<br>2. Compare l’abondance des terres rares avec celle du cuivre.<br>3. Explique l’origine du qualificatif « rares ».<br>4. Pourquoi les terres rares sont-elles devenues indispensables pour l’économie ? Quel est le risque ?<br>5. Quels sont les impacts environnementaux de l’exploitation des terres rares ?<br>6. Pourquoi s’avère-t-il indispensable de chercher des alternatives aux terres rares pour l’industrie des nouvelles technologies ?</p>',
        c: '<p>1. Les terres rares regroupent <b>17 métaux</b> du tableau périodique (scandium, yttrium et métaux de la ligne des lanthanides). Elles proviennent de la <b>croûte terrestre</b>.</p><p>2. 350 ÷ 70 = 5 : les terres rares sont environ <b>5 fois plus abondantes</b> que le cuivre.</p><p>3. Elles sont qualifiées de « rares » car leur <b>concentration dans les minerais est très faible</b>.</p><p>4. Elles sont devenues indispensables pour l’économie car elles sont utilisées dans les <b>nouvelles technologies</b> (éoliennes, smartphones, etc.).</p><p>5. Leur exploitation rejette des <b>produits toxiques</b>, et leur isolation et exportation génèrent énormément de <b>GES</b> (gaz à effet de serre).</p><p>6. Il faut chercher des alternatives car on produit de plus en plus d’objets à l’aide des terres rares, et la transition écologique ne pourra pas se faire tant que ce sera le cas.</p>' },
      { t: 'Comme au DST : l’atome mystère',
        e: '<p>Le noyau d’un atome porte <b>13 charges positives</b>. Il contient en tout <b>27 nucléons</b>.</p><p>1. Quel est le numéro atomique Z de cet atome ? Justifie.<br>2. Combien d’électrons possède-t-il ? Justifie.<br>3. Combien de neutrons contient son noyau ?<br>4. À l’aide du tableau périodique du cours, donne le nom et le symbole de cet élément, puis écris la notation de l’atome.<br>5. Cet élément est un métal. Explique pourquoi un fil de ce métal conduit le courant électrique.<br>6. Un autre atome possède 79 électrons et 118 neutrons. Donne son numéro atomique et son nombre de nucléons.</p>',
        c: '<p>1. Les charges positives du noyau sont les protons : il y a 13 protons, donc <b>Z = 13</b>.</p><p>2. Un atome est électriquement neutre : il contient autant d’électrons que de protons, soit <b>13 électrons</b>.</p><p>3. Nombre de neutrons = A − Z = 27 − 13 = <b>14 neutrons</b>.</p><p>4. L’élément de numéro atomique 13 est l’<b>aluminium</b>, de symbole <b>Al</b>. L’atome se note ' + N(27, 13, 'Al') + '.</p><p>5. Dans un métal, certains électrons, appelés <b>électrons libres</b>, peuvent se déplacer facilement d’un atome à l’autre. Quand le circuit est fermé, ils se déplacent tous dans le même sens, du – vers le + : le courant circule.</p><p>6. 79 électrons donc 79 protons : <b>Z = 79</b> (c’est l’or). Nombre de nucléons : A = 79 + 118 = <b>197</b>.</p>' },
    ],
  };
})();

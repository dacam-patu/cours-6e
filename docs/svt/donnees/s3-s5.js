// Un panorama du monde vivant : I apparition de la vie, II fossiles et histoire de la vie, III notion d'espèce
LECONS.chapitres.s3 = {
  numero: 'Panorama du monde vivant · I', titre: 'L’apparition de la vie sur Terre',
  cours: `
<h3>1. La Terre dans le système solaire</h3>
${SV.photo('systeme-solaire', 'Le Soleil et les 8 planètes : Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune')}
<div class="def"><p>Le <b>Soleil</b> est l’astre lumineux (une étoile). Huit planètes tournent autour de lui.</p>
<p>Les 4 plus proches du Soleil : <b>Mercure, Vénus, la Terre, Mars</b>. Ce sont les planètes <b>rocheuses</b>, solides, ou <b>telluriques</b>.</p>
<p>Les 4 plus éloignées : <b>Jupiter, Saturne, Uranus, Neptune</b>. Ce sont les planètes <b>gazeuses</b>.</p></div>
${SV.systemeSolaire()}
<p class="compteur">Animation : les tailles et les distances ne sont pas respectées.</p>

<h3>2. Distance au Soleil et température</h3>
${SV.photo('doc1-temperature', 'Doc 1 : température de surface théorique des planètes selon leur distance au Soleil')}
<div class="retenir"><p><b>Plus la planète est proche du Soleil, plus la température de surface est élevée.</b></p></div>
<p>D’après le graphique, la température de surface <b>théorique</b> de la Terre est de <b>− 20 °C</b>.</p>

<h3>3. Pourquoi y a-t-il de l’eau liquide sur Terre ?</h3>
${SV.photo('doc2-mars-terre', 'Doc 2 : comparaison de Mars et de la Terre')}
<p>Il est bizarre que la température théorique sur Terre soit de − 20 °C et que sa température réelle soit de <b>+ 15 °C</b> : il y a 35 °C d’écart.</p>
<div class="def"><p>Cela s’explique par la présence d’une <b>atmosphère épaisse</b> autour de la Terre, qui lui permet de se réchauffer : c’est l’<b>effet de serre</b>.</p>
<p>Grâce à cette température moyenne de 15 °C, l’eau peut être à l’<b>état liquide</b> sur Terre, contrairement à la planète Mars.</p></div>
${SV.effetSerre()}
<div class="defile"><table><tr><th></th><th>Terre</th><th>Mars</th></tr>
<tr><th>Température moyenne de surface</th><td>+ 15 °C</td><td>− 65 °C</td></tr>
<tr><th>Atmosphère</th><td>épaisse</td><td>très mince</td></tr>
<tr><th>Eau liquide</th><td>en abondance</td><td>traces infimes</td></tr></table></div>
<div class="retenir"><p>Sans atmosphère épaisse, il ne peut pas y avoir d’eau liquide sur une planète. C’est grâce à la composition de l’atmosphère terrestre que la température moyenne à la surface de la Terre est supérieure à 0 °C.</p></div>

<h3>4. La formation des océans et l’apparition de la vie</h3>
${SV.photo('doc3-vapeur', 'Doc 3 : pourcentage de vapeur d’eau dans l’atmosphère au cours du temps')}
<p>La Terre s’est formée il y a environ <b>4,6 milliards d’années</b>. La température de surface était alors d’environ <b>2 000 °C</b>.</p>
<ul><li>Il y a 4,3 milliards d’années, le pourcentage de vapeur d’eau dans l’atmosphère était de <b>25 %</b>.</li>
<li>Entre 4,3 et 4 milliards d’années, ce pourcentage a <b>beaucoup baissé</b>.</li>
<li>Quand la Terre s’est refroidie, l’eau est passée de l’<b>état gazeux</b> à l’<b>état liquide</b>. Il a donc plu pendant des millions d’années et <b>les océans se sont remplis</b>.</li>
<li>La vie est apparue <b>dans les océans</b>, sous forme de <b>bactéries</b>, environ un milliard d’années après la formation de la Terre : il a fallu attendre que les océans apparaissent pour que la vie s’y développe.</li></ul>
${SV.oceans()}
${SV.frise()}
<div class="astuce"><p><b>Travail maison évalué :</b> une bande dessinée sur une feuille A4 qui présente comment la Terre s’est formée et comment la vie est apparue (d’abord dans les océans, puis sur la terre ferme). Pas de hors-sujet : il ne s’agit pas de raconter toute l’histoire de la vie. Barème sur 20 : organisation des cases et qualité des textes (5), créativité et soin (5), respect des informations scientifiques (5), respect de la consigne (5).</p></div>`,
  memo: [
    'Le Soleil est l’astre lumineux. Planètes rocheuses (telluriques) : Mercure, Vénus, Terre, Mars. Planètes gazeuses : Jupiter, Saturne, Uranus, Neptune.',
    'Plus la planète est proche du Soleil, plus la température de surface est élevée.',
    'Température théorique de la Terre : − 20 °C. Température réelle : + 15 °C, grâce à l’atmosphère épaisse (effet de serre).',
    'Grâce à ses 15 °C, la Terre a de l’eau liquide en abondance. Mars : − 65 °C, atmosphère très mince, traces infimes d’eau liquide.',
    'Sans atmosphère épaisse, pas d’eau liquide sur une planète.',
    'La Terre s’est formée il y a 4,6 milliards d’années ; sa surface était à environ 2 000 °C.',
    'En refroidissant, la vapeur d’eau est devenue liquide : il a plu pendant des millions d’années et les océans se sont formés.',
    'La vie est apparue dans les océans sous forme de bactéries, il y a environ 3,5 milliards d’années.',
  ],
  competences: ['Nommer les 8 planètes dans l’ordre et les classer (rocheuses ou gazeuses)', 'Mettre en relation la distance au Soleil et la température', 'Expliquer le rôle de l’atmosphère (effet de serre)', 'Comparer la Terre et Mars', 'Expliquer la formation des océans', 'Dater la formation de la Terre et l’apparition de la vie'],
  questions: [
    ['Quel est l’astre lumineux du système solaire ?', 'Le Soleil', ['La Terre', 'La Lune', 'Jupiter'], ''],
    ['Quelles sont les 4 planètes les plus proches du Soleil ?', 'Mercure, Vénus, Terre, Mars', ['Jupiter, Saturne, Uranus, Neptune', 'Terre, Mars, Jupiter, Saturne', 'Mercure, Mars, Uranus, Neptune'], ''],
    ['Comment appelle-t-on les 4 planètes les plus proches du Soleil ?', 'Les planètes rocheuses ou telluriques', ['Les planètes gazeuses', 'Les planètes liquides', 'Les étoiles'], ''],
    ['Laquelle de ces planètes est gazeuse ?', 'Saturne', ['Mars', 'Vénus', 'Mercure'], 'Les gazeuses : Jupiter, Saturne, Uranus, Neptune.'],
    ['Quelle est la planète la plus proche du Soleil ?', 'Mercure', ['Vénus', 'Mars', 'La Terre'], ''],
    ['Quelle est la planète la plus éloignée du Soleil ?', 'Neptune', ['Uranus', 'Saturne', 'Jupiter'], ''],
    ['Complète : plus la planète est proche du Soleil, plus sa température de surface est…', 'élevée', ['basse', 'stable', 'négative'], ''],
    ['Quelle est la température de surface théorique de la Terre ?', '− 20 °C', ['+ 15 °C', '− 65 °C', '0 °C'], 'C’est celle qu’elle aurait d’après sa seule distance au Soleil.'],
    ['Quelle est la température moyenne réelle à la surface de la Terre ?', '+ 15 °C', ['− 20 °C', '+ 35 °C', '− 65 °C'], ''],
    ['Quel est l’écart entre la température théorique et la température réelle de la Terre ?', '35 °C', ['15 °C', '20 °C', '5 °C'], 'De − 20 à + 15, il y a 35 °C.'],
    ['Qu’est-ce qui permet à la Terre de se réchauffer jusqu’à + 15 °C ?', 'Son atmosphère épaisse (effet de serre)', ['Sa distance au Soleil', 'La Lune', 'Ses volcans'], ''],
    ['Quelle est la température moyenne à la surface de Mars ?', '− 65 °C', ['+ 15 °C', '− 20 °C', '+ 65 °C'], ''],
    ['Comment est l’atmosphère de Mars ?', 'Très mince', ['Épaisse', 'Identique à celle de la Terre', 'Faite d’eau'], ''],
    ['Pourquoi l’eau peut-elle être liquide en abondance sur Terre ?', 'Parce que la température moyenne est de 15 °C', ['Parce que la Terre est la plus proche du Soleil', 'Parce que la Terre est gazeuse', 'Parce qu’il n’y a pas d’atmosphère'], ''],
    ['Quand la Terre s’est-elle formée ?', 'Il y a environ 4,6 milliards d’années', ['Il y a environ 3,5 milliards d’années', 'Il y a 4,6 millions d’années', 'Il y a 2 000 ans'], ''],
    ['Quelle était la température à la surface de la Terre à sa formation ?', 'Environ 2 000 °C', ['Environ 15 °C', 'Environ − 20 °C', 'Environ 100 °C'], ''],
    ['Quel était le pourcentage de vapeur d’eau dans l’atmosphère il y a 4,3 milliards d’années ?', '25 %', ['0 %', '50 %', '100 %'], ''],
    ['Comment les océans se sont-ils formés ?', 'La Terre s’est refroidie, la vapeur d’eau est devenue liquide et il a plu pendant des millions d’années', ['La glace des pôles a fondu', 'Les fleuves ont rempli les océans', 'L’eau est venue de Mars'], ''],
    ['Où la vie est-elle apparue ?', 'Dans les océans', ['Sur les continents', 'Dans l’air', 'Sur la Lune'], ''],
    ['Sous quelle forme la vie est-elle apparue ?', 'Des bactéries', ['Des poissons', 'Des dinosaures', 'Des plantes à fleurs'], ''],
    ['Pourquoi la vie n’est-elle pas apparue dès la formation de la Terre ?', 'Il a fallu attendre que les océans apparaissent', ['Il n’y avait pas de Soleil', 'Il faisait trop froid', 'La Terre était trop petite'], 'Les conditions (2 000 °C, pas d’eau liquide) ne le permettaient pas.'],
    ['Quel changement d’état explique la pluie qui a rempli les océans ?', 'Le passage de l’état gazeux à l’état liquide', ['Le passage de l’état liquide à l’état solide', 'Le passage de l’état solide à l’état gazeux', 'Le passage de l’état liquide à l’état gazeux'], ''],
  ],
  exercices: [
    { t: 'Le système solaire (activité 1)', e: SV.photo('systeme-solaire', 'Le système solaire') + '<p>Sans regarder le cours : écris le nom de l’astre lumineux, des 4 planètes les plus proches du Soleil et des 4 plus éloignées, dans l’ordre. Comment appelle-t-on chacun des deux groupes ?</p>',
      c: '<p>Astre lumineux : le <b>Soleil</b>.</p><p>Planètes <b>rocheuses</b> (solides, telluriques) : <b>Mercure, Vénus, Terre, Mars</b>.</p><p>Planètes <b>gazeuses</b> : <b>Jupiter, Saturne, Uranus, Neptune</b>.</p>' },
    { t: 'Mars et la Terre (activité 1, consigne 2)', e: SV.photo('doc2-mars-terre', 'Doc 2 : Mars et la Terre') + '<p>1) Quelle information te semble bizarre quand on sait que la température théorique de la Terre est de − 20 °C ?<br>2) Explique pourquoi la température moyenne de la Terre est de 15 °C.<br>3) Explique pourquoi l’eau peut être en abondance à l’état liquide sur Terre, contrairement à Mars.</p>',
      c: '<p>1) Il est bizarre que la température théorique sur Terre soit de − 20 °C et que sa température réelle soit de + 15 °C (35 °C d’écart).</p><p>2) Cela s’explique par la présence d’une <b>atmosphère épaisse</b> autour de la Terre, qui lui permet de se réchauffer : c’est l’<b>effet de serre</b>.</p><p>3) Grâce à cette température moyenne de 15 °C, l’eau peut être à l’état liquide sur Terre. Mars a une atmosphère très mince et une température de − 65 °C : l’eau liquide n’y existe qu’à l’état de traces.</p>' },
    { t: 'La vapeur d’eau et les océans (activité 1, consigne 3)', e: SV.photo('doc3-vapeur', 'Doc 3 : vapeur d’eau dans l’atmosphère') + '<p>a) Quel était le pourcentage de vapeur d’eau dans l’atmosphère il y a 4,3 milliards d’années ?<br>b) Comment a varié ce pourcentage entre 4,3 et 4 milliards d’années ?<br>c) Comment expliquer la formation des océans ?<br>d) Propose une explication au fait que la vie ne soit pas apparue dès la formation de la Terre.</p>',
      c: '<p>a) Le pourcentage de vapeur d’eau était de <b>25 %</b>.</p><p>b) Le pourcentage de vapeur d’eau a <b>beaucoup baissé</b>.</p><p>c) Quand la Terre s’est refroidie, la vapeur d’eau a diminué car l’eau est passée de l’état gazeux à l’état liquide. Il a donc plu pendant des millions d’années et les océans se sont remplis.</p><p>d) Il a fallu attendre que les océans apparaissent pour que la vie s’y développe.</p>' },
  ],
};

LECONS.chapitres.s4 = {
  numero: 'Panorama du monde vivant · II', titre: 'Les fossiles et l’histoire de la vie',
  cours: `
<h3>1. Comment se forment les fossiles ?</h3>
<div class="def"><p>Les <b>fossiles</b> sont les seules traces des formes de vie passées.</p></div>
${SV.photo('fossilisation', 'Les 4 étapes de la fossilisation')}
<div class="retenir"><ol>
<li>Un animal meurt et tombe sur le <b>fond océanique</b>.</li>
<li>Sa chair est <b>décomposée</b>. Il ne reste que la coquille, qui se recouvre progressivement de <b>sédiments</b>.</li>
<li>Des <b>millions d’années</b> passent, les sédiments deviennent une <b>roche</b> et l’animal est devenu un <b>fossile</b>.</li>
<li>Avec l’<b>érosion</b> due au vent ou à la pluie, le relief se transforme et le fossile se retrouve à la <b>surface</b>.</li>
</ol></div>
${SV.fossilisation()}
<p>Ce sont surtout les <b>parties dures</b> (coquilles, os, dents) qui se conservent, car les parties molles se décomposent.</p>

<h3>2. Bilan : l’histoire de la vie</h3>
<div class="def"><p>La vie sur Terre existe depuis <b>3,5 milliards d’années</b>.</p>
<p>Elle a commencé sous forme d’êtres vivants faits d’<b>une seule cellule</b>, puis s’est <b>diversifiée</b>.</p>
<p>La <b>biodiversité</b> actuelle est le résultat de milliards d’années d’<b>évolution</b>.</p></div>
${SV.frise()}

<h3>3. Un drôle d’oiseau ! (activité 2-C)</h3>
${SV.photo('dinosaure-plumes', 'Document 1 : un dinosaure à plumes, Eosinopteryx brevipenna')}
<p>En Chine, on a découvert le fossile d’<i>Eosinopteryx brevipenna</i>, un dinosaure à plumes gros comme un pigeon, vieux de 150 millions d’années. Un chercheur affirme : « On peut dire maintenant que les oiseaux sont des dinosaures. »</p>
<p><b>Problème :</b> quelles sont les preuves que les oiseaux sont bien des dinosaures ?</p>
<div class="retenir"><p>Les espèces vivantes et fossiles peuvent avoir des <b>caractères (attributs) en commun</b>, signe de leur <b>lien de parenté</b>. Plus les espèces ont d’attributs en commun, plus leur lien de parenté est étroit.</p>
<p>On classe les espèces en <b>groupes emboîtés</b> : chaque boîte porte le nom d’un attribut et contient toutes les espèces qui le possèdent.</p></div>
<p>Classification obtenue avec le logiciel <b>Phylogène</b> pour 8 espèces et 6 attributs :</p>
${SV.photo('phylogene', 'Classification en groupes emboîtés obtenue avec Phylogène')}
${SV.boites()}
<div class="def"><p><b>Réponse au problème :</b> le tétras (un oiseau actuel) et l’Archaeopteryx sont rangés dans la boîte « clavicules réunies », elle-même placée à l’intérieur de la boîte « trou dans la mandibule » où se trouve le Dromaeosaurus, un dinosaure. Les oiseaux partagent donc des attributs avec les dinosaures : ils sont de très proches parents. Les fossiles de dinosaures à plumes le confirment.</p></div>
<p class="compteur">La réponse au problème est rédigée par le site à partir de la classification : compare-la avec celle écrite en classe.</p>`,
  memo: [
    'Les fossiles sont les seules traces des formes de vie passées.',
    'Fossilisation : 1) l’animal meurt et tombe au fond de l’océan ; 2) sa chair se décompose, la coquille est recouverte de sédiments ; 3) en millions d’années, les sédiments deviennent une roche ; 4) l’érosion ramène le fossile à la surface.',
    'La vie existe depuis 3,5 milliards d’années. Elle a commencé par des êtres vivants faits d’une seule cellule, puis s’est diversifiée.',
    'La biodiversité actuelle est le résultat de milliards d’années d’évolution.',
    'Des attributs en commun sont le signe d’un lien de parenté : plus il y en a, plus la parenté est étroite.',
    'On classe les espèces en groupes emboîtés (logiciel Phylogène). Une boîte = un attribut partagé.',
    'Les oiseaux partagent des attributs avec les dinosaures (trou dans la mandibule, clavicules réunies, plumes) : les oiseaux sont des dinosaures.',
  ],
  competences: ['Définir un fossile', 'Remettre dans l’ordre les étapes de la fossilisation', 'Dater l’apparition de la vie et dire comment elle a commencé', 'Lire une classification en groupes emboîtés', 'Expliquer le lien entre attributs communs et parenté', 'Donner des preuves que les oiseaux sont des dinosaures'],
  questions: [
    ['Que sont les fossiles ?', 'Les seules traces des formes de vie passées', ['Des roches fabriquées par l’Homme', 'Des animaux vivants très vieux', 'Des cristaux'], ''],
    ['Quelle est la première étape de la fossilisation ?', 'Un animal meurt et tombe sur le fond océanique', ['L’érosion ramène le fossile à la surface', 'Les sédiments deviennent une roche', 'La coquille se recouvre de sédiments'], ''],
    ['Que devient la chair de l’animal mort ?', 'Elle est décomposée', ['Elle devient une roche', 'Elle remonte à la surface', 'Elle se transforme en coquille'], 'Il ne reste que les parties dures.'],
    ['De quoi la coquille se recouvre-t-elle progressivement ?', 'De sédiments', ['De lave', 'De glace', 'De plantes'], ''],
    ['Combien de temps faut-il pour que les sédiments deviennent une roche ?', 'Des millions d’années', ['Quelques jours', 'Quelques années', 'Un siècle'], ''],
    ['Qu’est-ce qui ramène le fossile à la surface ?', 'L’érosion due au vent ou à la pluie', ['Les sédiments', 'La décomposition', 'Les vagues de l’océan'], ''],
    ['Quelles parties d’un animal se fossilisent le plus facilement ?', 'Les parties dures : coquille, os, dents', ['La chair', 'Le sang', 'La peau'], ''],
    ['Remets dans l’ordre : A érosion, B mort de l’animal, C transformation en roche, D dépôt de sédiments.', 'B – D – C – A', ['A – B – C – D', 'B – C – D – A', 'D – B – A – C'], ''],
    ['Depuis quand la vie existe-t-elle sur Terre ?', '3,5 milliards d’années', ['4,6 milliards d’années', '150 millions d’années', '3,5 millions d’années'], '4,6 milliards d’années, c’est l’âge de la Terre.'],
    ['Sous quelle forme la vie a-t-elle commencé ?', 'Des êtres vivants faits d’une seule cellule', ['Des dinosaures', 'Des poissons', 'Des oiseaux'], ''],
    ['De quoi la biodiversité actuelle est-elle le résultat ?', 'De milliards d’années d’évolution', ['De quelques années de changements', 'Du travail des scientifiques', 'De la formation des océans seulement'], ''],
    ['Que signifie le fait que deux espèces ont des attributs en commun ?', 'Elles ont un lien de parenté', ['Elles vivent au même endroit', 'Elles ont le même âge', 'Elles mangent la même chose'], ''],
    ['Plus deux espèces ont d’attributs en commun…', 'plus leur lien de parenté est étroit', ['moins elles sont parentes', 'plus elles sont anciennes', 'plus elles sont grandes'], ''],
    ['Comment s’appelle le logiciel utilisé pour classer les espèces ?', 'Phylogène', ['Photogène', 'Géogébra', 'Scratch'], ''],
    ['Dans la classification, quel attribut possèdent les huit espèces ?', 'Des doigts', ['Un pouce opposable', 'Des clavicules réunies', 'Plusieurs types de dents'], 'C’est la plus grande boîte.'],
    ['Quelles espèces sont dans la boîte « clavicules réunies » ?', 'L’Archaeopteryx et le tétras', ['Le loup et l’Homme', 'Le gavial et le varan', 'La grenouille et le varan'], ''],
    ['Quelles espèces sont dans la boîte « plusieurs types de dents » ?', 'Le loup et l’Homme', ['Le gavial et le Dromaeosaurus', 'Le tétras et l’Archaeopteryx', 'La grenouille et le varan'], ''],
    ['Quel attribut l’Homme est-il le seul à posséder dans cette classification ?', 'Le pouce opposable', ['Les doigts', 'Plusieurs vertèbres cervicales', 'Le trou dans la mandibule'], ''],
    ['Quelle espèce n’a pas plusieurs vertèbres cervicales ?', 'La grenouille', ['Le varan', 'Le loup', 'Le tétras'], 'Elle est dans la boîte « doigts » mais en dehors de la boîte suivante.'],
    ['Avec quelle espèce le tétras (oiseau) partage-t-il le plus d’attributs ?', 'L’Archaeopteryx', ['Le loup', 'La grenouille', 'Le varan'], 'Ils sont ensemble dans la plus petite boîte.'],
    ['Le Dromaeosaurus est un dinosaure. Quel attribut partage-t-il avec le tétras ?', 'Le trou dans la mandibule', ['Le pouce opposable', 'Plusieurs types de dents', 'Aucun'], ''],
    ['Que peut-on dire des oiseaux d’après cette classification ?', 'Les oiseaux sont des dinosaures', ['Les oiseaux sont des mammifères', 'Les oiseaux n’ont aucun parent fossile', 'Les oiseaux sont plus proches du loup que du gavial'], ''],
    ['Quel âge a le fossile d’Eosinopteryx, le dinosaure à plumes ?', '150 millions d’années', ['3,5 milliards d’années', '2 013 ans', '150 000 ans'], ''],
  ],
  exercices: [
    { t: 'Les étapes de la fossilisation (activité 2-A)', e: SV.photo('fossilisation', 'Les étapes de la fossilisation') + '<p>Remets ces quatre textes dans le bon ordre, puis dessine la dernière étape :</p><p>A) Des millions d’années passent, les sédiments deviennent une roche et l’animal est devenu un fossile.<br>B) Avec l’érosion due au vent ou à la pluie, le relief se transforme et le fossile se retrouve à la surface.<br>C) Un animal meurt et tombe sur le fond océanique.<br>D) Sa chair est décomposée. Il ne reste que la coquille qui se recouvre progressivement de sédiments.</p>',
      c: '<p>Ordre : <b>C – D – A – B</b>.</p><p>Dernière étape à dessiner : il n’y a plus d’océan, la pluie et le vent ont creusé la roche et le fossile apparaît à la surface.</p>' },
    { t: 'Lire la classification (activité 2-C)', e: SV.photo('phylogene', 'Classification en groupes emboîtés') + '<p>1) Quels attributs possède le loup ?<br>2) Quels attributs possède l’Archaeopteryx ?<br>3) Quelles espèces possèdent un trou dans la mandibule ?<br>4) De qui le tétras est-il le plus proche parent : du loup ou du Dromaeosaurus ? Justifie.</p>',
      c: '<p>1) Le loup a des <b>doigts</b>, <b>plusieurs vertèbres cervicales</b> et <b>plusieurs types de dents</b>.</p><p>2) L’Archaeopteryx a des <b>doigts</b>, <b>plusieurs vertèbres cervicales</b>, un <b>trou dans la mandibule</b> et les <b>clavicules réunies</b>.</p><p>3) Le <b>gavial</b>, le <b>Dromaeosaurus</b>, l’<b>Archaeopteryx</b> et le <b>tétras</b>.</p><p>4) Du <b>Dromaeosaurus</b> : ils partagent trois attributs (doigts, plusieurs vertèbres cervicales, trou dans la mandibule), contre deux seulement avec le loup.</p>' },
    { t: 'Les oiseaux sont-ils des dinosaures ?', e: SV.photo('dinosaure-plumes', 'Un dinosaure à plumes') + '<p>Rédige en quelques phrases une réponse au problème : quelles sont les preuves que les oiseaux sont bien des dinosaures ? Utilise le fossile du document et la classification.</p>',
      c: '<p>On a trouvé des fossiles de dinosaures qui avaient des <b>plumes</b>, comme <i>Eosinopteryx</i> (150 millions d’années).</p><p>Dans la classification en groupes emboîtés, le tétras, un oiseau actuel, est dans la même boîte que le dinosaure Dromaeosaurus (« trou dans la mandibule ») et partage les « clavicules réunies » avec l’Archaeopteryx.</p><p>Les oiseaux ont donc beaucoup d’attributs en commun avec les dinosaures : ils sont de très proches parents. On peut dire que les oiseaux sont des dinosaures.</p><p class="compteur">Correction proposée par le site : compare avec celle faite en classe.</p>' },
  ],
};

LECONS.chapitres.s5 = {
  numero: 'Panorama du monde vivant · III', titre: 'La notion d’espèce vivante',
  cours: `
<h3>1. La biodiversité</h3>
<p>La planète Terre abrite un très grand nombre d’êtres vivants. Ces êtres vivants sont <b>nombreux et variés</b> : cela s’appelle la <b>biodiversité</b>. Pour mieux connaître la biodiversité, il faut <b>identifier des espèces</b>.</p>
${SV.photo('ferme', 'Photographie d’animaux de la ferme', 460)}
<p>Sur cette photographie, on reconnaît dix espèces animales : l’âne, la vache, le cheval, le cochon, l’oie, la chèvre, le mouton, le dindon, le lapin et le canard (le mâle à tête verte et la femelle brune sont de la même espèce).</p>
<p>Pour les distinguer, on utilise leurs <b>caractéristiques</b> (ou attributs) : la taille, la forme du corps, les poils ou les plumes, le bec, les cornes, les oreilles, la couleur…</p>

<h3>2. Se ressembler ne suffit pas : l’âne et le cheval</h3>
${SV.photo('ane-cheval', 'Document : un cheval et une jument, une ânesse et un âne, un mulet, un bardot')}
<p>L’âne et le cheval se ressemblent, vivent dans le même milieu (les prés, la ferme) et mangent la même chose (de l’herbe). Pourtant :</p>
${SV.hybride()}
<div class="retenir"><p>Le <b>mulet</b> provient de l’accouplement entre un âne et une jument. Il est <b>stérile</b> : il ne peut pas se reproduire.</p>
<p>Le <b>bardot</b> est produit par l’accouplement d’un cheval et d’une ânesse. Il est <b>stérile</b>.</p>
<p>L’âne et le cheval n’appartiennent donc <b>pas à la même espèce</b>.</p></div>

<h3>3. Définition</h3>
<div class="def"><p>Une <b>espèce</b> regroupe des <b>individus</b> qui se ressemblent et qui ont le même mode de vie.</p>
<p>Les caractéristiques (ou attributs) d’une espèce se transmettent au cours de la <b>reproduction</b>, des <b>parents</b> aux <b>descendants</b>, de <b>génération</b> en génération.</p></div>
<div class="astuce"><p><b>Le bon test :</b> deux animaux sont de la même espèce s’ils peuvent se reproduire entre eux et si leurs petits peuvent, à leur tour, avoir des petits.</p>
<p>Le mâle et la femelle d’une même espèce portent parfois des noms différents : taureau et vache, porc et truie, cheval et jument, âne et ânesse.</p></div>
<p class="compteur">L’activité 3-A n’a pas encore de corrigé du professeur : les réponses de cette leçon sont proposées par le site, à comparer avec la correction faite en classe.</p>`,
  memo: [
    'La biodiversité : les êtres vivants sont nombreux et variés.',
    'Une espèce regroupe des individus qui se ressemblent et qui ont le même mode de vie.',
    'Les caractéristiques d’une espèce se transmettent au cours de la reproduction, des parents aux descendants, de génération en génération.',
    'Âne × jument = mulet ; cheval × ânesse = bardot. Ils sont stériles : l’âne et le cheval sont deux espèces différentes.',
    'Même espèce = on peut se reproduire ensemble et avoir des descendants capables de se reproduire.',
    'Mâle et femelle d’une même espèce : taureau et vache, porc et truie, cheval et jument.',
  ],
  competences: ['Définir la biodiversité', 'Citer des caractéristiques qui distinguent des espèces', 'Expliquer pourquoi l’âne et le cheval sont deux espèces différentes', 'Donner la définition d’une espèce', 'Regrouper le mâle et la femelle d’une même espèce'],
  questions: [
    ['Comment appelle-t-on le fait que les êtres vivants soient nombreux et variés ?', 'La biodiversité', ['L’environnement', 'La fossilisation', 'La reproduction'], ''],
    ['Que regroupe une espèce ?', 'Des individus qui se ressemblent et qui ont le même mode de vie', ['Tous les animaux d’une ferme', 'Des êtres vivants de la même couleur', 'Des animaux de la même taille'], ''],
    ['Au cours de quoi les caractéristiques d’une espèce se transmettent-elles ?', 'De la reproduction', ['De l’alimentation', 'De la respiration', 'De la fossilisation'], ''],
    ['Complète : les caractéristiques se transmettent des … aux …', 'parents – descendants', ['descendants – parents', 'animaux – plantes', 'individus – espèces'], ''],
    ['Complète : « … de génération en … »', 'génération', ['reproduction', 'espèce', 'individu'], ''],
    ['De quel accouplement provient le mulet ?', 'Un âne et une jument', ['Un cheval et une ânesse', 'Deux mulets', 'Un cheval et une jument'], ''],
    ['De quel accouplement provient le bardot ?', 'Un cheval et une ânesse', ['Un âne et une jument', 'Deux bardots', 'Un âne et une ânesse'], ''],
    ['Que veut dire « stérile » ?', 'Qui ne peut pas se reproduire', ['Qui est très propre', 'Qui est malade', 'Qui est très vieux'], ''],
    ['L’âne et le cheval appartiennent-ils à la même espèce ?', 'Non, car leurs petits (mulet, bardot) sont stériles', ['Oui, car ils se ressemblent', 'Oui, car ils mangent de l’herbe', 'Non, car ils n’ont pas la même couleur'], ''],
    ['Le taureau et la vache appartiennent-ils à la même espèce ?', 'Oui : ce sont le mâle et la femelle', ['Non, ils n’ont pas le même nom', 'Non, le taureau est plus gros', 'On ne peut pas savoir'], ''],
    ['Comment s’appelle la femelle du porc ?', 'La truie', ['La jument', 'La brebis', 'La laie'], ''],
    ['Comment s’appelle la femelle du cheval ?', 'La jument', ['L’ânesse', 'La mule', 'La vache'], ''],
    ['La chouette hulotte et le hibou grand-duc se ressemblent. Sont-ils de la même espèce ?', 'Non, ce sont deux espèces différentes', ['Oui, la chouette est la femelle du hibou', 'Oui, car ils volent la nuit', 'On ne peut pas savoir'], 'La chouette n’est pas la femelle du hibou.'],
    ['La grenouille verte et le crapaud commun sont-ils de la même espèce ?', 'Non, ce sont deux espèces différentes', ['Oui, le crapaud est le mâle de la grenouille', 'Oui, car ils vivent près de l’eau', 'Oui, car ils sautent'], ''],
    ['Un animal né d’un lion et d’une tigresse forme-t-il une nouvelle espèce ?', 'Non : c’est un hybride, il ne transmet pas ses caractères de génération en génération', ['Oui, c’est une nouvelle espèce', 'Oui, car il ressemble à ses deux parents', 'Oui, s’il vit dans un zoo'], ''],
    ['Quel est le meilleur test pour savoir si deux animaux sont de la même espèce ?', 'Ils peuvent se reproduire ensemble et leurs petits peuvent se reproduire', ['Ils ont la même couleur', 'Ils vivent au même endroit', 'Ils mangent la même chose'], ''],
    ['Le canard à tête verte et la cane brune de la photo sont…', 'le mâle et la femelle de la même espèce', ['deux espèces différentes', 'un canard et une oie', 'un adulte et son petit'], ''],
    ['Pourquoi faut-il identifier les espèces ?', 'Pour mieux connaître la biodiversité', ['Pour les ranger par taille', 'Pour les colorier', 'Pour fabriquer des fossiles'], ''],
  ],
  exercices: [
    { t: 'Les animaux de la ferme (activité 3-A, questions 1 et 2)', e: SV.photo('ferme', 'Animaux de la ferme', 460) + '<p>1) Combien d’espèces animales vois-tu sur la photographie ? Lesquelles ?<br>2) Quelles sont les caractéristiques que tu utilises pour distinguer ces différentes espèces ?</p>',
      c: '<p>1) On voit <b>dix espèces</b> : l’âne, la vache, le cheval, le cochon, l’oie, la chèvre, le mouton, le dindon, le lapin et le canard (le mâle et la femelle comptent pour une seule espèce).</p><p>2) Leur taille, la forme de leur corps, la présence de poils ou de plumes, le bec, les cornes, les oreilles, la couleur.</p><p class="compteur">Correction proposée par le site d’après la photo : compare avec celle faite en classe.</p>' },
    { t: 'L’ânesse et le cheval (activité 3-A, questions 3 et 4)', e: SV.photo('ane-cheval', 'Cheval, jument, âne, ânesse, mulet, bardot') + '<p>3) Complète un tableau pour l’ânesse et pour le cheval : milieu de vie, alimentation, résultat de l’accouplement. Ces animaux appartiennent-ils à la même espèce ?<br>4) Complète la définition avec les mots descendants / génération / individus / reproduction / parents : « Une espèce regroupe des … qui se ressemblent et qui ont le même mode de vie. Les caractéristiques (ou attributs) d’une espèce se transmettent au cours de la …, des … aux …, de … en génération. »</p>',
      c: '<p>3) <b>Milieu de vie :</b> les prés, la ferme, pour les deux. <b>Alimentation :</b> de l’herbe, pour les deux. <b>Résultat de l’accouplement :</b> un bardot, qui est stérile.</p><p>Ces animaux n’appartiennent <b>pas à la même espèce</b>, car leur petit ne peut pas se reproduire.</p><p>4) Une espèce regroupe des <b>individus</b> qui se ressemblent et qui ont le même mode de vie. Les caractéristiques d’une espèce se transmettent au cours de la <b>reproduction</b>, des <b>parents</b> aux <b>descendants</b>, de <b>génération</b> en génération.</p>' },
    { t: 'Exercice sur les espèces', e: SV.photo('exercice-especes', 'Taureau, tigre du Bengale, porc, crapaud commun, truie, vache, chouette hulotte, grenouille verte, hibou grand-duc, lionne d’Afrique, animal mystère') + '<p>1) Quels animaux appartiennent à la même espèce ?<br>2) Combien trouves-tu d’espèces différentes ?<br>3) Que dire de l’animal mystère ?</p>',
      c: '<p>1) Le <b>taureau</b> et la <b>vache</b> domestiques ; le <b>porc</b> et la <b>truie</b> domestiques.</p><p>2) <b>8 espèces</b> : la vache domestique (avec le taureau), le porc domestique (avec la truie), le tigre du Bengale, le lion d’Afrique (la lionne), le crapaud commun, la grenouille verte, la chouette hulotte et le hibou grand-duc.</p><p>3) L’animal mystère a la crinière du lion et les rayures du tigre : c’est un <b>hybride</b> né d’un lion et d’un tigre. Ce n’est pas une espèce, car il ne transmet pas ses caractères de génération en génération.</p><p class="compteur">Correction proposée par le site : compare avec celle faite en classe.</p>' },
    { t: 'Vrai ou faux ?', e: '<p>Réponds par vrai ou faux. Quand c’est faux, corrige la phrase.</p><p>a) La biodiversité, c’est le fait que les êtres vivants soient nombreux et variés.<br>b) Deux animaux qui se ressemblent sont toujours de la même espèce.<br>c) Le mulet peut avoir des petits.<br>d) Le taureau et la vache sont deux espèces différentes.<br>e) Les caractéristiques d’une espèce se transmettent des parents aux descendants.<br>f) Le bardot provient de l’accouplement d’un âne et d’une jument.</p>',
      c: '<p>a) <b>Vrai.</b><br>b) <b>Faux.</b> L’âne et le cheval se ressemblent, mais ce sont deux espèces différentes.<br>c) <b>Faux.</b> Le mulet est stérile : il ne peut pas se reproduire.<br>d) <b>Faux.</b> Ce sont le mâle et la femelle de la même espèce.<br>e) <b>Vrai</b>, au cours de la reproduction, de génération en génération.<br>f) <b>Faux.</b> Le bardot provient d’un cheval et d’une ânesse. L’âne et la jument donnent le mulet.</p>' },
    { t: 'Le mâle, la femelle et le petit', e: '<p>Dans une même espèce, le mâle, la femelle et le petit portent souvent des noms différents.</p><p>1) Relie chaque mâle à sa femelle et à son petit.<br><b>Mâles :</b> le coq, le bélier, le bouc, le cerf, le sanglier.<br><b>Femelles :</b> la biche, la laie, la poule, la chèvre, la brebis.<br><b>Petits :</b> le chevreau, le poussin, le marcassin, l’agneau, le faon.</p><p>2) Combien d’espèces y a-t-il en tout dans cet exercice ?</p>',
      c: '<p>1) Le <b>coq</b>, la <b>poule</b> et le <b>poussin</b>.<br>Le <b>bélier</b>, la <b>brebis</b> et l’<b>agneau</b> (le mouton).<br>Le <b>bouc</b>, la <b>chèvre</b> et le <b>chevreau</b>.<br>Le <b>cerf</b>, la <b>biche</b> et le <b>faon</b>.<br>Le <b>sanglier</b>, la <b>laie</b> et le <b>marcassin</b>.</p><p>2) Il y a <b>5 espèces</b> seulement, même s’il y a 15 noms : le mâle, la femelle et le petit appartiennent à la même espèce.</p>' },
    { t: 'Le zébrâne', e: '<p>Dans un parc animalier, un zèbre mâle et une ânesse vivent dans le même enclos. Ils se ressemblent et mangent tous les deux de l’herbe. Un jour, l’ânesse donne naissance à un petit : il a le corps gris de l’âne et des pattes rayées comme celles du zèbre. On l’appelle un <b>zébrâne</b>. Devenu adulte, le zébrâne est stérile.</p><p>1) Que veut dire « stérile » ?<br>2) Le zèbre et l’âne appartiennent-ils à la même espèce ? Justifie ta réponse.<br>3) Le zébrâne est-il une nouvelle espèce ? Pourquoi ?<br>4) À quels animaux du cours le zébrâne te fait-il penser ?</p>',
      c: '<p>1) Stérile veut dire : <b>qui ne peut pas se reproduire</b>.</p><p>2) <b>Non.</b> Ils se ressemblent et peuvent avoir un petit ensemble, mais ce petit est stérile. Le zèbre et l’âne sont donc deux espèces différentes.</p><p>3) <b>Non</b> : c’est un <b>hybride</b>. Comme il ne peut pas se reproduire, il ne transmet pas ses caractéristiques de génération en génération.</p><p>4) Au <b>mulet</b> (âne × jument) et au <b>bardot</b> (cheval × ânesse), qui sont eux aussi stériles.</p>' },
    { t: 'Des chiens très différents', e: '<p>Le chihuahua mesure environ 20 cm de haut et pèse 2 kg. Le dogue allemand mesure environ 80 cm et pèse 70 kg. Le labrador a le poil court et lisse, le caniche a le poil frisé.</p><p>Un labrador et une femelle caniche ont eu des chiots. Devenus adultes, ces chiots ont eu des petits à leur tour.</p><p>1) Cite deux caractéristiques qui permettent de distinguer ces chiens.<br>2) Le labrador et le caniche appartiennent-ils à la même espèce ? Justifie avec le texte.<br>3) Léo dit : « Le chihuahua et le dogue allemand ne se ressemblent pas, ce sont donc deux espèces différentes. » A-t-il raison ?</p>',
      c: '<p>1) La <b>taille</b>, la <b>masse</b> (le poids), le <b>poil</b> (court et lisse ou frisé).</p><p>2) <b>Oui.</b> Ils ont eu des chiots, et ces chiots ont pu se reproduire à leur tour : le labrador et le caniche sont de la même espèce, le chien.</p><p>3) <b>Non.</b> Tous les chiens appartiennent à la même espèce : ils peuvent se reproduire entre eux et leurs petits peuvent avoir des petits. Le chihuahua et le dogue allemand sont deux <b>races</b> de chiens, pas deux espèces.</p><p>À retenir : pour savoir si deux animaux sont de la même espèce, le bon test est la <b>reproduction</b>, pas seulement la ressemblance.</p>' },
    { t: 'Le merle du jardin', e: '<p>Dans le jardin, Alexandre observe deux oiseaux qui construisent un nid ensemble. Le premier est tout noir avec un bec jaune. Le second est brun avec un bec foncé. Quelques semaines plus tard, quatre oisillons naissent dans le nid. L’année suivante, ces jeunes oiseaux font à leur tour des nids et ont des petits.</p><p>1) Ces deux oiseaux appartiennent-ils à la même espèce ? Donne deux arguments tirés du texte.<br>2) Quel autre animal du cours a un mâle et une femelle de couleurs différentes ?<br>3) Explique à un camarade, en deux phrases, ce qu’est une espèce.</p>',
      c: '<p>1) <b>Oui</b> : ce sont le mâle (noir à bec jaune) et la femelle (brune) du merle. Arguments : ils se reproduisent ensemble (ils ont des oisillons), et leurs petits peuvent se reproduire à leur tour.</p><p>2) Le <b>canard</b> : le mâle a la tête verte, la femelle est brune.</p><p>3) Une espèce regroupe des <b>individus</b> qui se ressemblent et qui ont le même mode de vie. Ses caractéristiques se transmettent au cours de la <b>reproduction</b>, des <b>parents</b> aux <b>descendants</b>, de génération en génération.</p>' },
  ],
};

// Géographie — Urbanisation et métropolisation dans le monde (cours du professeur, partie 4) + le planisphère des grandes métropoles (manuel p. 198-199)
LECONS.chapitres.g2 = {
  numero: 'Géographie 2', titre: 'Métropoles et urbanisation dans le monde',
  cours: `
<div class="astuce"><p><b>Pour l’évaluation :</b> sur le planisphère, tu dois <b>placer et écrire en noir</b> les grandes métropoles, puis écrire <b class="rouge">en MAJUSCULES ROUGES</b> le nom du pays de chaque métropole. Entraîne-toi avec les cartes et le jeu ci-dessous.</p></div>

<h3>1. Urbanisation et métropolisation dans le monde</h3>
${HG.croissance()}
<div class="retenir">
<p>La population urbaine a fortement augmenté au cours de la seconde moitié du XX<sup>e</sup> siècle, <b class="rouge">passant de moins d’un milliard d’habitants en 1950 à près de 4,8 milliards d’habitants aujourd’hui</b>. <b>Plus de la moitié de la population mondiale vit en ville.</b></p>
<p>On constate que <b class="rouge">c’est l’Asie</b> qui a vu sa population urbaine le plus augmenter.</p>
<p>Les projections permettent d’entrevoir les tendances pour l’avenir : plus de <b class="rouge">6,5 milliards de citadins en 2050</b>, le poids croissant <b class="rouge">de l’Asie</b> dans la population urbaine mondiale, <b class="rouge">l’urbanisation rapide de l’Afrique</b>, etc.</p></div>
<div class="def"><p><b>Le vocabulaire</b></p>
<ul><li><b>Une métropole</b> : une grande ville qui concentre une population nombreuse et des fonctions variées (politiques, économiques, culturelles).</li>
<li><b>Le taux d’urbanisation</b> : le pourcentage de la population vivant en ville.</li>
<li><b>La population urbaine</b> : les habitants des villes. Un <b>citadin</b> est un habitant d’une ville.</li>
<li><b>L’urbanisation</b> : l’augmentation de la population qui vit en ville.</li>
<li><b>La métropolisation</b> : la concentration des habitants et des activités dans les métropoles.</li>
<li><b>Une projection</b> : un calcul de ce qui devrait se passer dans l’avenir.</li></ul></div>

<h3>2. Les grandes métropoles sur le planisphère</h3>
<p>Choisis l’affichage, observe bien où se trouve chaque métropole, puis passe à la <b>carte muette</b> pour te tester.</p>
${HG.cartes()}
<h3>3. Les métropoles et leur pays</h3>
${HG.liste()}
<div class="astuce"><p><b>Pour retenir</b></p>
<ul><li>L’<b>Inde</b> a 5 grandes métropoles (New Delhi, Mumbai, Kolkata, Chennai, Bangalore) et la <b>Chine</b> en a 6 (Beijing, Tianjin, Shanghai, Chongqing, Guangzhou, Shenzhen).</li>
<li>Deux métropoles chacun : <b>États-Unis</b> (New York à l’est, Los Angeles à l’ouest), <b>Brésil</b> (São Paulo, Rio de Janeiro), <b>Pakistan</b> (Karachi au bord de la mer, Lahore au nord), <b>Japon</b> (Tokyo, Osaka).</li>
<li>Ne confonds pas <b>Dhaka</b> (Bangladesh) et <b>Kolkata</b> (Inde), qui sont très proches sur la carte.</li>
<li>Beijing est aussi appelée Pékin, Kolkata : Calcutta, Mumbai : Bombay, Guangzhou : Canton.</li></ul></div>

<h3>4. Je place les étiquettes sur la carte</h3>
${HG.glisser()}

<h3>5. Je reconnais les métropoles</h3>
${HG.jeu()}

<h3>6. Ce que montre la carte</h3>
<div class="retenir"><ul>
<li><b>C’est en Asie que les grandes métropoles sont les plus nombreuses</b> : ${HG.VILLES.filter((v) => v.cont === 'Asie').length} des ${HG.VILLES.length} grandes métropoles de la carte, et 9 des 10 premières métropoles mondiales (la 10<sup>e</sup> est Le Caire, en Afrique).</li>
<li><b>Les continents les plus urbanisés</b> : l’Amérique, l’Europe et l’Océanie (dans la plupart des pays, plus de 75 % des habitants vivent en ville).</li>
<li><b>Les continents les moins urbanisés</b> : l’Afrique et l’Asie (surtout l’Asie du Sud), où le taux d’urbanisation est souvent inférieur à 50 %… mais où les villes grandissent très vite.</li>
<li><b>Le lien avec le développement</b> : en général, plus un pays est développé (riche), plus son taux d’urbanisation est élevé. Les pays pauvres sont souvent moins urbanisés.</li>
</ul></div>
<p><b>Grandes métropoles d’Europe :</b> Londres, Paris, Moscou, Istanbul. <b>Grandes métropoles d’Afrique :</b> Le Caire, Lagos, Kinshasa.</p>`,
  memo: [
    'La population urbaine est passée de <b>moins d’un milliard d’habitants en 1950</b> à <b>près de 4,8 milliards aujourd’hui</b>.',
    '<b>Plus de la moitié</b> de la population mondiale vit en ville.',
    'C’est <b>l’Asie</b> qui a vu sa population urbaine le plus augmenter.',
    'Projections : plus de <b>6,5 milliards de citadins en 2050</b>, poids croissant de l’Asie, urbanisation rapide de l’Afrique.',
    '<b>Taux d’urbanisation</b> : le pourcentage de la population vivant en ville. <b>Citadin</b> : habitant d’une ville.',
    '<b>Amérique</b> : New York, Los Angeles (ÉTATS-UNIS), Mexico (MEXIQUE), Bogota (COLOMBIE), São Paulo, Rio de Janeiro (BRÉSIL), Buenos Aires (ARGENTINE).',
    '<b>Europe</b> : Londres (ROYAUME-UNI), Paris (FRANCE), Moscou (RUSSIE), Istanbul (TURQUIE).',
    '<b>Afrique</b> : Le Caire (ÉGYPTE), Lagos (NIGERIA), Kinshasa (RÉP. DÉM. DU CONGO).',
    '<b>Asie du Sud</b> : Karachi, Lahore (PAKISTAN), New Delhi, Mumbai, Kolkata, Chennai, Bangalore (INDE), Dhaka (BANGLADESH).',
    '<b>Asie de l’Est et du Sud-Est</b> : Beijing, Tianjin, Shanghai, Chongqing, Guangzhou, Shenzhen (CHINE), Séoul (CORÉE DU SUD), Tokyo, Osaka (JAPON), Manille (PHILIPPINES), Bangkok (THAÏLANDE), Jakarta (INDONÉSIE).',
    'Les 10 premières métropoles mondiales : Tokyo, New Delhi, Shanghai, Dhaka, Kolkata, Guangzhou, Séoul, Manille, Jakarta, Le Caire.',
    'Les métropoles sont les plus nombreuses en Asie. Continents les plus urbanisés : Amérique, Europe, Océanie. Les moins urbanisés : Afrique et Asie.',
  ],
  competences: ['Donner les chiffres de la population urbaine (1950, aujourd’hui, 2050)', 'Dire quel continent a le plus de citadins et de métropoles', 'Définir le taux d’urbanisation', 'Placer les grandes métropoles d’Amérique, d’Europe et d’Afrique', 'Placer les grandes métropoles d’Asie', 'Écrire le pays de chaque métropole'],
  questions: [
    ['Combien y avait-il de citadins dans le monde en 1950 ?', 'Moins d’un milliard', ['Près de 4,8 milliards', 'Plus de 6,5 milliards', '10 milliards'], ''],
    ['Combien d’habitants vivent en ville aujourd’hui dans le monde ?', 'Près de 4,8 milliards', ['Moins d’un milliard', '2 milliards', 'Plus de 6,5 milliards'], ''],
    ['Combien de citadins prévoit-on en 2050 ?', 'Plus de 6,5 milliards', ['Près de 4,8 milliards', 'Moins d’un milliard', '20 milliards'], ''],
    ['Quelle part de la population mondiale vit en ville ?', 'Plus de la moitié', ['Moins d’un quart', 'Exactement un tiers', 'La totalité'], ''],
    ['Quel continent a vu sa population urbaine le plus augmenter ?', 'L’Asie', ['L’Europe', 'L’Océanie', 'L’Amérique'], ''],
    ['Quel continent connaît une urbanisation rapide, d’après les projections ?', 'L’Afrique', ['L’Europe', 'L’Océanie', 'L’Antarctique'], ''],
    ['Qu’est-ce que le taux d’urbanisation ?', 'Le pourcentage de la population vivant en ville', ['Le nombre de villes d’un pays', 'La taille de la plus grande ville', 'Le nombre de voitures en ville'], ''],
    ['Qu’est-ce qu’un citadin ?', 'Un habitant d’une ville', ['Un habitant de la campagne', 'Un touriste', 'Un quartier pauvre'], ''],
    ['Quand la population urbaine a-t-elle fortement augmenté ?', 'Au cours de la seconde moitié du XXe siècle', ['Au Moyen Âge', 'Pendant la Préhistoire', 'Au XVIe siècle'], ''],
    ['Sur quel continent les grandes métropoles sont-elles les plus nombreuses ?', 'En Asie', ['En Europe', 'En Afrique', 'En Océanie'], ''],
    ['Dans quel pays se trouve Los Angeles ?', 'États-Unis', ['Mexique', 'Canada', 'Brésil'], ''],
    ['Dans quel pays se trouve la métropole de Mexico ?', 'Mexique', ['États-Unis', 'Colombie', 'Argentine'], ''],
    ['Dans quel pays se trouve Bogota ?', 'Colombie', ['Brésil', 'Mexique', 'Argentine'], ''],
    ['Dans quel pays se trouvent São Paulo et Rio de Janeiro ?', 'Brésil', ['Argentine', 'Colombie', 'Mexique'], ''],
    ['Dans quel pays se trouve Buenos Aires ?', 'Argentine', ['Brésil', 'Colombie', 'Mexique'], ''],
    ['Dans quel pays se trouve Londres ?', 'Royaume-Uni', ['France', 'Russie', 'États-Unis'], ''],
    ['Dans quel pays se trouve Moscou ?', 'Russie', ['Turquie', 'Royaume-Uni', 'Chine'], ''],
    ['Dans quel pays se trouve Istanbul ?', 'Turquie', ['Égypte', 'Russie', 'Inde'], ''],
    ['Dans quel pays se trouve Le Caire ?', 'Égypte', ['Nigeria', 'Turquie', 'Pakistan'], ''],
    ['Dans quel pays se trouve Lagos ?', 'Nigeria', ['Égypte', 'République démocratique du Congo', 'Brésil'], ''],
    ['Dans quel pays se trouve Kinshasa ?', 'République démocratique du Congo', ['Nigeria', 'Égypte', 'Colombie'], ''],
    ['Dans quel pays se trouvent Karachi et Lahore ?', 'Pakistan', ['Inde', 'Bangladesh', 'Indonésie'], ''],
    ['Dans quel pays se trouve New Delhi ?', 'Inde', ['Pakistan', 'Bangladesh', 'Chine'], ''],
    ['Dans quel pays se trouve Dhaka ?', 'Bangladesh', ['Inde', 'Pakistan', 'Thaïlande'], ''],
    ['Dans quel pays se trouve Kolkata ?', 'Inde', ['Bangladesh', 'Chine', 'Indonésie'], 'Attention : Kolkata est en Inde, Dhaka est au Bangladesh.'],
    ['Dans quel pays se trouve Bangkok ?', 'Thaïlande', ['Bangladesh', 'Philippines', 'Indonésie'], ''],
    ['Dans quel pays se trouve Jakarta ?', 'Indonésie', ['Philippines', 'Thaïlande', 'Japon'], ''],
    ['Dans quel pays se trouve Manille ?', 'Philippines', ['Indonésie', 'Thaïlande', 'Corée du Sud'], ''],
    ['Dans quel pays se trouve Séoul ?', 'Corée du Sud', ['Japon', 'Chine', 'Philippines'], ''],
    ['Dans quel pays se trouvent Tokyo et Osaka ?', 'Japon', ['Chine', 'Corée du Sud', 'Philippines'], ''],
    ['Dans quel pays se trouve Shanghai ?', 'Chine', ['Japon', 'Corée du Sud', 'Inde'], ''],
    ['Dans quel pays se trouvent Guangzhou et Shenzhen ?', 'Chine', ['Japon', 'Thaïlande', 'Inde'], ''],
    ['Dans quel pays se trouvent Beijing et Tianjin ?', 'Chine', ['Corée du Sud', 'Japon', 'Russie'], ''],
    ['Laquelle de ces métropoles se trouve en Inde ?', 'Chennai', ['Karachi', 'Dhaka', 'Bangkok'], ''],
    ['Laquelle de ces métropoles se trouve en Chine ?', 'Chongqing', ['Osaka', 'Séoul', 'Manille'], ''],
    ['Laquelle de ces métropoles se trouve en Afrique ?', 'Lagos', ['Bogota', 'Lahore', 'Istanbul'], ''],
    ['Laquelle de ces métropoles se trouve en Amérique ?', 'Buenos Aires', ['Kinshasa', 'Bangalore', 'Moscou'], ''],
    ['Quelles sont les grandes métropoles d’Afrique sur la carte ?', 'Le Caire, Lagos, Kinshasa', ['Paris, Londres, Moscou', 'Mexico, Bogota, Buenos Aires', 'Dhaka, Karachi, Lahore'], ''],
    ['Quelles sont les grandes métropoles d’Europe sur la carte ?', 'Londres, Paris, Moscou, Istanbul', ['Le Caire, Lagos, Kinshasa', 'New York, Los Angeles, Mexico', 'Tokyo, Osaka, Séoul'], ''],
    ['Laquelle de ces métropoles fait partie des 10 premières métropoles mondiales ?', 'Tokyo', ['Paris', 'Londres', 'Bogota'], ''],
    ['Quelle est la seule métropole d’Afrique parmi les 10 premières métropoles mondiales ?', 'Le Caire', ['Lagos', 'Kinshasa', 'Istanbul'], ''],
    ['Quels sont les continents les plus urbanisés ?', 'L’Amérique, l’Europe et l’Océanie', ['L’Afrique et l’Asie', 'L’Afrique seulement', 'L’Asie seulement'], ''],
    ['Quels sont les continents les moins urbanisés ?', 'L’Afrique et l’Asie', ['L’Europe et l’Amérique', 'L’Océanie et l’Europe', 'L’Amérique seulement'], 'Mais leurs villes grandissent très vite.'],
    ['Quel lien y a-t-il souvent entre richesse d’un pays et taux d’urbanisation ?', 'Plus un pays est développé, plus son taux d’urbanisation est élevé', ['Plus un pays est riche, moins il a de villes', 'Il n’y a jamais aucun lien', 'Les pays pauvres n’ont pas de villes'], ''],
    ['Aux États-Unis, quelle métropole se trouve à l’est, au bord de l’océan Atlantique ?', 'New York', ['Los Angeles', 'Mexico', 'Bogota'], 'Los Angeles est à l’ouest, au bord de l’océan Pacifique.'],
    ['Combien de grandes métropoles de la carte se trouvent en Inde ?', '5', ['1', '2', '10'], 'New Delhi, Mumbai, Kolkata, Chennai, Bangalore.'],
    ['Comment doit-on écrire le nom des pays sur la carte de l’évaluation ?', 'En majuscules rouges', ['En minuscules noires', 'En bleu', 'Au crayon de papier vert'], 'Et les métropoles en noir.'],
    ['Quelle métropole est située sur une île d’Indonésie ?', 'Jakarta', ['Manille', 'Bangkok', 'Chennai'], 'Jakarta est sur l’île de Java.'],
  ],
  exercices: [
    { t: 'Les chiffres du cours', e: '<p>Complète :</p><p>a) En 1950, il y avait … de citadins dans le monde.<br>b) Aujourd’hui, il y en a ….<br>c) En 2050, il devrait y en avoir ….<br>d) Le continent dont la population urbaine a le plus augmenté est ….</p>',
      c: '<p>a) <b>moins d’un milliard</b> ; b) <b>près de 4,8 milliards</b> ; c) <b>plus de 6,5 milliards</b> ; d) <b>l’Asie</b>.</p><p>Plus de la moitié de la population mondiale vit en ville.</p>' },
    { t: 'Chaque métropole dans son pays', e: '<p>Écris en MAJUSCULES le pays de chaque métropole :</p><p>Lagos – Dhaka – Istanbul – Jakarta – Buenos Aires – Karachi – Séoul – Le Caire – Manille – Bogota – Kinshasa – Osaka – Moscou – Bangkok – Guangzhou – Chennai.</p>',
      c: '<p>Lagos : NIGERIA – Dhaka : BANGLADESH – Istanbul : TURQUIE – Jakarta : INDONÉSIE – Buenos Aires : ARGENTINE – Karachi : PAKISTAN – Séoul : CORÉE DU SUD – Le Caire : ÉGYPTE – Manille : PHILIPPINES – Bogota : COLOMBIE – Kinshasa : RÉPUBLIQUE DÉMOCRATIQUE DU CONGO – Osaka : JAPON – Moscou : RUSSIE – Bangkok : THAÏLANDE – Guangzhou : CHINE – Chennai : INDE.</p>' },
    { t: 'Les questions du manuel (p. 198)', e: '<p>À l’aide des cartes :</p><p>1) Quelles sont les grandes métropoles d’Europe ?<br>3) Quelles sont les grandes métropoles d’Afrique ?<br>5) Localise et nomme cinq grandes métropoles d’Asie.<br>7) Sur quel continent les métropoles sont-elles les plus nombreuses ?<br>8) Quels sont les continents les plus urbanisés ? les moins urbanisés ?</p>',
      c: '<p>1) Londres, Paris, Moscou et Istanbul.</p><p>3) Le Caire, Lagos et Kinshasa.</p><p>5) Par exemple : Tokyo (Japon), Shanghai (Chine), New Delhi (Inde), Dhaka (Bangladesh), Jakarta (Indonésie).</p><p>7) En Asie : c’est là que se trouvent la plupart des grandes métropoles, et 9 des 10 premières métropoles mondiales.</p><p>8) Les plus urbanisés : l’Amérique, l’Europe et l’Océanie. Les moins urbanisés : l’Afrique et l’Asie.</p>' },
    { t: 'Comme à l’évaluation', e: '<p>Sur un planisphère vierge (ou en le dessinant à main levée), place un point pour chaque grande métropole et écris son nom <b>en noir</b>. Puis écris <b class="rouge">en MAJUSCULES ROUGES</b> le nom du pays de chaque métropole.</p><p>Commence par l’Amérique, puis l’Europe, l’Afrique, et termine par l’Asie.</p>',
      c: '<p>Vérifie avec les cartes du cours (affichage « Métropoles + pays »). Chaque nom de pays ne s’écrit qu’une seule fois, même s’il a plusieurs métropoles (INDE, CHINE, ÉTATS-UNIS, BRÉSIL, PAKISTAN, JAPON).</p>' },
  ],
};

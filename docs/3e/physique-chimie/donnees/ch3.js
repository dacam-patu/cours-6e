// 3e – Chapitre 3 : Les ions (d'après les activités, les conclusions et les exercices 1 à 4 du professeur)
window.LECONS = window.LECONS || { chapitres: {} };
(function () {
  const F = PC3.f, N = PC3.n;
  const Na = F('Na', '+'), Cl = F('Cl', '−'), Cu = F('Cu', '2+'), Zn = F('Zn', '2+'), Fe2 = F('Fe', '2+'), Fe3 = F('Fe', '3+'), Al = F('Al', '3+'),
    Ca = F('Ca', '2+'), SO4 = F('SO4', '2−'), HO = F('HO', '−'), NO3 = F('NO3', '−'), Ag = F('Ag', '+'), K = F('K', '+'), H = F('H', '+'),
    Cr = F('Cr', '3+'), Cr2O7 = F('Cr2O7', '2−');
  const tableauTests = '<div class="defile"><table><tr><th>Ion à tester</th><th>Ion fer II</th><th>Ion fer III</th><th>Ion cuivre II</th><th>Ion zinc II</th><th>Ion aluminium III</th><th>Ion chlorure</th></tr>' +
    `<tr><th>Formule de l’ion</th><td>${Fe2}</td><td>${Fe3}</td><td>${Cu}</td><td>${Zn}</td><td>${Al}</td><td>${Cl}</td></tr>` +
    '<tr><th>Réactif testeur</th><td>Hydroxyde de sodium</td><td>Hydroxyde de sodium</td><td>Hydroxyde de sodium</td><td>Hydroxyde de sodium</td><td>Hydroxyde de sodium</td><td>Nitrate d’argent</td></tr>' +
    '<tr><th>Couleur du précipité</th><td>Vert</td><td>Orange rouille</td><td>Bleu</td><td>Blanc</td><td>Blanc</td><td>Blanc qui noircit à la lumière</td></tr></table></div>';
  LECONS.chapitres.ch3 = {
    numero: 'Chapitre 3', titre: 'Les ions',
    cours: `
<h3>1. La formation des ions</h3>
<p><b>Deux expériences.</b> On teste la conductivité de deux solutions avec une pile et une lampe. Choisis la solution :</p>
${PC3.conductivite()}
<ul><li>L’eau sucrée contient de l’eau et du saccharose ${F('C12H22O11')} : uniquement des <b>molécules</b>, électriquement neutres.</li>
<li>L’eau salée contient de l’eau et du chlorure de sodium (NaCl). En 1884, le physicien suédois Svante Arrhenius a montré que lorsque le sel est dissous dans l’eau, ses <b>ions</b> ${Na} et ${Cl}, des particules chargées électriquement, se dispersent parmi les molécules d’eau.</li></ul>
<div class="retenir"><p>Une solution qui ne contient que des molécules (<b>solution moléculaire</b>) n’est <b>pas conductrice</b>. Une solution qui contient des ions (<b>solution ionique</b>) est <b>conductrice</b>.</p>
<p>Les <b>ions positifs</b> se déplacent dans le <b>sens conventionnel</b> du courant électrique. Les <b>ions négatifs</b> se déplacent dans le <b>sens opposé</b>.</p></div>
<p><b>Comment se forme un ion ?</b> Choisis un ion, puis passe de l’atome à l’ion :</p>
${PC3.ion()}
<ul><li>L’atome de sodium Na possède 11 électrons. Il <b>perd un électron</b> : l’ion sodium ${Na} n’a plus que 10 électrons. Le « + » indique que l’ion possède une charge positive en excès.</li>
<li>L’atome de chlore Cl possède 17 électrons. Il <b>gagne un électron</b> : l’ion chlorure ${Cl} a 18 électrons. Le « − » indique que l’ion possède une charge négative en excès.</li>
<li>L’ion calcium ${Ca} se forme à partir d’un atome de calcium qui <b>perd 2 électrons</b>.</li></ul>
<div class="attention"><p><b>Le noyau ne change jamais.</b> Quand un atome devient un ion, son nombre de <b>protons</b> (et de neutrons) reste le même : seul le nombre d’<b>électrons</b> change.</p>
<p>Ion <b>positif</b> : il a <b>perdu</b> des électrons. Ion <b>négatif</b> : il a <b>gagné</b> des électrons.</p></div>
<p><b>Lire la formule d’un ion.</b> Un ion formé à partir d’un seul atome est un ion <b>monoatomique</b> (${Na}, ${Cl}, ${Cu}…). Un ion formé à partir d’un groupe d’atomes est un ion <b>polyatomique</b> (${SO4}, ${NO3}…).</p>
<div class="def"><p class="formule-ion">${SO4}</p>
<p><b>Ion sulfate</b> : <b>1</b> atome de soufre S et <b>4</b> atomes d’oxygène O ont gagné globalement <b>2 électrons</b>. Le « 2− » indique que l’ion possède 2 charges négatives.</p></div>
<div class="retenir"><p><b>Conclusion :</b></p>
<p>Un ion est une <b>espèce chimique chargée électriquement</b>.</p>
<p>Un ion est formé à partir d’un <b>atome</b> ou d’un <b>groupe d’atomes</b> qui a <b>gagné ou perdu un ou plusieurs électrons</b>.</p>
<p>Quand il est issu de la <b>perte</b> d’électrons, il devient <b>positif</b> : c’est un <b>cation</b>. Quand il est issu du <b>gain</b> d’électrons, il devient <b>négatif</b> : c’est un <b>anion</b>.</p></div>
<p><b>Les ions à connaître</b> (tableau de la conclusion) :</p>
<div class="defile"><table class="ions"><tr><th colspan="2" class="cat">Cation ou ion positif</th><th colspan="2" class="an">Anion ou ion négatif</th></tr>
<tr><th>Nom</th><th>Formule</th><th>Nom</th><th>Formule</th></tr>
<tr><td>Ion hydrogène</td><td>${H}</td><td>Ion fluorure</td><td>${F('F', '−')}</td></tr>
<tr><td>Ion sodium</td><td>${Na}</td><td>Ion chlorure</td><td>${Cl}</td></tr>
<tr><td>Ion potassium</td><td>${K}</td><td>Ion hydroxyde</td><td>${HO}</td></tr>
<tr><td>Ion argent</td><td>${Ag}</td><td>Ion nitrate</td><td>${NO3}</td></tr>
<tr><td>Ion cuivre</td><td>${Cu}</td><td>Ion sulfate</td><td>${SO4}</td></tr>
<tr><td>Ion zinc</td><td>${Zn}</td><td>Ion permanganate</td><td>${F('MnO4', '−')}</td></tr>
<tr><td>Ion fer II ou ferreux</td><td>${Fe2}</td><td>Ion hydrogénocarbonate</td><td>${F('HCO3', '−')}</td></tr>
<tr><td>Ion fer III ou ferrique</td><td>${Fe3}</td><td>Ion carbonate</td><td>${F('CO3', '2−')}</td></tr>
<tr><td>Ion aluminium</td><td>${Al}</td><td></td><td></td></tr></table></div>

<h3>2. Identification des ions</h3>
<div class="def"><p><b>Électriquement neutre :</b> une solution est toujours électriquement neutre, car la quantité de charges positives est égale à la quantité de charges négatives.</p>
<p><b>Précipité :</b> substance solide insoluble qui apparaît au cours d’une transformation chimique.</p></div>
<p><b>Principe du test par précipitation.</b> Dans un test d’ion par précipitation, on utilise un <b>réactif spécifique</b>. Si un solide insoluble (précipité) de la couleur attendue se forme, c’est que l’ion recherché est présent dans la solution. Le nom usuel de l’hydroxyde de sodium est la <b>soude</b>.</p>
<p>À toi de faire les tests : choisis la solution, le réactif, puis verse.</p>
${PC3.tests()}
${tableauTests}
<ul><li>L’ion chlorure peut être mis en évidence avec le <b>nitrate d’argent</b>.</li>
<li>Le précipité blanc noircit à la lumière : de l’<b>argent métallique</b> se forme au contact de la lumière.</li>
<li>Si le précipité obtenu après ajout d’hydroxyde de sodium est <b>blanc</b>, on <b>ne peut pas</b> en déduire l’ion présent, car deux ions forment un précipité blanc avec l’hydroxyde de sodium : l’ion zinc et l’ion aluminium.</li>
<li>Une solution ionique doit être électriquement neutre, donc la quantité de charges positives est égale à la quantité de charges négatives. Dans une solution de chlorure de fer III, il y a donc <b>trois fois plus</b> d’ions chlorure (${Cl}) que d’ions fer III (${Fe3}).</li></ul>
<div class="retenir"><p><b>Conclusion :</b></p>
<p>Une <b>solution ionique</b> est une solution <b>neutre</b> composée de <b>cations</b> (positifs) et d’<b>anions</b> (négatifs).</p>
<p>La présence d’ions peut être mise en évidence à l’aide des <b>tests par précipitation</b>. Un précipité apparaît lorsque le test est positif ; la couleur du précipité permet d’identifier certains ions.</p>
<p>En présence d’<b>hydroxyde de sodium</b> (ou soude), on obtient :<br>
• un précipité <b>blanc</b> pour les ions zinc ${Zn} et aluminium ${Al} ;<br>
• un précipité <b>bleu</b> pour les ions cuivre ${Cu} ;<br>
• un précipité <b>vert</b> pour les ions ferreux ${Fe2} ;<br>
• un précipité <b>rouille</b> pour les ions ferriques ${Fe3}.</p>
<p>En présence de <b>nitrate d’argent</b>, on obtient un précipité <b>blanc qui noircit à la lumière</b> pour les ions chlorure ${Cl}.</p></div>

<h3>Méthode — Écrire la composition d’une solution ionique</h3>
<div class="astuce"><p>1. J’identifie les ions qui constituent la solution. Exemple : chlorure de cuivre → ion chlorure ${Cl} et ion cuivre ${Cu}.</p>
<p>2. La solution doit rester neutre : je cherche par combien multiplier chaque ion pour que les charges positives compensent les charges négatives. Ici, 1 × (2+) est compensé par 2 × (1−).</p>
<p>3. Je rédige : « La composition de la solution de chlorure de cuivre est : (${Cu} + 2 ${Cl}) ».</p></div>
<p class="compteur">Astuce : le nom se lit « anion de cation » (chlorure de cuivre, sulfate de fer III, hydroxyde de sodium).</p>`,
    memo: [
      'Solution moléculaire (eau sucrée) : que des molécules, non conductrice. Solution ionique (eau salée) : contient des ions, conductrice.',
      'Dans une solution, les ions positifs se déplacent dans le sens conventionnel du courant, les ions négatifs dans le sens opposé.',
      'Un ion est une espèce chimique chargée électriquement, formée à partir d’un atome ou d’un groupe d’atomes qui a gagné ou perdu un ou plusieurs électrons.',
      'Perte d’électrons → ion positif : cation. Gain d’électrons → ion négatif : anion. Le noyau (les protons) ne change pas.',
      'Exemples : Na (11 électrons) perd 1 électron → ' + Na + ' (10 électrons). Cl (17 électrons) gagne 1 électron → ' + Cl + ' (18 électrons). ' + Ca + ' : l’atome de calcium a perdu 2 électrons.',
      'Ion monoatomique : un seul atome (' + Cu + '). Ion polyatomique : groupe d’atomes (' + SO4 + ' : 1 atome de soufre, 4 atomes d’oxygène, 2 électrons gagnés).',
      'Cations : ' + [H, Na, K, Ag, Cu, Zn, Fe2 + ' (fer II, ferreux)', Fe3 + ' (fer III, ferrique)', Al].join(', ') + '.',
      'Anions : ' + [F('F', '−') + ' fluorure', Cl + ' chlorure', HO + ' hydroxyde', NO3 + ' nitrate', SO4 + ' sulfate', F('MnO4', '−') + ' permanganate', F('HCO3', '−') + ' hydrogénocarbonate', F('CO3', '2−') + ' carbonate'].join(', ') + '.',
      'Une solution ionique est électriquement neutre : autant de charges positives que de charges négatives. Exemple : (' + Fe3 + ' + 3 ' + Cl + ').',
      'Précipité : substance solide insoluble qui apparaît au cours d’une transformation chimique.',
      'Avec l’hydroxyde de sodium (soude) : précipité vert → ' + Fe2 + ' ; rouille → ' + Fe3 + ' ; bleu → ' + Cu + ' ; blanc → ' + Zn + ' ou ' + Al + ' (on ne peut pas trancher).',
      'Avec le nitrate d’argent : précipité blanc qui noircit à la lumière → ion chlorure ' + Cl + '.',
    ],
    competences: ['Interpréter un test de conductivité (solution moléculaire ou ionique)',
      'Dire dans quel sens se déplacent les ions positifs et les ions négatifs dans une solution',
      'Définir un ion, un cation, un anion',
      'Expliquer la formation d’un ion à partir d’un atome (électrons perdus ou gagnés)',
      'Donner la composition d’un ion : protons, neutrons, électrons',
      'Lire la formule d’un ion polyatomique (atomes et charge)',
      'Connaître le nom et la formule des ions du tableau',
      'Identifier un ion grâce à la couleur du précipité (soude, nitrate d’argent)',
      'Écrire la composition équilibrée d’une solution ionique'],
    questions: [
      // Conductivité et déplacement des ions
      ['Une solution qui ne contient que des molécules est-elle conductrice ?', 'Non, une solution moléculaire n’est pas conductrice', ['Oui, toujours', 'Oui, si elle est sucrée', 'Seulement si on la chauffe'], ''],
      ['Pourquoi l’eau salée conduit-elle le courant électrique ?', 'Elle contient des ions', ['Elle contient des molécules de sel', 'Elle contient des électrons libres', 'Elle contient du métal'], 'C’est une solution ionique.'],
      ['Dans le test de conductivité de l’eau sucrée, que fait la lampe ?', 'Elle reste éteinte', ['Elle brille fortement', 'Elle clignote', 'Elle explose'], 'L’eau sucrée ne contient que des molécules, électriquement neutres.'],
      ['Comment appelle-t-on une solution qui contient des ions ?', 'Une solution ionique', ['Une solution moléculaire', 'Une solution atomique', 'Un précipité'], ''],
      ['Que contient l’eau salée, d’après Arrhenius (1884) ?', 'Des ions ' + Na + ' et ' + Cl + ' dispersés parmi les molécules d’eau', ['Des molécules de NaCl entières', 'Des atomes de sodium et de chlore neutres', 'Des électrons libres'], ''],
      ['Dans une solution qui conduit le courant, dans quel sens se déplacent les ions positifs ?', 'Dans le sens conventionnel du courant', ['Dans le sens opposé au sens conventionnel', 'Ils ne bougent pas', 'Au hasard'], ''],
      ['Dans une solution qui conduit le courant, dans quel sens se déplacent les ions négatifs ?', 'Dans le sens opposé au sens conventionnel du courant', ['Dans le sens conventionnel du courant', 'Ils ne bougent pas', 'Vers le haut'], ''],
      ['Le saccharose (sucre) dissous dans l’eau est sous forme de…', 'molécules, électriquement neutres', ['ions positifs', 'ions négatifs', 'électrons'], ''],
      ['Qu’est-ce qui transporte le courant dans une solution ionique ?', 'Les ions', ['Les électrons libres', 'Les molécules d’eau', 'Les protons seuls'], 'Dans un métal, ce sont les électrons libres ; dans une solution, ce sont les ions.'],
      // Définition et formation des ions
      ['Qu’est-ce qu’un ion ?', 'Une espèce chimique chargée électriquement', ['Une espèce chimique toujours neutre', 'Un noyau sans électron', 'Une molécule d’eau'], ''],
      ['Comment se forme un ion ?', 'Un atome ou un groupe d’atomes gagne ou perd un ou plusieurs électrons', ['Un atome gagne ou perd des protons', 'Un atome gagne ou perd des neutrons', 'Deux atomes se collent sans rien échanger'], ''],
      ['Comment appelle-t-on un ion positif ?', 'Un cation', ['Un anion', 'Un proton', 'Un précipité'], ''],
      ['Comment appelle-t-on un ion négatif ?', 'Un anion', ['Un cation', 'Un électron', 'Un neutron'], ''],
      ['Un atome perd des électrons. Il devient…', 'un ion positif (cation)', ['un ion négatif (anion)', 'une molécule', 'un autre élément chimique'], 'Il lui reste plus de charges positives que de charges négatives.'],
      ['Un atome gagne des électrons. Il devient…', 'un ion négatif (anion)', ['un ion positif (cation)', 'un neutron', 'un précipité'], ''],
      ['Quand un atome devient un ion, qu’est-ce qui change ?', 'Son nombre d’électrons', ['Son nombre de protons', 'Son nombre de neutrons', 'Son numéro atomique'], 'Le noyau ne change pas.'],
      ['L’atome de sodium (11 électrons) devient l’ion ' + Na + '. Que s’est-il passé ?', 'Il a perdu 1 électron', ['Il a gagné 1 électron', 'Il a gagné 1 proton', 'Il a perdu 1 proton'], ''],
      ['Combien d’électrons possède l’ion sodium ' + Na + ' (Z = 11) ?', '10', ['11', '12', '1'], '11 − 1 = 10.'],
      ['L’atome de chlore (17 électrons) devient l’ion ' + Cl + '. Que s’est-il passé ?', 'Il a gagné 1 électron', ['Il a perdu 1 électron', 'Il a perdu 1 proton', 'Il a gagné 1 neutron'], ''],
      ['Combien d’électrons possède l’ion chlorure ' + Cl + ' (Z = 17) ?', '18', ['17', '16', '35'], '17 + 1 = 18.'],
      ['Comment se forme l’ion calcium ' + Ca + ' ?', 'Un atome de calcium perd 2 électrons', ['Un atome de calcium gagne 2 électrons', 'Un atome de calcium perd 2 protons', 'Deux atomes de calcium se regroupent'], ''],
      ['Combien de protons possède l’ion cuivre ' + Cu + ' (Z = 29) ?', '29', ['27', '31', '2'], 'Le nombre de protons ne change pas.'],
      ['Combien d’électrons possède l’ion cuivre ' + Cu + ' (Z = 29) ?', '27', ['29', '31', '2'], '29 − 2 = 27.'],
      ['Combien d’électrons possède l’ion hydrogène ' + H + ' (Z = 1) ?', '0', ['1', '2', '−1'], '1 − 1 = 0.'],
      ['Combien d’électrons possède l’ion aluminium ' + Al + ' (Z = 13) ?', '10', ['13', '16', '3'], '13 − 3 = 10.'],
      ['Combien d’électrons possède l’ion fer III ' + Fe3 + ' (Z = 26) ?', '23', ['26', '29', '3'], '26 − 3 = 23.'],
      ['Un ion possède 17 protons et 18 électrons. Quelle est sa charge ?', 'Une charge négative en excès : « − »', ['Une charge positive en excès : « + »', 'Il est neutre', 'Deux charges positives : « 2+ »'], '18 charges négatives contre 17 positives.'],
      ['Un ion possède 12 protons et 10 électrons. Quelle est sa formule ?', F('Mg', '2+'), [F('Mg', '2−'), F('Mg', '+'), 'Mg'], '2 charges positives en excès.'],
      ['Que signifie le « 2+ » de l’ion ' + Cu + ' ?', 'L’atome de cuivre a perdu 2 électrons', ['L’atome de cuivre a gagné 2 électrons', 'L’atome de cuivre a gagné 2 protons', 'Il y a 2 atomes de cuivre'], ''],
      ['Que signifie le « − » de l’ion ' + Cl + ' ?', 'L’ion possède une charge négative en excès', ['L’ion a perdu un électron', 'L’ion a perdu un proton', 'L’ion est neutre'], 'L’atome de chlore a gagné un électron.'],
      ['L’ion ' + Zn + ' est…', 'un cation', ['un anion', 'une molécule', 'un atome neutre'], 'Il est positif.'],
      ['L’ion ' + SO4 + ' est…', 'un anion', ['un cation', 'un atome', 'un métal'], 'Il est négatif.'],
      // Formules
      ['Quelle est la composition de l’ion sulfate ' + SO4 + ' ?', '1 atome de soufre et 4 atomes d’oxygène', ['4 atomes de soufre et 1 atome d’oxygène', '1 atome de sodium et 4 atomes d’oxygène', '2 atomes de soufre et 4 atomes d’oxygène'], ''],
      ['Que signifie le « 2− » de l’ion sulfate ' + SO4 + ' ?', 'Le groupe d’atomes a gagné globalement 2 électrons', ['Le groupe d’atomes a perdu 2 électrons', 'Il y a 2 atomes de soufre', 'Il y a 2 atomes d’oxygène'], ''],
      ['Comment appelle-t-on un ion formé à partir d’un seul atome ?', 'Un ion monoatomique', ['Un ion polyatomique', 'Une molécule', 'Un précipité'], ''],
      ['Lequel de ces ions est polyatomique ?', NO3, [Na, Fe3, Cl], 'Il est formé de plusieurs atomes : 1 d’azote et 3 d’oxygène.'],
      ['Quelle est la composition de l’ion dichromate ' + Cr2O7 + ' ?', '2 atomes de chrome et 7 atomes d’oxygène', ['7 atomes de chrome et 2 atomes d’oxygène', '2 atomes de carbone et 7 atomes d’oxygène', '1 atome de chrome et 7 atomes d’oxygène'], ''],
      ['Quelle est la formule de l’ion sodium ?', Na, [F('Na', '−'), F('S', '+'), F('So', '+')], ''],
      ['Quelle est la formule de l’ion chlorure ?', Cl, [F('Cl', '+'), F('C', '−'), F('Cl', '2−')], ''],
      ['Quelle est la formule de l’ion cuivre ?', Cu, [F('Cu', '+'), F('Cu', '2−'), F('Co', '2+')], ''],
      ['Quelle est la formule de l’ion fer II (ferreux) ?', Fe2, [Fe3, F('Fe', '2−'), F('F', '2+')], ''],
      ['Quelle est la formule de l’ion fer III (ferrique) ?', Fe3, [Fe2, F('Fe', '3−'), F('Fe', '+')], ''],
      ['Quelle est la formule de l’ion zinc ?', Zn, [F('Zn', '+'), F('Zn', '3+'), F('Zn', '2−')], ''],
      ['Quelle est la formule de l’ion aluminium ?', Al, [F('Al', '2+'), F('Al', '+'), F('Al', '3−')], ''],
      ['Quelle est la formule de l’ion hydroxyde ?', HO, [F('HO', '+'), H, F('H2O', '−')], ''],
      ['Quelle est la formule de l’ion sulfate ?', SO4, [F('SO4', '−'), F('SO3', '2−'), F('S', '2−')], ''],
      ['Quelle est la formule de l’ion nitrate ?', NO3, [F('NO3', '2−'), F('NO3', '+'), F('Na', '+')], ''],
      ['Quel est le nom de l’ion ' + Ag + ' ?', 'L’ion argent', ['L’ion argon', 'L’ion aluminium', 'L’ion or'], ''],
      ['Quel est le nom de l’ion ' + K + ' ?', 'L’ion potassium', ['L’ion krypton', 'L’ion calcium', 'L’ion phosphore'], ''],
      ['Lequel de ces ions est un anion ?', 'L’ion carbonate ' + F('CO3', '2−'), ['L’ion potassium ' + K, 'L’ion argent ' + Ag, 'L’ion hydrogène ' + H], ''],
      // Tests
      ['Qu’est-ce qu’un précipité ?', 'Une substance solide insoluble qui apparaît au cours d’une transformation chimique', ['Un liquide coloré', 'Un gaz qui s’échappe', 'Un ion positif'], ''],
      ['Quel est le nom usuel de l’hydroxyde de sodium ?', 'La soude', ['Le sel', 'Le sucre', 'L’eau de Javel'], ''],
      ['On ajoute de la soude à une solution : un précipité bleu apparaît. Quel ion est présent ?', 'L’ion cuivre ' + Cu, ['L’ion fer II ' + Fe2, 'L’ion fer III ' + Fe3, 'L’ion zinc ' + Zn], ''],
      ['On ajoute de la soude à une solution : un précipité vert apparaît. Quel ion est présent ?', 'L’ion fer II (ferreux) ' + Fe2, ['L’ion fer III (ferrique) ' + Fe3, 'L’ion cuivre ' + Cu, 'L’ion chlorure ' + Cl], ''],
      ['On ajoute de la soude à une solution : un précipité rouille apparaît. Quel ion est présent ?', 'L’ion fer III (ferrique) ' + Fe3, ['L’ion fer II (ferreux) ' + Fe2, 'L’ion cuivre ' + Cu, 'L’ion aluminium ' + Al], ''],
      ['On ajoute de la soude à une solution : un précipité blanc apparaît. Que peut-on conclure ?', 'La solution contient des ions zinc ou des ions aluminium : on ne peut pas trancher', ['La solution contient forcément des ions zinc', 'La solution contient forcément des ions chlorure', 'La solution ne contient aucun ion'], 'Les deux ions donnent un précipité blanc avec la soude.'],
      ['Quel réactif permet de mettre en évidence l’ion chlorure ' + Cl + ' ?', 'Le nitrate d’argent', ['L’hydroxyde de sodium', 'L’eau sucrée', 'Le sulfate de cuivre'], ''],
      ['Qu’observe-t-on avec le nitrate d’argent en présence d’ions chlorure ?', 'Un précipité blanc qui noircit à la lumière', ['Un précipité bleu', 'Un précipité rouille', 'Aucun changement'], ''],
      ['Pourquoi le précipité blanc obtenu avec le nitrate d’argent noircit-il ?', 'De l’argent métallique se forme au contact de la lumière', ['Il brûle', 'Il se dissout', 'Il refroidit'], ''],
      ['Quel réactif utilise-t-on pour tester la présence des ions ' + Cu + ', ' + Fe2 + ', ' + Fe3 + ', ' + Zn + ' et ' + Al + ' ?', 'L’hydroxyde de sodium', ['Le nitrate d’argent', 'Le chlorure de sodium', 'L’eau'], ''],
      ['De quelle couleur est le précipité obtenu avec la soude en présence d’ions aluminium ' + Al + ' ?', 'Blanc', ['Bleu', 'Vert', 'Rouille'], ''],
      ['Un test à la soude donne un précipité rouille et un test au nitrate d’argent donne un précipité blanc qui noircit. Quelle est la solution ?', 'Chlorure de fer III : (' + Fe3 + ' + 3 ' + Cl + ')', ['Chlorure de fer II : (' + Fe2 + ' + 2 ' + Cl + ')', 'Sulfate de fer III', 'Chlorure de cuivre : (' + Cu + ' + 2 ' + Cl + ')'], 'Rouille → ' + Fe3 + ' ; blanc qui noircit → ' + Cl + '.'],
      ['Un test à la soude donne un précipité bleu et un test au nitrate d’argent donne un précipité blanc qui noircit. Quelle est la solution ?', 'Chlorure de cuivre : (' + Cu + ' + 2 ' + Cl + ')', ['Sulfate de cuivre : (' + Cu + ' + ' + SO4 + ')', 'Chlorure de fer II', 'Chlorure de zinc'], ''],
      // Solutions ioniques
      ['Pourquoi une solution ionique est-elle électriquement neutre ?', 'Elle contient autant de charges positives que de charges négatives', ['Elle ne contient aucun ion', 'Elle ne contient que des cations', 'Elle contient autant de cations que d’anions, toujours'], 'Attention : autant de charges, pas forcément autant d’ions.'],
      ['De quoi une solution ionique est-elle composée ?', 'De cations (positifs) et d’anions (négatifs)', ['Uniquement de cations', 'Uniquement d’anions', 'Uniquement de molécules'], ''],
      ['Dans une solution de chlorure de fer III, combien y a-t-il d’ions chlorure ' + Cl + ' pour un ion ' + Fe3 + ' ?', 'Trois fois plus', ['Autant', 'Deux fois plus', 'Trois fois moins'], '3 charges positives sont compensées par 3 × 1 charge négative.'],
      ['Quelle est la composition de la solution de chlorure de cuivre ?', '(' + Cu + ' + 2 ' + Cl + ')', ['(' + Cu + ' + ' + Cl + ')', '(2 ' + Cu + ' + ' + Cl + ')', '(' + Cu + ' + 2 ' + SO4 + ')'], ''],
      ['Quelle est la composition de la solution de sulfate de sodium ?', '(' + SO4 + ' + 2 ' + Na + ')', ['(' + SO4 + ' + ' + Na + ')', '(2 ' + SO4 + ' + ' + Na + ')', '(' + Cl + ' + ' + Na + ')'], '2 charges négatives, donc 2 ions ' + Na + '.'],
      ['Quelle est la composition de la solution de chlorure d’aluminium ?', '(3 ' + Cl + ' + ' + Al + ')', ['(' + Cl + ' + ' + Al + ')', '(' + Cl + ' + 3 ' + Al + ')', '(2 ' + Cl + ' + ' + Al + ')'], ''],
      ['Quelle est la composition de la solution de sulfate de fer III ?', '(3 ' + SO4 + ' + 2 ' + Fe3 + ')', ['(' + SO4 + ' + ' + Fe3 + ')', '(2 ' + SO4 + ' + 3 ' + Fe3 + ')', '(3 ' + SO4 + ' + ' + Fe3 + ')'], '3 × 2 = 6 charges négatives et 2 × 3 = 6 charges positives.'],
      ['Quelle est la composition de la solution d’hydroxyde de sodium ?', '(' + HO + ' + ' + Na + ')', ['(2 ' + HO + ' + ' + Na + ')', '(' + HO + ' + 2 ' + Na + ')', '(' + Cl + ' + ' + Na + ')'], ''],
      ['Quelle est la composition de la solution de sulfate de zinc ?', '(' + SO4 + ' + ' + Zn + ')', ['(' + SO4 + ' + 2 ' + Zn + ')', '(2 ' + SO4 + ' + ' + Zn + ')', '(2 ' + Cl + ' + ' + Zn + ')'], '2 charges négatives et 2 charges positives.'],
      ['Quels ions contient une solution de nitrate d’argent ?', Ag + ' et ' + NO3, [Ag + ' et ' + Cl, Na + ' et ' + NO3, Al + ' et ' + NO3], ''],
      ['Quels ions contient une solution de sulfate de fer II ?', Fe2 + ' et ' + SO4, [Fe3 + ' et ' + SO4, Fe2 + ' et ' + Cl, F('F', '−') + ' et ' + SO4], ''],
    ],
    exercices: [
      { t: 'Composition d’un ion (entraînement sans fin)',
        e: '<p>Réponds directement à l’écran. Un ion est tiré au hasard : donne son nombre de protons, son nombre d’électrons, et dis si c’est un cation ou un anion.</p>' + PC3.jeu('ion'),
        c: '<p><b>Méthode :</b> le nombre de protons est le numéro atomique Z (le noyau ne change pas). Si l’ion est <b>positif</b>, il a <b>perdu</b> des électrons : électrons = Z − charge. Si l’ion est <b>négatif</b>, il a <b>gagné</b> des électrons : électrons = Z + charge.</p>' },
      { t: 'Équilibrer une solution ionique (entraînement sans fin)',
        e: '<p>Réponds directement à l’écran. Trouve combien il faut de chaque ion pour que la solution soit électriquement neutre.</p>' + PC3.jeu('solution'),
        c: '<p><b>Méthode :</b> le nombre total de charges positives doit être égal au nombre total de charges négatives. Exemple : ' + Fe3 + ' (3 charges +) et ' + SO4 + ' (2 charges −) : il faut 2 ' + Fe3 + ' (6 charges +) et 3 ' + SO4 + ' (6 charges −).</p>' },
      { t: 'La composition d’un ion (exercice 1 du professeur)',
        e: '<p>Complète le tableau. Données : ' + N(1, 1, 'H') + ' · ' + N(64, 29, 'Cu') + ' · ' + N(35, 17, 'Cl') + '.</p><div class="defile"><table><tr><th>Nom de l’ion</th><th>Ion hydrogène</th><th>Ion cuivre</th><th>Ion chlorure</th></tr>' +
          ['Symbole', 'Numéro atomique', 'Nombre de masse', 'Nombre de protons', 'Nombre de neutrons', 'Nombre d’électrons', 'Bilan des charges', 'Cation ou anion ?'].map((l) => '<tr><th>' + l + '</th><td class="blanc">…</td><td class="blanc">…</td><td class="blanc">…</td></tr>').join('') + '</table></div>',
        c: '<div class="defile"><table><tr><th>Nom de l’ion</th><th>Ion hydrogène</th><th>Ion cuivre</th><th>Ion chlorure</th></tr>' +
          '<tr><th>Symbole</th><td>' + H + '</td><td>' + Cu + '</td><td>' + Cl + '</td></tr>' +
          '<tr><th>Numéro atomique</th><td>1</td><td>29</td><td>17</td></tr><tr><th>Nombre de masse</th><td>1</td><td>64</td><td>35</td></tr>' +
          '<tr><th>Nombre de protons</th><td>1</td><td>29</td><td>17</td></tr><tr><th>Nombre de neutrons</th><td>1 − 1 = 0</td><td>64 − 29 = 35</td><td>35 − 17 = 18</td></tr>' +
          '<tr><th>Nombre d’électrons</th><td>1 − 1 = 0</td><td>29 − 2 = 27</td><td>17 + 1 = 18</td></tr>' +
          '<tr><th>Bilan des charges</th><td>Positif</td><td>Positif</td><td>Négatif</td></tr><tr><th>Cation ou anion ?</th><td>Cation</td><td>Cation</td><td>Anion</td></tr></table></div>' +
          '<p>Si un ion est <b>positif</b>, il a <b>perdu</b> des électrons. Si un ion est <b>négatif</b>, il a <b>gagné</b> des électrons.</p>' },
      { t: 'L’alcootest (exercice 2 du professeur)',
        e: '<p>L’ion dichromate ' + Cr2O7 + ', de couleur jaune, est utilisé pour certains alcootests. En présence d’alcool, il disparaît pour laisser place à l’ion chromate ' + Cr + ' de couleur bleue.</p><p>1. Quel est l’ion monoatomique ?<br>2. Quel est l’ion polyatomique ?<br>3. Donne la composition de l’ion dichromate.<br>4. L’ion dichromate a-t-il perdu ou gagné des électrons ? De combien d’électrons ? Est-ce un cation ou un anion ?<br>5. L’ion chromate a-t-il perdu ou gagné des électrons ? De combien d’électrons ? Est-ce un cation ou un anion ?</p>',
        c: '<p>1. L’ion monoatomique est l’ion chromate ' + Cr + '.</p><p>2. L’ion polyatomique est l’ion dichromate ' + Cr2O7 + '.</p><p>3. L’ion dichromate ' + Cr2O7 + ' est composé de <b>2 atomes de chrome</b> Cr et <b>7 atomes d’oxygène</b> O.</p><p>4. L’ion dichromate ' + Cr2O7 + ' est négatif : sa charge « 2− » indique qu’il a <b>gagné 2 électrons</b>. C’est un <b>anion</b>.</p><p>5. L’ion chromate ' + Cr + ' est positif : sa charge « 3+ » indique qu’il a <b>perdu 3 électrons</b>. C’est un <b>cation</b>.</p>' },
      { t: 'Les solutions ioniques (exercice 3 du professeur)',
        e: '<p>Donne la composition équilibrée de ces solutions ioniques :</p><ul><li>Sulfate de sodium</li><li>Chlorure d’aluminium</li><li>Sulfate de fer II</li><li>Sulfate de fer III</li><li>Chlorure de zinc</li><li>Sulfate de zinc</li><li>Hydroxyde de sodium</li></ul><p class="compteur">Essaie de répondre sans l’accompagnement dans un premier temps.</p><details><summary>Accompagnement</summary><p>a – Identifie d’abord les ions qui constituent la solution ionique.<br>b – La solution doit rester neutre : par combien doit-on multiplier chaque ion pour que les charges positives compensent les charges négatives ?<br>c – Rédige ta réponse sous la forme : « La composition de la solution de chlorure de cuivre est : (' + Cu + ' + 2 ' + Cl + ') ».</p></details>',
        c: '<p>Composition des solutions ioniques :</p><ul><li>Sulfate de sodium : (' + SO4 + ' + 2 ' + Na + ')</li><li>Chlorure d’aluminium : (3 ' + Cl + ' + ' + Al + ')</li><li>Sulfate de fer II : (' + SO4 + ' + ' + Fe2 + ')</li><li>Sulfate de fer III : (3 ' + SO4 + ' + 2 ' + Fe3 + ')</li><li>Chlorure de zinc : (2 ' + Cl + ' + ' + Zn + ')</li><li>Sulfate de zinc : (' + SO4 + ' + ' + Zn + ')</li><li>Hydroxyde de sodium : (' + HO + ' + ' + Na + ')</li></ul>' },
      { t: 'Une solution qui attaque les métaux (exercice 4 du professeur)',
        e: '<p><b>Document 1 — Une solution pour les circuits.</b> Lorsqu’on grave un circuit imprimé, on utilise une solution ionique qui a le pouvoir d’attaquer le cuivre sur les plaques. On réalise alors les tests à la soude et au nitrate d’argent afin de déterminer la composition de cette solution inconnue.</p><p><b>Document 2 — Résultat des tests.</b></p><div class="defile"><table><tr><th>Réactif</th><td>Solution d’hydroxyde de sodium ou soude (ions ' + Na + ' et ' + HO + ')</td><td>Solution de nitrate d’argent (ions ' + Ag + ' et ' + NO3 + ')</td></tr><tr><th>Couleur du précipité</th><td>Rouille</td><td>Blanc qui noircit à la lumière</td></tr></table></div><p>Donne la composition de la solution ionique inconnue. Tu justifieras ta réponse.</p>',
        c: '<p>On observe lors du test à la soude un précipité de couleur <b>rouille</b> : la solution contient donc des ions ferriques ' + Fe3 + '. On observe lors du test au nitrate d’argent un précipité <b>blanc qui noircit à la lumière</b> : la solution contient donc des ions chlorure ' + Cl + '. Il s’agit donc d’une solution de <b>chlorure de fer III : (' + Fe3 + ' + 3 ' + Cl + ')</b>.</p>' },
      { t: 'Qu’est-ce qu’un ion ? (activité documentaire n°1)',
        e: '<p>1. Interprète le test de conductivité de l’eau sucrée et de l’eau salée.<br>2. Dans quel sens circulent les ions positifs et les ions négatifs dans la solution qui conduit le courant ?<br>3. Comment se forme un ion ?<br>4. Comment se forme l’ion calcium ' + Ca + ' ?</p>',
        c: '<p>1. Une solution qui ne contient que des molécules (solution moléculaire) n’est pas conductrice. Une solution qui contient des ions (solution ionique) est conductrice.</p><p>2. Les ions positifs se déplacent dans le sens conventionnel du courant électrique. Les ions négatifs se déplacent dans le sens opposé du sens conventionnel du courant électrique.</p><p>3. Un ion est un atome ou un groupe d’atomes qui perd ou qui gagne un ou plusieurs électrons.</p><p>4. L’ion calcium se forme à partir d’un atome de calcium qui perd 2 électrons.</p>' },
      { t: 'Identifier des ions métalliques (activité expérimentale n°1)',
        e: '<p>1. Recopie et remplis le tableau.</p><div class="defile"><table><tr><th>Ion à tester</th><th>Ion fer II</th><th>Ion fer III</th><th>Ion cuivre II</th><th>Ion zinc II</th><th>Ion aluminium III</th><th>Ion chlorure</th></tr>' +
          ['Formule de l’ion', 'Réactif testeur', 'Couleur du précipité'].map((l) => '<tr><th>' + l + '</th>' + '<td class="blanc">…</td>'.repeat(6) + '</tr>').join('') + '</table></div>' +
          '<p>2. Quel est l’ion que l’on peut mettre en évidence avec le nitrate d’argent ?<br>3. Trouve une explication au changement de couleur du précipité.<br>4. Si le précipité obtenu après ajout d’hydroxyde de sodium est blanc, peut-on en déduire quel est l’ion présent dans la solution ? Justifie.<br>5. Sachant qu’une solution ionique est électriquement neutre, quelle est, dans une solution de chlorure de fer, la proportion des ions chlorure par rapport aux ions fer III ?</p>',
        c: '<p>1.</p>' + tableauTests + '<p>2. L’ion chlorure peut être mis en évidence avec le nitrate d’argent.</p><p>3. De l’argent métallique se forme au contact de la lumière.</p><p>4. Si le précipité obtenu après ajout d’hydroxyde de sodium est blanc, on ne peut pas en déduire l’ion présent, car deux ions forment un précipité blanc avec l’hydroxyde de sodium : l’ion zinc et l’ion aluminium.</p><p>5. Une solution ionique doit être électriquement neutre, donc la quantité de charges positives est égale à la quantité de charges négatives. Il y a donc trois fois plus d’ions chlorure (' + Cl + ') que d’ions fer III (' + Fe3 + ').</p>' },
      { t: 'L’étiquette d’une eau minérale',
        e: '<p>Sur l’étiquette d’une bouteille d’eau minérale, on lit (en mg/L) : magnésium 119 · calcium 549 · sodium ' + Na + ' 14,2 · sulfate ' + SO4 + ' 1 530 · hydrogénocarbonate ' + F('HCO3', '−') + ' 383,7 · nitrate ' + NO3 + ' 4,3.</p><p>1. Cette eau minérale conduit-elle le courant électrique ? Justifie.<br>2. Classe les ions ' + Na + ', ' + SO4 + ', ' + F('HCO3', '−') + ' et ' + NO3 + ' en cations et anions.<br>3. Donne la composition en atomes de l’ion hydrogénocarbonate ' + F('HCO3', '−') + ' et de l’ion nitrate ' + NO3 + '.<br>4. L’ion nitrate a-t-il gagné ou perdu des électrons ? Combien ?<br>5. L’ion calcium a pour formule ' + Ca + ' et le calcium a pour numéro atomique Z = 20. Combien l’ion calcium a-t-il de protons et d’électrons ?</p>',
        c: '<p>1. Oui : cette eau contient des <b>ions</b>, c’est une solution ionique, donc elle est conductrice.</p><p>2. Cation : ' + Na + '. Anions : ' + SO4 + ', ' + F('HCO3', '−') + ' et ' + NO3 + '.</p><p>3. ' + F('HCO3', '−') + ' : 1 atome d’hydrogène, 1 atome de carbone et 3 atomes d’oxygène. ' + NO3 + ' : 1 atome d’azote et 3 atomes d’oxygène.</p><p>4. L’ion nitrate est négatif : sa charge « − » indique que le groupe d’atomes a <b>gagné 1 électron</b>.</p><p>5. Le noyau ne change pas : <b>20 protons</b>. L’ion est « 2+ » : l’atome a perdu 2 électrons, il reste 20 − 2 = <b>18 électrons</b>.</p>' },
      { t: 'Quatre flacons sans étiquette',
        e: '<p>Un technicien de laboratoire a quatre flacons A, B, C et D dont les étiquettes sont effacées. Il réalise les tests :</p><div class="defile"><table><tr><th>Flacon</th><th>Test à la soude</th><th>Test au nitrate d’argent</th></tr><tr><td>A</td><td>précipité bleu</td><td>précipité blanc qui noircit à la lumière</td></tr><tr><td>B</td><td>précipité vert</td><td>rien</td></tr><tr><td>C</td><td>précipité blanc</td><td>précipité blanc qui noircit à la lumière</td></tr><tr><td>D</td><td>rien</td><td>précipité blanc qui noircit à la lumière</td></tr></table></div><p>Les étiquettes possibles sont : sulfate de fer II · chlorure de cuivre · chlorure de sodium · chlorure de zinc.</p><p>1. Retrouve l’étiquette de chaque flacon en justifiant.<br>2. Écris la composition équilibrée de chaque solution.<br>3. Sans la liste d’étiquettes, aurait-on pu être sûr du contenu du flacon C ? Pourquoi ?</p>',
        c: '<p>1. <b>A</b> : précipité bleu → ions ' + Cu + ' ; blanc qui noircit → ions ' + Cl + ' : <b>chlorure de cuivre</b>.<br><b>B</b> : précipité vert → ions ' + Fe2 + ' ; pas d’ions chlorure : <b>sulfate de fer II</b>.<br><b>C</b> : précipité blanc à la soude et ions ' + Cl + ' : parmi les étiquettes, c’est le <b>chlorure de zinc</b>.<br><b>D</b> : aucun précipité à la soude, ions ' + Cl + ' : <b>chlorure de sodium</b>.</p><p>2. A : (' + Cu + ' + 2 ' + Cl + ') · B : (' + Fe2 + ' + ' + SO4 + ') · C : (' + Zn + ' + 2 ' + Cl + ') · D : (' + Na + ' + ' + Cl + ').</p><p>3. Non : un précipité <b>blanc</b> avec la soude peut indiquer l’ion zinc ' + Zn + ' <b>ou</b> l’ion aluminium ' + Al + '. Sans la liste, on ne peut pas trancher.</p>' },
      { t: 'Comme au DST : du sel dans l’eau',
        e: '<p>On dissout du chlorure de sodium dans de l’eau. Données : sodium Z = 11 ; chlore Z = 17.</p><p>1. Quels ions contient la solution ? Donne leur nom et leur formule.<br>2. Lequel est un cation ? Lequel est un anion ? Explique comment chacun s’est formé à partir de son atome.<br>3. Donne le nombre de protons et d’électrons de chacun de ces ions.<br>4. On plonge dans la solution deux électrodes reliées à une pile et à une lampe. La lampe brille-t-elle ? Décris le déplacement des ions.<br>5. Quel test permet de prouver la présence des ions chlorure ? Décris ce que l’on observe.<br>6. Écris la composition de la solution de chlorure de sodium et explique pourquoi elle est électriquement neutre.</p>',
        c: '<p>1. L’ion <b>sodium</b> ' + Na + ' et l’ion <b>chlorure</b> ' + Cl + '.</p><p>2. ' + Na + ' est positif : c’est un <b>cation</b>, formé par un atome de sodium qui a <b>perdu 1 électron</b>. ' + Cl + ' est négatif : c’est un <b>anion</b>, formé par un atome de chlore qui a <b>gagné 1 électron</b>.</p><p>3. ' + Na + ' : 11 protons et 11 − 1 = <b>10 électrons</b>. ' + Cl + ' : 17 protons et 17 + 1 = <b>18 électrons</b>.</p><p>4. Oui, la lampe brille : la solution contient des ions, elle est conductrice. Les ions positifs ' + Na + ' se déplacent dans le sens conventionnel du courant, les ions négatifs ' + Cl + ' dans le sens opposé.</p><p>5. Le test au <b>nitrate d’argent</b> : il se forme un précipité <b>blanc qui noircit à la lumière</b>.</p><p>6. (' + Na + ' + ' + Cl + '). Il y a autant d’ions ' + Na + ' (1 charge positive chacun) que d’ions ' + Cl + ' (1 charge négative chacun) : la quantité de charges positives est égale à la quantité de charges négatives.</p>' },
    ],
  };
})();

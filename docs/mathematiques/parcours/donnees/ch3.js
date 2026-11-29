// Chapitre 3 – Proportionnalité
PARCOURS.chapitres.ch3 = {
  numero: 'Chapitre 3', titre: 'Proportionnalité', court: 'Ch. 3 – Proportionnalité',
  cours: `
<h3>1. Reconnaître une situation de proportionnalité</h3>
<div class="def"><p>Deux grandeurs sont <b>proportionnelles</b> lorsqu’on obtient les valeurs de l’une en multipliant les valeurs de l’autre par un <b>même nombre</b>, appelé <b>coefficient de proportionnalité</b>.</p></div>
<p><b>Exemple :</b> des pommes vendues 2 € le kilogramme.</p>
<div class="defile"><table><tr><th>Quantité (kg)</th><td>1</td><td>2</td><td>3</td><td>5</td></tr><tr><th>Prix (€)</th><td>2</td><td>4</td><td>6</td><td>10</td></tr></table></div>
<p>On multiplie toujours par 2 : le prix est proportionnel à la quantité. Le coefficient est 2.</p>
<p><b>Contre-exemple :</b> Tom mesure 105 cm à 5 ans et 145 cm à 10 ans. 5 × 2 = 10, mais 105 × 2 ≠ 145 : la taille n’est <b>pas</b> proportionnelle à l’âge.</p>

<h3>2. Compléter un tableau : trois méthodes</h3>
<p>Une hirondelle parcourt 21 m en 6 s à allure régulière.</p>
<div class="retenir"><p><b>① Coefficient de proportionnalité.</b> 21 ÷ 6 = 3,5. En 5 s : 5 × 3,5 = 17,5 m.</p>
<p><b>② Multiplier une quantité.</b> 18 s, c’est 3 fois 6 s, donc 3 × 21 = 63 m.</p>
<p><b>③ Additivité.</b> En 4 s elle parcourt 14 m. Comme 6 + 4 = 10, en 10 s elle parcourt 21 + 14 = 35 m.</p></div>

<h3>3. Pourcentages</h3>
<div class="def"><p>Un <b>pourcentage</b> est une proportion sur 100. Il traduit une situation de proportionnalité.</p>
<p>Pour calculer x % d’une quantité, on la multiplie par x//100.</p></div>
<p>Un réservoir de 60 L est plein à 40 % : 40//100 × 60 = 2400 ÷ 100 = 24 L.</p>
<p>35 % de 80 jetons : 80 × 0,35 = 28 jetons.</p>
<div class="astuce"><p><b>Astuces :</b> 10 % → diviser par 10 ; 20 % → diviser par 5 ; 25 % → diviser par 4 ; 50 % → diviser par 2.</p></div>
<p><b>Déterminer un pourcentage :</b> 110 filles sur 250 licenciés. 110//250 = 440//1000 = 44//100. Il y a 44 % de filles.</p>
<div class="retenir"><p><b>Augmenter</b> de x %, c’est multiplier par 1 + x//100. Un mimosa à 25 € augmente de 20 % : 25 × 1,2 = 30 €.</p>
<p><b>Diminuer</b> de x %, c’est multiplier par 1 − x//100. Un mimosa à 30 € diminue de 20 % : 30 × 0,8 = 24 €.</p></div>

<h3>4. Échelle</h3>
<div class="def"><p>Sur un plan à l’échelle, les distances du plan sont proportionnelles aux distances réelles. L’<b>échelle</b> est le quotient distance sur le plan ÷ distance réelle (dans la même unité).</p></div>
<p>Échelle 1//1000 : 1 cm sur le plan représente 1 000 cm (soit 10 m) en réalité.</p>

<h3>5. Ratio</h3>
<p>Partager des œufs selon le ratio 2 : 3 entre Raphaël et Enzo : chaque fois qu’on donne 2 œufs à Raphaël, on en donne 3 à Enzo. Raphaël reçoit 2//5 du total et Enzo 3//5.</p>
<p>Recette : 200 g de sucre, 300 g de farine, 500 g de lait. Ces masses sont dans le ratio 2 : 3 : 5 car 200 ÷ 2 = 300 ÷ 3 = 500 ÷ 5 = 100.</p>`,
  memo: [
    'Proportionnalité : on passe d’une grandeur à l’autre en multipliant toujours par le même nombre, le coefficient de proportionnalité.',
    'Pour vérifier : on calcule les quotients. S’ils sont tous égaux, c’est proportionnel.',
    'Trois méthodes : coefficient, multiplication d’une colonne, addition de deux colonnes.',
    'x % d’une quantité = quantité × x//100. Astuces : 10 % ÷10, 20 % ÷5, 25 % ÷4, 50 % ÷2.',
    'Augmenter de 20 % : × 1,2. Diminuer de 20 % : × 0,8.',
    'Échelle 1//1000 : 1 cm sur le plan = 1 000 cm en vrai. Toujours la même unité !',
    'Ratio 2 : 3 → 5 parts en tout : le premier reçoit 2//5, le second 3//5.',
  ],
  competences: ['Reconnaître une situation de proportionnalité', 'Calculer et utiliser un coefficient de proportionnalité',
    'Compléter un tableau avec les trois méthodes', 'Appliquer et déterminer un pourcentage', 'Utiliser une échelle', 'Partager selon un ratio'],
  questions: [
    ['Des pommes coûtent 2 € le kg. Combien coûtent 3 kg ?', '6 €', ['5 €', '8 €', '1,50 €'], '3 × 2 = 6.'],
    ['Qu’est-ce que le coefficient de proportionnalité ?', 'Le nombre par lequel on multiplie une grandeur pour obtenir l’autre', ['La somme des deux grandeurs', 'Le plus grand nombre du tableau', 'Un pourcentage'], ''],
    ['Tom mesure 105 cm à 5 ans et 145 cm à 10 ans. Sa taille est-elle proportionnelle à son âge ?', 'Non', ['Oui', 'Seulement jusqu’à 10 ans', 'On ne peut pas savoir'], '5 × 2 = 10 mais 105 × 2 ≠ 145.'],
    ['Une hirondelle parcourt 21 m en 6 s. Quel est le coefficient qui donne la distance à partir du temps ?', '3,5', ['27', '15', '126'], '21 ÷ 6 = 3,5.'],
    ['L’hirondelle parcourt 21 m en 6 s. Quelle distance en 18 s ?', '63 m', ['33 m', '42 m', '126 m'], '18 = 3 × 6, donc 3 × 21 = 63.'],
    ['6 s → 21 m et 4 s → 14 m. Quelle distance en 10 s ?', '35 m', ['7 m', '25 m', '31 m'], 'Additivité : 21 + 14 = 35.'],
    ['Combien font 10 % de 250 ?', '25', ['2,5', '10', '240'], 'On divise par 10.'],
    ['Combien font 25 % de 80 ?', '20', ['25', '40', '55'], 'On divise par 4.'],
    ['Combien font 50 % de 46 ?', '23', ['92', '50', '4'], 'On divise par 2.'],
    ['Combien font 20 % de 60 ?', '12', ['20', '3', '40'], 'On divise par 5.'],
    ['Un réservoir de 60 L est plein à 40 %. Combien de litres contient-il ?', '24 L', ['40 L', '20 L', '100 L'], '40//100 × 60 = 24.'],
    ['Dans un sac de 80 jetons, 35 % sont rouges. Combien de jetons rouges ?', '28', ['35', '45', '115'], '80 × 0,35 = 28.'],
    ['Dans un club de 250 licenciés, il y a 110 filles. Quel pourcentage ?', '44 %', ['110 %', '25 %', '140 %'], '110//250 = 44//100.'],
    ['Augmenter un nombre de 20 %, c’est le multiplier par…', '1,2', ['20', '0,2', '0,8'], '1 + 20//100 = 1,2.'],
    ['Un mimosa coûte 25 €. Son prix augmente de 20 %. Nouveau prix ?', '30 €', ['45 €', '27 €', '20 €'], '25 × 1,2 = 30.'],
    ['Un article coûte 30 €. Son prix diminue de 20 %. Nouveau prix ?', '24 €', ['10 €', '28 €', '36 €'], '30 × 0,8 = 24.'],
    ['Sur un plan à l’échelle 1//1000, que représente 1 cm ?', '1 000 cm en réalité, soit 10 m', ['1 000 m en réalité', '1 m en réalité', '100 cm en réalité'], 'Même unité des deux côtés : 1 cm → 1 000 cm.'],
    ['Sur un plan à l’échelle 1//1000, une rue mesure 5 cm. Quelle est sa longueur réelle ?', '50 m', ['5 m', '500 m', '5 000 m'], '5 × 1 000 = 5 000 cm = 50 m.'],
    ['On partage 20 œufs entre Raphaël et Enzo selon le ratio 2 : 3. Combien chacun reçoit-il ?', 'Raphaël 8 et Enzo 12', ['Raphaël 2 et Enzo 3', 'Raphaël 10 et Enzo 10', 'Raphaël 12 et Enzo 8'], '5 parts de 4 œufs : 2 × 4 = 8 et 3 × 4 = 12.'],
    ['Quelle est l’écriture décimale de 35 % ?', '0,35', ['3,5', '35', '0,035'], '35//100 = 0,35.'],
    ['8 pizzas identiques coûtent 103,20 €. Combien coûtent 4 pizzas ?', '51,60 €', ['25,80 €', '99,20 €', '206,40 €'], 'Deux fois moins de pizzas : 103,20 ÷ 2.'],
    ['Un pull passe de 50 € à 40 €. Quelle est la remise ?', '20 %', ['10 %', '40 %', '80 %'], 'La remise est de 10 € sur 50 €, soit 10//50 = 20//100.'],
    ['Diminuer un nombre de 20 %, c’est le multiplier par…', '0,8', ['0,2', '1,2', '20'], '1 − 20//100 = 0,8.'],
    ['Quelle fraction correspond à 25 % ?', '1//4', ['1//25', '1//2', '25//10'], '25//100 = 1//4.'],
    ['4 matelas empilés font 1 m de haut. Quelle hauteur pour 12 matelas ?', '3 m', ['4 m', '12 m', '2 m'], '12 = 3 × 4, donc 3 × 1 m.'],
    ['Ce tableau est-il de proportionnalité ? 2 → 5 ; 4 → 10 ; 6 → 16', 'Non, car 6 × 2,5 = 15 et non 16', ['Oui, on multiplie toujours par 2,5', 'Oui, car les nombres augmentent', 'Non, car il n’y a que trois colonnes'], 'Les quotients doivent tous être égaux.'],
  ],
  exercicesA: [
    { t: 'Les matelas', e: '<p>Quatre matelas identiques empilés forment une pile de 1 mètre de haut.</p><p>1) Quelle est la hauteur d’une pile de 12 matelas ?<br>2) Combien de matelas faut-il pour une pile de 50 cm ?<br>3) Quelle est la hauteur d’une pile de 14 matelas ?<br>4) Quelle est la hauteur d’un matelas ? À quoi correspond cette valeur ?</p>',
      c: '<p>1) 12 = 3 × 4 donc 3 × 1 m = <b>3 m</b>.</p><p>2) 50 cm, c’est la moitié de 1 m : il faut <b>2 matelas</b>.</p><p>3) 14 = 12 + 2 donc 3 m + 0,5 m = <b>3,5 m</b>.</p><p>4) 100 cm ÷ 4 = <b>25 cm</b>. C’est le coefficient de proportionnalité (hauteur en cm = nombre de matelas × 25).</p>' },
    { t: 'Les calzones', e: '<p>Une équipe achète 8 calzones identiques pour 103,20 €.</p><p>1) Combien auraient coûté 4 calzones ?<br>2) Combien coûte 1 calzone ?<br>3) Combien coûtent 3 calzones ?</p>',
      c: '<p>1) 103,20 ÷ 2 = <b>51,60 €</b>.</p><p>2) 103,20 ÷ 8 = <b>12,90 €</b>.</p><p>3) 3 × 12,90 = <b>38,70 €</b> (ou 51,60 − 12,90).</p>' },
    { t: 'Pourcentages', e: '<p>Dans une classe de 25 élèves, 16 % ont choisi le portugais, 12 % l’allemand et les autres l’espagnol. Calcule le nombre d’élèves pour chaque langue.</p>',
      c: '<p>Portugais : 16//100 × 25 = 400 ÷ 100 = <b>4 élèves</b>.</p><p>Allemand : 12//100 × 25 = 300 ÷ 100 = <b>3 élèves</b>.</p><p>Espagnol : 25 − 4 − 3 = <b>18 élèves</b>.</p>' },
    { t: 'L’embouteillage', bonus: true, e: '<p>Dans un embouteillage, Marco avance de 750 m en 15 minutes. S’il continue à ce rythme, combien de temps lui faudra-t-il pour parcourir 4,2 km ? Réponds en heures et minutes.</p>',
      c: '<p>4,2 km = 4 200 m. 4 200 ÷ 750 = 5,6 : la distance est 5,6 fois plus grande.</p><p>15 × 5,6 = 84 minutes = <b>1 h 24 min</b>.</p>' },
  ],
  exercicesB: [
    { t: 'Les bonbons', e: '<p>Un magasin vend des bonbons à 0,60 € l’unité. Marc en achète 13, Nathalie 24 et Nadia 37. Combien chacun va-t-il payer ?</p>',
      c: '<p>Marc : 13 × 0,60 = <b>7,80 €</b>. Nathalie : 24 × 0,60 = <b>14,40 €</b>. Nadia : 37 × 0,60 = <b>22,20 €</b> (ou 7,80 + 14,40 car 37 = 13 + 24).</p>' },
    { t: 'Les soldes', e: '<p>Une console coûte 250 €. Noa profite d’une remise de 40 %. Gabin, lui, bénéficie d’une première remise de 18 %, puis le nouveau prix est encore réduit de 22 %. Ont-ils payé le même prix ?</p>',
      c: '<p>Noa : 250 × 0,6 = <b>150 €</b>.</p><p>Gabin : 250 × 0,82 = 205 €, puis 205 × 0,78 = <b>159,90 €</b>.</p><p>Non : c’est Noa qui a payé le moins cher. (18 % puis 22 % ne font pas 40 %, car la deuxième remise s’applique à un prix déjà réduit.)</p>' },
    { t: 'La maquette', e: '<p>Un Airbus A380 mesure 73 m de long. Nathan trouve une maquette à l’échelle 1//140. Tiendra-t-elle sur son étagère de 50 cm de long ?</p>',
      c: '<p>73 m = 7 300 cm. 7 300 ÷ 140 ≈ 52,1 cm.</p><p>52,1 cm > 50 cm : <b>non</b>, la maquette est trop longue.</p>' },
    { t: 'Ratio et pourcentage', bonus: true, e: '<p>1) Léa et Sam se partagent 40 billes selon le ratio 3 : 5. Combien chacun reçoit-il ?<br>2) Roméo coupe son gâteau en 8 parts égales. Quel pourcentage du gâteau représente une part ?</p>',
      c: '<p>1) 3 + 5 = 8 parts ; 40 ÷ 8 = 5 billes par part. Léa : 3 × 5 = <b>15</b>, Sam : 5 × 5 = <b>25</b>.</p><p>2) 100 ÷ 8 = <b>12,5 %</b>.</p>' },
  ],
};

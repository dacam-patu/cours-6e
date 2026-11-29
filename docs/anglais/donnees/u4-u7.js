// Units 4 à 7 : Numbers, Days/months/seasons, The date, The time
LECONS.chapitres.u4 = {
  numero: 'Unit 4', titre: 'Numbers — les nombres',
  cours: `
<p class="ecoute">🔊 Touche un nombre pour l’entendre.</p>
<h3>1. Cardinal numbers — de 1 à 20</h3>
${EN.mots(['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'].map((n, i) => [n, String(i + 1)]))}
<h3>2. Les dizaines et les nombres jusqu’à 100</h3>
${EN.mots([['twenty', '20'], ['thirty', '30'], ['forty', '40'], ['fifty', '50'], ['sixty', '60'], ['seventy', '70'], ['eighty', '80'], ['ninety', '90'], ['one hundred', '100']])}
<div class="retenir"><p>Dizaine <b>+ trait d’union +</b> unité : 23 = <b>twenty-three</b>, 34 = <b>thirty-four</b>, 49 = <b>forty-nine</b>, 52 = <b>fifty-two</b>.</p></div>
<div class="attention"><p><b>Les pièges :</b> <b>forty</b> s’écrit sans u (mais four, fourteen). <b>-teen</b> (13 à 19) ≠ <b>-ty</b> (dizaines) : thir<b>teen</b> = 13, thir<b>ty</b> = 30. Attention à <b>fifteen</b> / <b>fifty</b> (pas « fiveteen ») et <b>eighteen</b> (un seul t).</p></div>

<h3>3. Ordinal numbers — les nombres ordinaux</h3>
<p>Ils servent à donner un rang (premier, deuxième…) et surtout à dire <b>la date</b>.</p>
${EN.mots([['1st', 'first', 'first'], ['2nd', 'second', 'second'], ['3rd', 'third', 'third'], ['4th', 'fourth', 'fourth'], ['5th', 'fifth', 'fifth'], ['6th', 'sixth', 'sixth'], ['7th', 'seventh', 'seventh'], ['8th', 'eighth', 'eighth'], ['9th', 'ninth', 'ninth'], ['10th', 'tenth', 'tenth'], ['11th', 'eleventh', 'eleventh'], ['12th', 'twelfth', 'twelfth'], ['13th', 'thirteenth', 'thirteenth'], ['15th', 'fifteenth', 'fifteenth'], ['19th', 'nineteenth', 'nineteenth'], ['20th', 'twentieth', 'twentieth'], ['21st', 'twenty-first', 'twenty-first'], ['22nd', 'twenty-second', 'twenty-second'], ['23rd', 'twenty-third', 'twenty-third'], ['30th', 'thirtieth', 'thirtieth'], ['31st', 'thirty-first', 'thirty-first'], ['55th', 'fifty-fifth', 'fifty-fifth'], ['60th', 'sixtieth', 'sixtieth']])}
<div class="retenir"><p><b>Règle :</b> on ajoute <b>-th</b> au nombre : six → six<b>th</b>, ten → ten<b>th</b>.</p>
<p><b>Trois exceptions :</b> 1st fir<b>st</b>, 2nd seco<b>nd</b>, 3rd thi<b>rd</b> (les deux petites lettres sont les deux dernières du mot).</p>
<p><b>Orthographe :</b> five → fi<b>f</b>th, eight → eigh<b>th</b>, nine → nin<b>th</b>, twelve → twel<b>f</b>th. Les dizaines : -ty → <b>-tieth</b> (twenty → twentieth).</p>
<p>Dans un nombre composé, seul le dernier mot change : 21st = twenty-<b>first</b>, 22nd = twenty-<b>second</b>, 55th = fifty-<b>fifth</b>.</p></div>`,
  memo: [
    '1 à 12 : one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve.',
    '13 à 19 : -teen (thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen). Dizaines : -ty (twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety).',
    'Nombres composés avec un trait d’union : twenty-three, forty-nine.',
    'Ordinaux : first (1st), second (2nd), third (3rd), puis -th : fourth, fifth, sixth, seventh, eighth, ninth, tenth, eleventh, twelfth.',
    'Orthographe : fifth, eighth, ninth, twelfth, twentieth, thirtieth.',
    '21st twenty-first, 22nd twenty-second, 23rd twenty-third, 30th thirtieth, 31st thirty-first.',
  ],
  competences: ['Écrire en lettres les nombres de 1 à 100', 'Ne pas confondre -teen et -ty', 'Écrire en lettres et en abrégé les nombres ordinaux', 'Connaître les orthographes pièges (forty, fifth, twelfth…)'],
  questions: [
    ["Comment écrit-on 13 ?", "thirteen", ["thirty", "threeteen", "thirten"], ""],
    ["Comment écrit-on 23 ?", "twenty-three", ["twenty three", "twoty-three", "thirty-two"], "Avec un trait d’union."],
    ["Comment écrit-on 52 ?", "fifty-two", ["fivety-two", "fifteen-two", "twenty-five"], ""],
    ["Comment écrit-on 17 ?", "seventeen", ["seventy", "seventen", "sevteen"], ""],
    ["Comment écrit-on 34 ?", "thirty-four", ["thirteen-four", "fourty-three", "thirty-for"], ""],
    ["Comment écrit-on 19 ?", "nineteen", ["ninety", "ninteen", "nineten"], ""],
    ["Comment écrit-on 12 ?", "twelve", ["twelf", "twenty", "tweleve"], ""],
    ["Comment écrit-on 49 ?", "forty-nine", ["fourty-nine", "forty-nin", "fourteen-nine"], "Forty s’écrit sans u."],
    ["Que vaut « fifty » ?", "50", ["15", "5", "55"], "-ty = dizaine ; fifteen = 15."],
    ["Que vaut « eighteen » ?", "18", ["80", "8", "88"], ""],
    ["Comment écrit-on 1st ?", "first", ["oneth", "firth", "fist"], ""],
    ["Comment écrit-on 12th ?", "twelfth", ["twelveth", "twelth", "twoth"], "Le v devient f."],
    ["Comment écrit-on 19th ?", "nineteenth", ["ninetieth", "ninteenth", "nineteeth"], ""],
    ["Comment écrit-on 55th ?", "fifty-fifth", ["fifty-fiveth", "fiftieth-fifth", "fifty-five"], "Seul le dernier mot devient ordinal."],
    ["Comment écrit-on 30th ?", "thirtieth", ["thirtyth", "thirteenth", "thirtith"], "-ty devient -tieth."],
    ["Comment écrit-on 22nd ?", "twenty-second", ["twenty-twoth", "twentieth-second", "twenty-secondth"], ""],
    ["Comment écrit-on 15th ?", "fifteenth", ["fiveteenth", "fiftieth", "fifteeth"], ""],
    ["Comment écrit-on 60th ?", "sixtieth", ["sixteenth", "sixtyth", "sixth"], ""],
    ["Quelle est l’abréviation de « third » ?", "3rd", ["3th", "3nd", "3st"], "Les deux dernières lettres du mot : thi-rd."],
    ["Quelle est l’abréviation de « twenty-first » ?", "21st", ["21th", "21nd", "21rd"], ""],
    ["Quel est l’intrus ?", "twenty-one", ["twentieth", "thirteenth", "fortieth"], "Twenty-one est un nombre cardinal, les trois autres sont des ordinaux."],
    ["Comment écrit-on 9th ?", "ninth", ["nineth", "nineteenth", "ninnth"], "Nine perd son e."],
  ],
  exercices: [
    { t: 'Écris les nombres en lettres (fiche « English exercises », I-a)', e: '<p>13 · 23 · 52 · 17 · 34 · 19 · 12 · 49</p>',
      c: '<p>13 : <b>thirteen</b> · 23 : <b>twenty-three</b> · 52 : <b>fifty-two</b> · 17 : <b>seventeen</b><br>34 : <b>thirty-four</b> · 19 : <b>nineteen</b> · 12 : <b>twelve</b> · 49 : <b>forty-nine</b></p>' },
    { t: 'Écris les ordinaux en lettres (fiche « English exercises », I-b)', e: '<p>1st · 12th · 19th · 55th · 30th · 22nd · 15th · 60th</p>',
      c: '<p>1st : <b>first</b> · 12th : <b>twelfth</b> · 19th : <b>nineteenth</b> · 55th : <b>fifty-fifth</b><br>30th : <b>thirtieth</b> · 22nd : <b>twenty-second</b> · 15th : <b>fifteenth</b> · 60th : <b>sixtieth</b></p>' },
    { t: 'Barre l’intrus (fiche « English exercises », V)', e: '<p>1) sun – cloud – giraffe – snow<br>2) blue – summer – red – black<br>3) July – Julie – March – October<br>4) fish – bird – pet – Thursday<br>5) twentieth – thirteen – forty – twenty-one</p>',
      c: '<p>1) <b>giraffe</b> (un animal, les autres parlent du temps qu’il fait).<br>2) <b>summer</b> (une saison, les autres sont des couleurs).<br>3) <b>Julie</b> (un prénom, les autres sont des mois).<br>4) <b>Thursday</b> (un jour, les autres sont des animaux).<br>5) <b>twentieth</b> (un nombre ordinal, les autres sont des cardinaux).</p>' },
  ],
};

LECONS.chapitres.u5 = {
  numero: 'Unit 5', titre: 'Days, months and seasons',
  cours: `
<p class="ecoute">🔊 Touche un mot pour l’entendre.</p>
<h3>1. The days of the week — les jours de la semaine</h3>
${EN.mots([['Monday', 'lundi'], ['Tuesday', 'mardi'], ['Wednesday', 'mercredi'], ['Thursday', 'jeudi'], ['Friday', 'vendredi'], ['Saturday', 'samedi'], ['Sunday', 'dimanche']])}
${EN.dialogue([['A', 'What day is it today?', 'Quel jour sommes-nous aujourd’hui ?'], ['B', 'Today is Monday.', 'Aujourd’hui, c’est lundi.'], ['A', 'What day is it tomorrow?', 'Quel jour serons-nous demain ?'], ['B', 'Tomorrow is Tuesday.', 'Demain, c’est mardi.'], ['A', 'What day was it yesterday?', 'Quel jour étions-nous hier ?'], ['B', 'Yesterday was Sunday.', 'Hier, c’était dimanche.']])}
<h3>2. The months of the year — les mois de l’année</h3>
${EN.mots([['January', 'janvier'], ['February', 'février'], ['March', 'mars'], ['April', 'avril'], ['May', 'mai'], ['June', 'juin'], ['July', 'juillet'], ['August', 'août'], ['September', 'septembre'], ['October', 'octobre'], ['November', 'novembre'], ['December', 'décembre']])}
<div class="attention"><p><b>Majuscule obligatoire</b> aux jours et aux mois en anglais : <b>M</b>onday, <b>J</b>anuary. Attention à l’orthographe de <b>Wednesday</b> (on prononce « wenz-day ») et de <b>February</b>.</p></div>
${EN.photo('days-months-table', 'Fiche du professeur : jours et mois mélangés')}
<h3>3. The seasons — les saisons</h3>
<div class="defile"><table><tr><th>🌸 spring<br><small>le printemps</small></th><th>☀️ summer<br><small>l’été</small></th><th>🍂 autumn<br><small>l’automne</small></th><th>❄️ winter<br><small>l’hiver</small></th></tr>
<tr><td>March<br>April<br>May</td><td>June<br>July<br>August</td><td>September<br>October<br>November</td><td>December<br>January<br>February</td></tr></table></div>
${EN.mots([['spring', 'le printemps'], ['summer', 'l’été'], ['autumn', 'l’automne'], ['winter', 'l’hiver']])}
${EN.dialogue([['A', 'What’s your favourite season?', 'Quelle est ta saison préférée ?'], ['B', 'My favourite season is summer.', 'Ma saison préférée est l’été.']])}
<p class="compteur">Les saisons sont rangées ici comme en Angleterre (hémisphère nord) : suis le classement donné par ton professeur s’il est différent.</p>
<h3>4. Halloween</h3>
<p>Halloween is on <b>October 31st</b>, in autumn.</p>
${EN.mots([['a witch', 'une sorcière'], ['a ghost', 'un fantôme'], ['a pumpkin', 'une citrouille'], ['a bat', 'une chauve-souris'], ['a spider', 'une araignée'], ['Trick or treat!', 'Des bonbons ou un sort !']])}
${EN.photo('halloween-dm', 'Tableau du professeur : consignes du DM sur Halloween', 420)}`,
  memo: [
    'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday — toujours avec une majuscule.',
    'January, February, March, April, May, June, July, August, September, October, November, December — toujours avec une majuscule.',
    'What day is it today? → Today is… / What day is it tomorrow? → Tomorrow is… / What day was it yesterday? → Yesterday was…',
    'Seasons : spring (March, April, May), summer (June, July, August), autumn (September, October, November), winter (December, January, February).',
    'What’s your favourite season? → My favourite season is…',
  ],
  competences: ['Écrire les sept jours dans l’ordre, avec la majuscule', 'Écrire les douze mois dans l’ordre', 'Dire quel jour on est, quel jour c’était hier et ce sera demain', 'Nommer les saisons et leurs mois', 'Dire sa saison préférée'],
  questions: [
    ["Quel jour vient après Monday ?", "Tuesday", ["Thursday", "Wednesday", "Sunday"], ""],
    ["Quel jour vient après Wednesday ?", "Thursday", ["Tuesday", "Friday", "Saturday"], ""],
    ["Complète : Monday, …, Wednesday, …, Friday.", "Tuesday – Thursday", ["Thursday – Tuesday", "Sunday – Saturday", "Tuesday – Saturday"], "Exercice de la fiche."],
    ["Complète : Thursday, …, Saturday, …", "Friday – Sunday", ["Wednesday – Sunday", "Friday – Monday", "Sunday – Friday"], ""],
    ["Complète : December, …, February, …, April.", "January – March", ["November – March", "January – May", "March – January"], ""],
    ["Quelle est la bonne orthographe de « mercredi » ?", "Wednesday", ["Wenesday", "Wednsday", "wednesday"], "Avec un d muet et une majuscule."],
    ["Que veut dire « Thursday » ?", "jeudi", ["mardi", "mercredi", "vendredi"], "Tuesday = mardi, Thursday = jeudi."],
    ["Today is Friday. What day is it tomorrow?", "Saturday", ["Thursday", "Sunday", "Monday"], "Tomorrow = demain."],
    ["Today is Monday. What day was it yesterday?", "Sunday", ["Tuesday", "Saturday", "Friday"], "Yesterday = hier."],
    ["Lequel de ces mots est un mois ?", "August", ["Sunday", "autumn", "Thursday"], ""],
    ["Lequel de ces mots est un jour ?", "Saturday", ["September", "summer", "July"], ""],
    ["Quel est le deuxième mois de l’année ?", "February", ["January", "March", "April"], ""],
    ["Quel mois vient juste avant September ?", "August", ["October", "July", "June"], ""],
    ["Quels sont les mois de « winter » ?", "December, January, February", ["June, July, August", "March, April, May", "September, October, November"], ""],
    ["Quels sont les mois de « spring » ?", "March, April, May", ["December, January, February", "June, July, August", "September, October, November"], ""],
    ["Que veut dire « autumn » ?", "l’automne", ["l’été", "l’hiver", "août"], ""],
    ["En quelle saison est le mois de July ?", "summer", ["spring", "winter", "autumn"], ""],
    ["Comment répond-on à « What’s your favourite season? »", "My favourite season is spring.", ["It’s Monday.", "I’m fine, thanks.", "It’s in March."], ""],
    ["Quelle phrase est écrite correctement ?", "Today is Monday.", ["Today is monday.", "today is Monday.", "Today is Mondays."], "Majuscule aux jours."],
    ["When is Halloween?", "On October 31st", ["On December 25th", "On January 1st", "On October 1st"], ""],
    ["Que veut dire « a pumpkin » ?", "une citrouille", ["un fantôme", "une sorcière", "une araignée"], ""],
  ],
  exercices: [
    { t: 'Days of the week and months of the year (fiche du professeur)', e: EN.photo('days-months-table', 'Tableau de jours et de mois mélangés') + '<p>1) Quels mots du tableau sont des jours (à colorier en jaune) ? Lesquels sont des mois (en rouge) ?<br>2) Write the days of the week in the correct order.<br>3) Write the months of the year in the correct order.<br>4) Complete the lists logically: Monday, …, Wednesday, …, Friday. / Thursday, …, Saturday, … / December, …, February, …, April.</p>',
      c: '<p>1) <b>Days:</b> Sunday, Saturday, Thursday, Tuesday, Friday, Wednesday, Monday. <b>Months:</b> July, April, January, October, August, June, December, May, March, September, February, November.</p><p>2) Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.</p><p>3) 1. January 2. February 3. March 4. April 5. May 6. June 7. July 8. August 9. September 10. October 11. November 12. December</p><p>4) Monday, <b>Tuesday</b>, Wednesday, <b>Thursday</b>, Friday. / Thursday, <b>Friday</b>, Saturday, <b>Sunday</b>. / December, <b>January</b>, February, <b>March</b>, April.</p>' },
    { t: 'Today, tomorrow, yesterday', e: '<p>Réponds avec des phrases complètes, pour le jour où tu fais l’exercice.</p><p>1) What day is it today?<br>2) What day is it tomorrow?<br>3) What day was it yesterday?</p>',
      c: '<p>Exemple si nous sommes mardi :<br>1) Today is <b>Tuesday</b>.<br>2) Tomorrow is <b>Wednesday</b>.<br>3) Yesterday was <b>Monday</b>.</p>' },
    { t: 'Les mois de chaque saison (fiche « English exercises », III)', e: '<p>Écris les mois de l’année qui correspondent à la saison : WINTER, AUTUMN, SUMMER, SPRING.</p>',
      c: '<p><b>WINTER:</b> December, January, February.<br><b>AUTUMN:</b> September, October, November.<br><b>SUMMER:</b> June, July, August.<br><b>SPRING:</b> March, April, May.</p>' },
  ],
};

LECONS.chapitres.u6 = {
  numero: 'Unit 6', titre: 'What’s the date? — la date et l’anniversaire',
  cours: `
<p class="ecoute">🔊 Touche une phrase pour l’entendre.</p>
<h3>1. Écrire la date</h3>
${EN.photo('date-regle', 'Fiche du professeur : What’s the date?')}
<div class="def"><ol>
<li>On commence par écrire <b>le jour de la semaine</b>, avec une majuscule et suivi d’une <b>virgule</b>.</li>
<li>Puis on écrit <b>le mois</b>, aussi avec une majuscule.</li>
<li>Enfin, on écrit <b>le nombre ordinal</b>, en chiffres : 7th (the seventh).</li>
</ol><p style="font-size:1.2em"><b>Monday, September 7th 2026</b></p></div>
<div class="attention"><p><b>Attention :</b></p><p>On <b>écrit</b> : Monday, September 7th 2026</p><p>Mais on <b>dit</b> : ${EN.phrase('Monday, September the seventh')}</p><p>À l’oral, n’oublie pas d’ajouter <b>the</b> devant le nombre ordinal !</p></div>
${EN.dialogue([['A', 'What’s the date today?', 'Quelle est la date aujourd’hui ?'], ['B', 'Today is Thursday, November the twenty-sixth.', 'On écrit : Thursday, November 26th.']])}
<h3>2. Les terminaisons</h3>
<div class="defile"><table><tr><th>-st</th><th>-nd</th><th>-rd</th><th>-th</th></tr><tr><td>1st, 21st, 31st</td><td>2nd, 22nd</td><td>3rd, 23rd</td><td>tous les autres : 4th, 5th… 11th, 12th, 13th… 30th</td></tr></table></div>
<p>Attention : 11th, 12th et 13th prennent <b>-th</b> (eleventh, twelfth, thirteenth).</p>
<h3>3. When is your birthday?</h3>
${EN.dialogue([['A', 'When is your birthday?', 'Quand est ton anniversaire ?'], ['B', 'My birthday is on June 4th.', 'On dit : « on June the fourth ».'], ['A', 'How old are you?', 'Quel âge as-tu ?'], ['B', 'I’m eleven.', 'J’ai onze ans.']])}
<div class="retenir"><p>On emploie <b>on</b> devant une date : My birthday is <b>on</b> June 4th.</p><p>Pour l’âge, on utilise <b>to be</b> : I<b>’m</b> eleven (et jamais « I have »).</p></div>
<h3>4. Se présenter : les questions</h3>
${EN.mots([['What’s your name?', 'My name is Alexandre.'], ['How old are you?', 'I’m eleven.'], ['When is your birthday?', 'My birthday is on…'], ['Where do you live?', 'I live in…'], ['What’s your favourite season?', 'My favourite season is…'], ['What’s the date today?', 'Today is…']], 'larges')}`,
  memo: [
    'Écrire la date : jour (majuscule) + virgule + mois (majuscule) + nombre ordinal en chiffres. Monday, September 7th 2026.',
    'Dire la date : Monday, September the seventh. On ajoute « the » à l’oral.',
    '-st : 1st, 21st, 31st · -nd : 2nd, 22nd · -rd : 3rd, 23rd · -th pour tous les autres (11th, 12th, 13th aussi).',
    'When is your birthday? → My birthday is on June 4th.',
    'How old are you? → I’m eleven. (to be, pas to have)',
    'What’s your name? My name is… / Where do you live? I live in… / What’s the date today? Today is…',
  ],
  competences: ['Écrire la date complète en anglais', 'Dire la date à voix haute, avec « the »', 'Choisir la bonne terminaison : st, nd, rd, th', 'Demander et dire sa date d’anniversaire', 'Répondre aux questions pour se présenter'],
  questions: [
    ["Quelle date est écrite correctement ?", "Monday, September 7th 2026", ["monday, september 7th 2026", "Monday 7 September, 2026", "Monday September, 7th 2026"], "Jour, virgule, mois, nombre ordinal."],
    ["Comment DIT-on « September 7th » ?", "September the seventh", ["September seven", "September the seven", "the September seventh"], "À l’oral, on ajoute the."],
    ["Quelle est la bonne terminaison ? 21…", "21st", ["21th", "21nd", "21rd"], "Twenty-first."],
    ["Quelle est la bonne terminaison ? 12…", "12th", ["12nd", "12st", "12rd"], "Twelfth : 11, 12 et 13 prennent -th."],
    ["Quelle est la bonne terminaison ? 23…", "23rd", ["23th", "23nd", "23st"], "Twenty-third."],
    ["Quelle est la bonne terminaison ? 2…", "2nd", ["2th", "2st", "2rd"], "Second."],
    ["Quelle est la bonne terminaison ? 30…", "30th", ["30st", "30rd", "30nd"], "Thirtieth."],
    ["Quelle est la bonne terminaison ? 8…", "8th", ["8st", "8nd", "8rd"], "Eighth."],
    ["Traduis : « lundi 2 juin 2012 ».", "Monday, June 2nd 2012", ["Monday, July 2nd 2012", "Monday, June 2th 2012", "Tuesday, June 2nd 2012"], "Juin = June, juillet = July."],
    ["Traduis : « jeudi 22 septembre 2014 ».", "Thursday, September 22nd 2014", ["Tuesday, September 22nd 2014", "Thursday, September 22th 2014", "Thursday, September 22st 2014"], "Jeudi = Thursday."],
    ["Traduis : « dimanche 13 octobre 2010 ».", "Sunday, October 13th 2010", ["Sunday, October 13rd 2010", "Saturday, October 13th 2010", "Sunday, October 30th 2010"], "13th = thirteenth."],
    ["Que veut dire « When is your birthday? »", "Quand est ton anniversaire ?", ["Quel âge as-tu ?", "Où habites-tu ?", "Quelle est la date ?"], ""],
    ["Complète : « My birthday is … June 4th. »", "on", ["in", "at", "the"], "On + une date."],
    ["Comment répond-on à « How old are you? »", "I’m eleven.", ["I have eleven.", "I’m fine.", "I live in France."], "On utilise to be pour l’âge."],
    ["Comment répond-on à « Where do you live? »", "I live in France.", ["I’m eleven.", "My name is Tom.", "It’s Monday."], ""],
    ["Comment répond-on à « What’s your name? »", "My name is Alexandre.", ["I’m fine, thanks.", "I live in Paris.", "I’m eleven."], ""],
    ["Quelle question demande la date ?", "What’s the date today?", ["What day is it today?", "What time is it?", "When is your birthday?"], "What day is it? demande seulement le jour."],
    ["Comment dit-on « 3rd » ?", "the third", ["the three", "the threeth", "the thirteenth"], ""],
    ["Que faut-il mettre après le jour de la semaine quand on écrit la date ?", "Une virgule", ["Un point", "Rien", "Le mot the"], ""],
  ],
  exercices: [
    { t: 'What’s the date? (fiche du professeur)', e: EN.photo('date-calendriers', 'Fiche : nombres ordinaux et calendriers') + '<p>a) Écris les nombres ordinaux correspondants. N’oublie pas d’ajouter <b>the</b> devant le nombre ordinal ! 12th · 21st · 30th · 15th · 2nd · 23rd · 8th<br>b) Écris les dates entourées sur les calendriers.</p>',
      c: '<p>a) <b>the twelfth</b> · <b>the twenty-first</b> · <b>the thirtieth</b> · <b>the fifteenth</b> · <b>the second</b> · <b>the twenty-third</b> · <b>the eighth</b></p><p>b) Méthode : pour chaque date entourée, lis le jour en haut de la colonne, puis écris jour + virgule + mois + nombre ordinal. Exemples sur le calendrier ① (April 2025) : le 3 est dans la colonne Tues → <b>Tuesday, April 3rd 2025</b> ; le 7 est dans la colonne Sat → <b>Saturday, April 7th 2025</b>.</p><p class="compteur">Les calendriers de la fiche sont difficiles à lire sur la photocopie : vérifie les autres dates avec la correction faite en classe.</p>' },
    { t: 'Écris les dates en toutes lettres (fiche « English exercises », IV)', e: '<p>1) Lundi 2 juin 2012<br>2) Jeudi 22 septembre 2014<br>3) Dimanche 13 octobre 2010</p>',
      c: '<p>1) <b>Monday, June 2nd 2012</b> — on dit : Monday, June the second.<br>2) <b>Thursday, September 22nd 2014</b> — on dit : Thursday, September the twenty-second.<br>3) <b>Sunday, October 13th 2010</b> — on dit : Sunday, October the thirteenth.</p>' },
    { t: 'When is your birthday? (fiche du professeur)', e: EN.photo('date-birthday', 'My birthday is on June 4th — agenda : Mon 30 Kevin, Tue 1 Lucy, Fri 4 Julia, Sun 6 Sam', 520) + '<p>Regarde l’agenda du mois d’avril et écris une phrase pour chaque enfant, sur le modèle : <i>My birthday is on June 4th.</i></p>',
      c: '<p><b>Lucy:</b> My birthday is on April 1st.<br><b>Julia:</b> My birthday is on April 4th.<br><b>Kevin:</b> My birthday is on March 30th. (le lundi 30 est le dernier lundi de mars, juste avant le mardi 1er avril)<br><b>Sam:</b> My birthday is on April 6th.</p><p class="compteur">Correction proposée par le site : compare avec celle faite en classe, surtout pour Kevin.</p>' },
    { t: 'Réponds avec des phrases complètes (fiche « English exercises », VI)', e: '<p>1) What’s your name?<br>2) How old are you?<br>3) When is your birthday?<br>4) Where do you live?<br>5) What’s your favourite season?<br>6) What’s the date today?</p>',
      c: '<p>Exemples à adapter :<br>1) <b>My name is</b> Alexandre.<br>2) <b>I’m</b> eleven.<br>3) <b>My birthday is on</b> May 12th.<br>4) <b>I live in</b> (ta ville).<br>5) <b>My favourite season is</b> summer.<br>6) <b>Today is</b> Sunday, November 29th 2026.</p>' },
  ],
};

LECONS.chapitres.u7 = {
  numero: 'Unit 7', titre: 'What time is it? — l’heure digitale',
  cours: `
<p class="ecoute">🔊 Touche une heure pour l’entendre.</p>
<h3>1. Demander l’heure</h3>
${EN.dialogue([['A', 'What time is it?', 'Quelle heure est-il ?'], ['B', 'It’s eight o’clock.', 'Il est huit heures.']])}
<h3>2. Lire l’heure digitale</h3>
<div class="def"><p>On lit simplement <b>l’heure</b>, puis <b>les minutes</b>.</p>
<p>Heure pile : on ajoute <b>o’clock</b>.</p>
<p>Minutes de 01 à 09 : le zéro se dit <b>« oh »</b>.</p></div>
<div class="defile"><table>
<tr><td>${EN.heure('8:00')}</td><td>It’s ${EN.phrase('eight o’clock')}</td></tr>
<tr><td>${EN.heure('7:15')}</td><td>It’s ${EN.phrase('seven fifteen')}</td></tr>
<tr><td>${EN.heure('9:30')}</td><td>It’s ${EN.phrase('nine thirty')}</td></tr>
<tr><td>${EN.heure('10:45')}</td><td>It’s ${EN.phrase('ten forty-five')}</td></tr>
<tr><td>${EN.heure('6:05')}</td><td>It’s ${EN.phrase('six oh five')}</td></tr>
<tr><td>${EN.heure('12:20')}</td><td>It’s ${EN.phrase('twelve twenty')}</td></tr>
</table></div>
<h3>3. a.m. et p.m.</h3>
<div class="retenir"><p>Les Anglais comptent les heures de 1 à 12, deux fois par jour.</p>
<p><b>a.m.</b> = le matin (de minuit à midi) · <b>p.m.</b> = l’après-midi et le soir (de midi à minuit).</p>
<p>${EN.heure('16:00')} = ${EN.phrase('four p.m.', 'quatre heures de l’après-midi')} · ${EN.heure('20:00')} = ${EN.phrase('eight p.m.', 'huit heures du soir')} · ${EN.heure('07:30')} = ${EN.phrase('seven thirty a.m.')}</p></div>
${EN.mots([['midday', 'midi'], ['midnight', 'minuit'], ['in the morning', 'le matin'], ['in the afternoon', 'l’après-midi'], ['in the evening', 'le soir'], ['at night', 'la nuit']])}
<p class="compteur">Cette leçon reprend « l’heure digitale » du cahier de texte, sans fiche du professeur : vérifie avec la trace écrite de ton cahier.</p>`,
  memo: [
    'What time is it? → It’s…',
    'Heure digitale : on dit l’heure puis les minutes. 7:15 = seven fifteen, 9:30 = nine thirty, 10:45 = ten forty-five.',
    'Heure pile : o’clock. 8:00 = eight o’clock.',
    'Minutes de 01 à 09 : « oh ». 6:05 = six oh five.',
    'a.m. = le matin, p.m. = l’après-midi et le soir. 16:00 = four p.m.',
  ],
  competences: ['Demander l’heure', 'Lire une heure digitale à voix haute', 'Utiliser o’clock pour les heures pile', 'Utiliser a.m. et p.m.'],
  questions: [
    [EN.heure('8:00') + "<h3>What time is it?</h3>", "It’s eight o’clock.", ["It’s eight zero.", "It’s eighteen.", "It’s eight hundred."], ""],
    [EN.heure('7:15') + "<h3>What time is it?</h3>", "It’s seven fifteen.", ["It’s seven fifty.", "It’s fifteen seven.", "It’s seven five."], "Fifteen = 15, fifty = 50."],
    [EN.heure('9:30') + "<h3>What time is it?</h3>", "It’s nine thirty.", ["It’s nine thirteen.", "It’s thirty nine.", "It’s nine o’clock."], "Thirty = 30, thirteen = 13."],
    [EN.heure('10:45') + "<h3>What time is it?</h3>", "It’s ten forty-five.", ["It’s ten fourteen-five.", "It’s ten fifty-four.", "It’s forty-five ten."], ""],
    [EN.heure('6:05') + "<h3>What time is it?</h3>", "It’s six oh five.", ["It’s six fifty.", "It’s six five o’clock.", "It’s sixty-five."], "Le zéro des minutes se dit « oh »."],
    [EN.heure('12:20') + "<h3>What time is it?</h3>", "It’s twelve twenty.", ["It’s twenty twelve.", "It’s two twenty.", "It’s twelve twelve."], ""],
    [EN.heure('3:50') + "<h3>What time is it?</h3>", "It’s three fifty.", ["It’s three fifteen.", "It’s thirteen fifty.", "It’s three five."], ""],
    [EN.heure('11:00') + "<h3>What time is it?</h3>", "It’s eleven o’clock.", ["It’s twelve o’clock.", "It’s eleven oh oh.", "It’s one one o’clock."], ""],
    ["Comment demande-t-on l’heure ?", "What time is it?", ["What day is it?", "What’s the date?", "How old are you?"], ""],
    ["Que veut dire « o’clock » ?", "… heures pile", ["et demie", "et quart", "du matin"], ""],
    ["Que veut dire « a.m. » ?", "Le matin (de minuit à midi)", ["L’après-midi et le soir", "À minuit seulement", "À midi seulement"], ""],
    ["Comment dit-on 16:00 ?", "four p.m.", ["four a.m.", "sixteen p.m.", "six p.m."], "16 − 12 = 4, et c’est l’après-midi."],
    ["Comment dit-on 20:00 ?", "eight p.m.", ["eight a.m.", "ten p.m.", "twenty a.m."], ""],
    ["Quelle heure est « seven thirty a.m. » ?", "7 h 30 du matin", ["19 h 30", "7 h 13", "17 h 30"], ""],
    ["Que veut dire « midnight » ?", "minuit", ["midi", "la mi-journée", "la nuit dernière"], ""],
    ["Que veut dire « in the afternoon » ?", "l’après-midi", ["le matin", "le soir", "la nuit"], ""],
  ],
  exercices: [
    { t: 'What time is it?', e: '<p>Écris l’heure en toutes lettres, avec une phrase complète.</p><p>1) 5:00 · 2) 8:10 · 3) 2:30 · 4) 11:45 · 5) 4:05 · 6) 9:55</p>',
      c: '<p>1) It’s <b>five o’clock</b>.<br>2) It’s <b>eight ten</b>.<br>3) It’s <b>two thirty</b>.<br>4) It’s <b>eleven forty-five</b>.<br>5) It’s <b>four oh five</b>.<br>6) It’s <b>nine fifty-five</b>.</p>' },
    { t: 'a.m. ou p.m. ?', e: '<p>Écris ces heures à l’anglaise, avec a.m. ou p.m. : 07:00 · 13:00 · 18:30 · 22:15 · 10:20</p>',
      c: '<p>07:00 → <b>seven a.m.</b> · 13:00 → <b>one p.m.</b> · 18:30 → <b>six thirty p.m.</b> · 22:15 → <b>ten fifteen p.m.</b> · 10:20 → <b>ten twenty a.m.</b></p>' },
  ],
};

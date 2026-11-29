// Units 8 à 10 : The weather, The classroom, The United Kingdom
LECONS.chapitres.u8 = {
  numero: 'Unit 8', titre: 'What’s the weather like? — la météo',
  cours: `
<p class="ecoute">🔊 Touche une phrase pour l’entendre.</p>
<h3>1. La question</h3>
${EN.dialogue([['A', 'What’s the weather like today?', 'Quel temps fait-il aujourd’hui ?'], ['B', 'It’s sunny and hot.', 'Il y a du soleil et il fait chaud.']])}
<h3>2. Les adjectifs du temps</h3>
${EN.mots([['It’s sunny.', '☀️ Il y a du soleil.'], ['It’s cloudy.', '☁️ C’est nuageux.'], ['It’s rainy.', '🌧️ Il pleut.'], ['It’s windy.', '💨 Il y a du vent.'], ['It’s snowy.', '❄️ Il neige.'], ['It’s foggy.', '🌫️ Il y a du brouillard.'], ['It’s stormy.', '⛈️ Il y a de l’orage.'], ['It’s hot.', '🥵 Il fait très chaud.'], ['It’s warm.', '🙂 Il fait bon.'], ['It’s cold.', '🥶 Il fait froid.']], 'larges')}
<div class="retenir"><p>On forme souvent l’adjectif avec le <b>nom + y</b> : sun → sun<b>ny</b>, cloud → cloud<b>y</b>, rain → rain<b>y</b>, wind → wind<b>y</b>, snow → snow<b>y</b>, fog → fog<b>gy</b>, storm → storm<b>y</b>.</p>
<p>On commence toujours la réponse par <b>It’s</b> (It is).</p></div>
<h3>3. Le temps et les saisons</h3>
<div class="defile"><table><tr><th>🌸 In spring</th><th>☀️ In summer</th><th>🍂 In autumn</th><th>❄️ In winter</th></tr>
<tr><td>it’s warm and rainy.</td><td>it’s hot and sunny.</td><td>it’s windy and cloudy.</td><td>it’s cold and snowy.</td></tr></table></div>
<p>On emploie <b>in</b> devant une saison : <b>in</b> winter, <b>in</b> summer.</p>
<p class="compteur">Leçon construite à partir du cahier de texte (« What’s the weather like? », adjectifs sur le temps), sans fiche du professeur : complète avec le lexique de ton cahier.</p>`,
  memo: [
    'What’s the weather like (today)? → It’s sunny. / It’s cold and rainy.',
    'sunny, cloudy, rainy, windy, snowy, foggy, stormy — hot, warm, cold.',
    'Nom + y = adjectif : sun → sunny, rain → rainy, fog → foggy.',
    'In spring, in summer, in autumn, in winter.',
  ],
  competences: ['Demander le temps qu’il fait', 'Décrire le temps avec It’s + adjectif', 'Associer un temps à une saison'],
  questions: [
    ["Comment demande-t-on « Quel temps fait-il ? »", "What’s the weather like?", ["What time is it?", "How is the time?", "What’s the date?"], ""],
    ["☀️ What’s the weather like?", "It’s sunny.", ["It’s snowy.", "It’s cloudy.", "It’s foggy."], ""],
    ["🌧️ What’s the weather like?", "It’s rainy.", ["It’s windy.", "It’s sunny.", "It’s hot."], ""],
    ["❄️ What’s the weather like?", "It’s snowy.", ["It’s stormy.", "It’s rainy.", "It’s warm."], ""],
    ["💨 What’s the weather like?", "It’s windy.", ["It’s cloudy.", "It’s foggy.", "It’s sunny."], ""],
    ["☁️ What’s the weather like?", "It’s cloudy.", ["It’s cold.", "It’s windy.", "It’s snowy."], ""],
    ["Que veut dire « It’s foggy » ?", "Il y a du brouillard.", ["Il y a de l’orage.", "Il fait froid.", "Il y a du vent."], ""],
    ["Que veut dire « It’s cold » ?", "Il fait froid.", ["Il fait chaud.", "Il fait bon.", "C’est nuageux."], ""],
    ["Quel est le contraire de « hot » ?", "cold", ["warm", "sunny", "windy"], ""],
    ["Quel adjectif vient du mot « sun » ?", "sunny", ["suny", "sunning", "sunly"], "On double le n."],
    ["Quel adjectif vient du mot « rain » ?", "rainy", ["rainny", "rainly", "rained"], ""],
    ["Complète : « … winter, it’s cold. »", "In", ["On", "At", "The"], "In + saison."],
    ["Quel temps fait-il le plus souvent « in summer » ?", "It’s hot and sunny.", ["It’s cold and snowy.", "It’s foggy and cold.", "It’s snowy and windy."], ""],
    ["Que veut dire « It’s stormy » ?", "Il y a de l’orage.", ["Il y a du soleil.", "Il neige.", "Il fait bon."], ""],
    ["Quelle phrase est correcte ?", "It’s windy today.", ["It windy today.", "Is windy today.", "It’s wind today."], "It’s + adjectif."],
    ["Quel est l’intrus ?", "giraffe", ["sun", "cloud", "snow"], "Exercice de la fiche : les trois autres parlent du temps."],
  ],
  exercices: [
    { t: 'The weather today', e: '<p>Regarde par la fenêtre et réponds par deux phrases : <i>What’s the weather like today?</i> Puis écris le temps qu’il fait d’habitude pour chaque saison là où tu habites.</p>',
      c: '<p>Exemple : <b>Today, it’s cloudy and windy. It’s cold.</b></p><p>In spring, it’s warm. In summer, it’s hot and sunny. In autumn, it’s rainy and windy. In winter, it’s cold.</p>' },
    { t: 'Du nom à l’adjectif', e: '<p>Transforme le nom en adjectif et fais une phrase : sun · cloud · rain · wind · snow · fog · storm.</p>',
      c: '<p>It’s <b>sunny</b>. It’s <b>cloudy</b>. It’s <b>rainy</b>. It’s <b>windy</b>. It’s <b>snowy</b>. It’s <b>foggy</b>. It’s <b>stormy</b>.</p>' },
  ],
};

LECONS.chapitres.u9 = {
  numero: 'Unit 9', titre: 'The classroom — la classe',
  cours: `
<p class="ecoute">🔊 Touche un mot pour l’entendre.</p>
<h3>1. The classroom</h3>
${EN.mots([['the board', 'le tableau'], ['a desk', 'un bureau, une table'], ['a chair', 'une chaise'], ['the door', 'la porte'], ['the window', 'la fenêtre'], ['the teacher', 'le professeur'], ['a pupil', 'un(e) élève'], ['a computer', 'un ordinateur'], ['a clock', 'une horloge'], ['a map', 'une carte'], ['a poster', 'une affiche'], ['the bin', 'la poubelle']])}
<h3>2. My school things — mes affaires</h3>
${EN.mots([['a schoolbag', 'un cartable'], ['a pencil case', 'une trousse'], ['a pen', 'un stylo'], ['a pencil', 'un crayon à papier'], ['a rubber', 'une gomme'], ['a ruler', 'une règle'], ['a pencil sharpener', 'un taille-crayon'], ['a glue stick', 'un tube de colle'], ['scissors', 'des ciseaux'], ['a book', 'un livre'], ['an exercise book', 'un cahier'], ['a felt-tip pen', 'un feutre']])}
<div class="retenir"><p><b>a</b> devant une consonne : <b>a</b> pen, <b>a</b> ruler. <b>an</b> devant une voyelle : <b>an</b> exercise book, <b>an</b> orange pen.</p>
<p>${EN.phrase('What’s this?', 'Qu’est-ce que c’est ?')} → ${EN.phrase('It’s a ruler.')}</p>
<p>${EN.phrase('What’s in your pencil case?', 'Qu’y a-t-il dans ta trousse ?')} → ${EN.phrase('I’ve got a pen and two pencils.', 'J’ai un stylo et deux crayons.')}</p></div>
<h3>3. Classroom English — l’anglais de la classe</h3>
<p><b>Le professeur dit :</b></p>
${EN.mots([['Sit down, please.', 'Asseyez-vous.'], ['Stand up.', 'Levez-vous.'], ['Open your books.', 'Ouvrez vos livres.'], ['Close your books.', 'Fermez vos livres.'], ['Listen!', 'Écoutez !'], ['Repeat.', 'Répétez.'], ['Be quiet, please.', 'Silence, s’il vous plaît.'], ['Raise your hand.', 'Levez la main.'], ['Take your pen.', 'Prenez votre stylo.'], ['Work in pairs.', 'Travaillez à deux.']], 'larges')}
<p><b>L’élève dit :</b></p>
${EN.mots([['Can you repeat, please?', 'Pouvez-vous répéter ?'], ['I don’t understand.', 'Je ne comprends pas.'], ['I don’t know.', 'Je ne sais pas.'], ['How do you say “gomme” in English?', 'Comment dit-on « gomme » en anglais ?'], ['Can I go to the toilet, please?', 'Puis-je aller aux toilettes ?'], ['Sorry, I’m late.', 'Désolé, je suis en retard.'], ['Here you are.', 'Tiens / Tenez.'], ['Thank you.', 'Merci.']], 'larges')}
<h3>4. WH- questions</h3>
<div class="def"><p><b>Who</b> = qui · <b>Where</b> = où · <b>What</b> = quoi, quel · <b>When</b> = quand</p></div>
${EN.mots([['Who is your teacher?', 'Qui est ton professeur ?'], ['Where is my pen?', 'Où est mon stylo ?'], ['What is it?', 'Qu’est-ce que c’est ?'], ['When is your birthday?', 'Quand est ton anniversaire ?']], 'larges')}
<p class="compteur">Leçon construite à partir du cahier de texte (THE CLASSROOM, MY SCHOOL THINGS, Classroom English, WH- questions), sans les fiches du professeur : complète avec ton cahier.</p>`,
  memo: [
    'Classroom : the board, a desk, a chair, the door, the window, the teacher, a pupil, a clock, a map.',
    'School things : a schoolbag, a pencil case, a pen, a pencil, a rubber, a ruler, a pencil sharpener, a glue stick, scissors, a book, an exercise book.',
    'a + consonne (a pen), an + voyelle (an exercise book).',
    'What’s this? → It’s a ruler. / I’ve got a pen.',
    'Classroom English : Sit down. Stand up. Open / Close your books. Listen. Repeat. Be quiet. Raise your hand.',
    'Can you repeat, please? I don’t understand. I don’t know. Sorry, I’m late.',
    'Who = qui, Where = où, What = quoi / quel, When = quand.',
  ],
  competences: ['Nommer les objets de la classe', 'Nommer mes affaires scolaires', 'Choisir entre a et an', 'Comprendre les consignes du professeur', 'Demander de l’aide en anglais', 'Choisir le bon mot interrogatif'],
  questions: [
    ["Comment dit-on « une gomme » ?", "a rubber", ["a ruler", "a pencil", "a glue stick"], "A ruler = une règle."],
    ["Comment dit-on « une règle » ?", "a ruler", ["a rubber", "a pen", "a desk"], ""],
    ["Que veut dire « a pencil case » ?", "une trousse", ["un crayon", "un cartable", "un taille-crayon"], ""],
    ["Que veut dire « a schoolbag » ?", "un cartable", ["une école", "une trousse", "un cahier"], ""],
    ["Comment dit-on « un cahier » ?", "an exercise book", ["a book", "a notebook case", "an exercise"], ""],
    ["Que veut dire « the board » ?", "le tableau", ["le bureau", "la porte", "la planche à dessin"], ""],
    ["Comment dit-on « la fenêtre » ?", "the window", ["the door", "the wall", "the board"], ""],
    ["Complète : « It’s … exercise book. »", "an", ["a", "the a", "one a"], "An devant une voyelle."],
    ["Complète : « It’s … pencil sharpener. »", "a", ["an", "some", "two"], ""],
    ["Que veut dire « Sit down, please » ?", "Asseyez-vous, s’il vous plaît", ["Levez-vous", "Taisez-vous", "Sortez"], ""],
    ["Que veut dire « Raise your hand » ?", "Levez la main", ["Lavez-vous les mains", "Prenez votre stylo", "Levez-vous"], ""],
    ["Que veut dire « Be quiet, please » ?", "Silence, s’il vous plaît", ["Soyez rapides", "Asseyez-vous", "Répétez"], ""],
    ["Tu n’as pas compris. Que dis-tu ?", "I don’t understand.", ["I don’t know.", "Here you are.", "Sorry, I’m late."], "I don’t know = je ne sais pas."],
    ["Tu veux que le professeur répète. Que dis-tu ?", "Can you repeat, please?", ["Can I go to the toilet, please?", "How are you?", "Open your books."], ""],
    ["Tu arrives en retard. Que dis-tu ?", "Sorry, I’m late.", ["Sorry, I’m tired.", "I don’t know.", "See you later!"], ""],
    ["Complète : « … is my pen? — It’s in your pencil case. »", "Where", ["Who", "When", "What"], "La réponse donne un lieu."],
    ["Complète : « … is your teacher? — It’s Mrs Smith. »", "Who", ["Where", "What", "When"], "La réponse donne une personne."],
    ["Complète : « … is your birthday? — It’s on May 3rd. »", "When", ["Who", "Where", "What"], "La réponse donne une date."],
    ["Complète : « … is it? — It’s a ruler. »", "What", ["Who", "Where", "When"], "La réponse donne une chose."],
    ["Que veut dire « Work in pairs » ?", "Travaillez à deux", ["Travaillez en silence", "Travaillez seuls", "Rangez vos affaires"], "Pair work."],
  ],
  exercices: [
    { t: 'What’s in your pencil case?', e: '<p>Ouvre ta trousse et écris en anglais tout ce qu’elle contient, avec la couleur de chaque objet. Commence par : <i>In my pencil case, I’ve got…</i></p>',
      c: '<p>Exemple : <b>In my pencil case, I’ve got a blue pen, a red pen, two pencils, a white rubber, a green ruler, a glue stick and scissors.</b></p><p>Rappel : la couleur se place avant le nom et ne prend pas de s.</p>' },
    { t: 'WH- questions', e: '<p>Complète avec Who, Where, What ou When.</p><p>1) … is your name?<br>2) … do you live?<br>3) … is your best friend?<br>4) … is Halloween?<br>5) … colour is your schoolbag?<br>6) … is the teacher? — In the classroom.</p>',
      c: '<p>1) <b>What</b> is your name?<br>2) <b>Where</b> do you live?<br>3) <b>Who</b> is your best friend?<br>4) <b>When</b> is Halloween?<br>5) <b>What</b> colour is your schoolbag?<br>6) <b>Where</b> is the teacher?</p>' },
    { t: 'Qui parle ?', e: '<p>Pour chaque phrase, dis si c’est le professeur ou l’élève qui parle, puis traduis : Open your books. / Can I go to the toilet, please? / Be quiet! / I don’t know. / Listen and repeat.</p>',
      c: '<p>Open your books. → <b>professeur</b> : Ouvrez vos livres.<br>Can I go to the toilet, please? → <b>élève</b> : Puis-je aller aux toilettes ?<br>Be quiet! → <b>professeur</b> : Silence !<br>I don’t know. → <b>élève</b> : Je ne sais pas.<br>Listen and repeat. → <b>professeur</b> : Écoutez et répétez.</p>' },
  ],
};

LECONS.chapitres.u10 = {
  numero: 'Unit 10', titre: 'The United Kingdom — le Royaume-Uni',
  cours: `
<p class="ecoute">🔊 Touche un nom pour l’entendre.</p>
<h3>1. Great Britain, the United Kingdom, the British Isles</h3>
<p>Trois noms à ne pas confondre. Touche chaque bouton pour voir ce qu’il regroupe :</p>
${EN.iles()}
<div class="def"><p><b>Great Britain</b> : la grande île. Elle compte 3 pays : <b>England</b>, <b>Scotland</b> et <b>Wales</b>.</p>
<p><b>The United Kingdom</b> (the UK) : un État formé de 4 pays : England, Scotland, Wales <b>et Northern Ireland</b>.</p>
<p><b>The British Isles</b> : un ensemble d’îles, avec Great Britain, toute l’île d’Irlande et beaucoup de petites îles. La <b>Republic of Ireland</b> est un pays indépendant : elle fait partie des British Isles mais pas du United Kingdom.</p></div>
<h3>2. Countries and capital cities</h3>
<div class="defile"><table><tr><th>Country</th><th>Capital city</th><th>Pays</th></tr>
<tr><td>${EN.phrase('England')}</td><td>${EN.phrase('London')}</td><td>l’Angleterre</td></tr>
<tr><td>${EN.phrase('Scotland')}</td><td>${EN.phrase('Edinburgh')}</td><td>l’Écosse</td></tr>
<tr><td>${EN.phrase('Wales')}</td><td>${EN.phrase('Cardiff')}</td><td>le pays de Galles</td></tr>
<tr><td>${EN.phrase('Northern Ireland')}</td><td>${EN.phrase('Belfast')}</td><td>l’Irlande du Nord</td></tr>
<tr><td>${EN.phrase('The Republic of Ireland')}</td><td>${EN.phrase('Dublin')}</td><td>la République d’Irlande</td></tr></table></div>
<p><b>London</b> est la capitale de l’Angleterre et aussi la capitale du Royaume-Uni.</p>
${EN.dialogue([['A', 'What is the capital of Scotland?', 'Quelle est la capitale de l’Écosse ?'], ['B', 'It’s Edinburgh.', ''], ['A', 'Where is Cardiff?', 'Où est Cardiff ?'], ['B', 'It’s in Wales.', '']])}
<h3>3. The Union Jack — le drapeau du Royaume-Uni</h3>
<p>Le drapeau du Royaume-Uni s’appelle <b>the Union Jack</b>. Il superpose trois croix. Ses couleurs sont <b>red, white and blue</b>.</p>
${EN.unionJack()}
<div class="retenir"><p>La croix rouge de <b>St George</b> (England) + la croix blanche en X de <b>St Andrew</b> sur fond bleu (Scotland) + la croix rouge en X de <b>St Patrick</b> (Ireland).</p>
<p>Le pays de Galles n’apparaît pas sur le Union Jack. Son drapeau porte un <b>dragon rouge</b> (the red dragon).</p></div>
<p class="compteur">Leçon construite à partir du cahier de texte (GREAT BRITAIN, THE UNITED KINGDOM, THE BRITISH ISLES, THE UNION JACK), sans les fiches leçons du professeur : complète avec ton cahier, notamment la carte.</p>`,
  memo: [
    'Great Britain = England + Scotland + Wales (3 pays, une île).',
    'The United Kingdom (the UK) = Great Britain + Northern Ireland (4 pays).',
    'The British Isles = Great Britain + toute l’Irlande + les petites îles. La Republic of Ireland n’est pas dans le UK.',
    'Capitals : London (England et UK), Edinburgh (Scotland), Cardiff (Wales), Belfast (Northern Ireland), Dublin (Republic of Ireland).',
    'The Union Jack : red, white and blue. Croix de St George (England), St Andrew (Scotland), St Patrick (Ireland). Pas le pays de Galles (red dragon).',
  ],
  competences: ['Distinguer Great Britain, the United Kingdom et the British Isles', 'Citer les quatre pays du Royaume-Uni', 'Associer chaque pays à sa capitale', 'Décrire le Union Jack et ses trois croix'],
  questions: [
    ["Combien de pays forment « the United Kingdom » ?", "4", ["3", "5", "2"], "England, Scotland, Wales, Northern Ireland."],
    ["Combien de pays y a-t-il sur l’île de « Great Britain » ?", "3", ["4", "2", "5"], "England, Scotland, Wales."],
    ["Quels pays forment Great Britain ?", "England, Scotland and Wales", ["England, Scotland and Ireland", "England, Wales and Northern Ireland", "England and Scotland"], ""],
    ["The United Kingdom = Great Britain + …", "Northern Ireland", ["the Republic of Ireland", "France", "Wales"], ""],
    ["Quel pays fait partie des British Isles mais PAS du United Kingdom ?", "The Republic of Ireland", ["Northern Ireland", "Wales", "Scotland"], "C’est un pays indépendant."],
    ["What is the capital of England?", "London", ["Edinburgh", "Cardiff", "Dublin"], ""],
    ["What is the capital of Scotland?", "Edinburgh", ["Belfast", "London", "Cardiff"], ""],
    ["What is the capital of Wales?", "Cardiff", ["Dublin", "Edinburgh", "Belfast"], ""],
    ["What is the capital of Northern Ireland?", "Belfast", ["Dublin", "Cardiff", "London"], "Dublin est la capitale de la Republic of Ireland."],
    ["What is the capital of the Republic of Ireland?", "Dublin", ["Belfast", "London", "Edinburgh"], ""],
    ["What is the capital of the United Kingdom?", "London", ["Edinburgh", "Dublin", "Cardiff"], ""],
    ["Comment s’appelle le drapeau du Royaume-Uni ?", "The Union Jack", ["The Stars and Stripes", "The Red Dragon", "The Tricolour"], ""],
    ["Quelles sont les couleurs du Union Jack ?", "Red, white and blue", ["Red, white and green", "Blue, white and yellow", "Red, black and blue"], ""],
    ["Combien de croix sont superposées sur le Union Jack ?", "3", ["2", "4", "1"], "St George, St Andrew, St Patrick."],
    ["La croix rouge droite sur fond blanc est celle de…", "St George (England)", ["St Andrew (Scotland)", "St Patrick (Ireland)", "St David (Wales)"], ""],
    ["La croix blanche en X sur fond bleu est celle de…", "St Andrew (Scotland)", ["St George (England)", "St Patrick (Ireland)", "St David (Wales)"], ""],
    ["Quel pays n’est pas représenté sur le Union Jack ?", "Wales", ["Scotland", "England", "Ireland"], "Son drapeau porte un dragon rouge."],
    ["Que veut dire « Wales » ?", "le pays de Galles", ["l’Écosse", "l’Irlande", "les baleines"], ""],
    ["Where is Edinburgh?", "It’s in Scotland.", ["It’s in England.", "It’s in Wales.", "It’s in Northern Ireland."], ""],
    ["Que veut dire « the British Isles » ?", "les îles Britanniques", ["la Grande-Bretagne", "le Royaume-Uni", "l’Angleterre"], ""],
  ],
  exercices: [
    { t: 'Countries and capitals', e: '<p>Recopie et complète.</p><p>1) The capital of England is …<br>2) The capital of Scotland is …<br>3) The capital of Wales is …<br>4) The capital of Northern Ireland is …<br>5) The capital of the Republic of Ireland is …<br>6) The capital of the United Kingdom is …</p>',
      c: '<p>1) <b>London</b> · 2) <b>Edinburgh</b> · 3) <b>Cardiff</b> · 4) <b>Belfast</b> · 5) <b>Dublin</b> · 6) <b>London</b></p>' },
    { t: 'Right or wrong?', e: '<p>Écris <i>Right</i> (vrai) ou <i>Wrong</i> (faux), et corrige les phrases fausses.</p><p>1) Great Britain is an island.<br>2) There are five countries in the United Kingdom.<br>3) Dublin is in the United Kingdom.<br>4) Scotland is in Great Britain.<br>5) The Union Jack is red, white and green.<br>6) Wales is on the Union Jack.</p>',
      c: '<p>1) <b>Right.</b><br>2) <b>Wrong.</b> There are four countries in the United Kingdom.<br>3) <b>Wrong.</b> Dublin is in the Republic of Ireland.<br>4) <b>Right.</b><br>5) <b>Wrong.</b> The Union Jack is red, white and blue.<br>6) <b>Wrong.</b> Wales is not on the Union Jack.</p>' },
    { t: 'Je dessine le Union Jack', e: '<p>Sur une feuille, dessine le Union Jack en trois étapes, comme dans l’animation du cours : d’abord le fond bleu et la croix blanche en X, puis la croix rouge en X, enfin la grande croix rouge bordée de blanc. Écris sous ton dessin le nom des trois croix.</p>',
      c: '<p>St Andrew’s cross (Scotland) · St Patrick’s cross (Ireland) · St George’s cross (England).</p>' },
  ],
};

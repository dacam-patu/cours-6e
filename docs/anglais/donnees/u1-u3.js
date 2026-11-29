// Units 1 à 3 : Greetings, Colours, The alphabet and animals
LECONS.chapitres.u1 = {
  numero: 'Unit 1', titre: 'Greetings — les salutations',
  cours: `
<p class="ecoute">🔊 Touche un mot ou une phrase pour l’entendre en anglais.</p>
<h3>1. Say hello! — Dire bonjour</h3>
${EN.photo('greetings-moments', 'Fiche Greetings : Good morning, Good afternoon, Good evening, Good night')}
${EN.mots([['Hello!', 'Bonjour ! / Salut !'], ['Hi!', 'Salut !'], ['Good morning!', 'Bonjour ! (le matin)'], ['Good afternoon!', 'Bonjour ! (l’après-midi)'], ['Good evening!', 'Bonsoir !'], ['Good night!', 'Bonne nuit !']], 'larges')}
<div class="attention"><p><b>Attention :</b> <b>Good evening</b> se dit quand on arrive le soir. <b>Good night</b> se dit seulement quand on va se coucher ou quand on se quitte le soir.</p></div>

<h3>2. How are you? — Comment ça va ?</h3>
${EN.photo('greetings-phrases', 'Fiche Greetings : How are you? et les façons de dire au revoir')}
${EN.dialogue([['A', 'Hello! How are you?', 'Bonjour ! Comment vas-tu ?'], ['B', 'I’m fine, thanks! And you?', 'Je vais bien, merci ! Et toi ?'], ['A', 'I’m very well, thank you.', 'Je vais très bien, merci.']])}
${EN.mots([['Great, thanks!', 'Super, merci ! 😀'], ['I’m fine, thanks!', 'Ça va bien, merci ! 🙂'], ['I’m very well, thank you.', 'Je vais très bien, merci. 🙂'], ['I’m OK, thanks.', 'Ça va, merci. 😐'], ['Not too bad, thanks.', 'Pas trop mal, merci. 😐'], ['I’m tired.', 'Je suis fatigué(e). 😴'], ['Not very well, thank you.', 'Pas très bien, merci. 🙁']], 'larges')}
<p><b>Feelings — les émotions :</b></p>
${EN.mots([['I’m happy.', 'Je suis content(e).'], ['I’m sad.', 'Je suis triste.'], ['I’m tired.', 'Je suis fatigué(e).'], ['I’m angry.', 'Je suis en colère.'], ['I’m hungry.', 'J’ai faim.'], ['I’m sick.', 'Je suis malade.']])}
<p class="compteur">Les six émotions ci-dessus sont les plus courantes en 6e : vérifie dans ton cahier la liste « FEELINGS » donnée par ton professeur.</p>

<h3>3. Say goodbye! — Dire au revoir</h3>
${EN.mots([['Goodbye!', 'Au revoir !'], ['Bye-bye!', 'Au revoir !'], ['Bye!', 'Salut !'], ['See you!', 'À bientôt !'], ['See you tomorrow!', 'À demain !'], ['See you later!', 'À plus tard !'], ['Have a nice day!', 'Bonne journée !'], ['Good night!', 'Bonne nuit !']])}`,
  memo: [
    'Hello! / Hi! : à tout moment. Good morning (matin), Good afternoon (après-midi), Good evening (soir), Good night (au coucher).',
    'How are you? → I’m fine, thanks! / Great, thanks! / I’m very well, thank you. / I’m OK, thanks. / Not too bad, thanks. / I’m tired. / Not very well, thank you.',
    'Au revoir : Goodbye! Bye-bye! Bye! See you! See you tomorrow! See you later! Have a nice day! Good night!',
    'I’m = I am. On met toujours une majuscule à I.',
  ],
  competences: ['Saluer selon le moment de la journée', 'Demander « How are you? » et répondre', 'Dire comment je me sens', 'Dire au revoir de plusieurs façons'],
  questions: [
    ["Il est 8 h du matin. Que dis-tu ?", "Good morning!", ["Good evening!", "Good night!", "Good afternoon!"], "Morning = le matin."],
    ["Il est 15 h. Que dis-tu ?", "Good afternoon!", ["Good morning!", "Good night!", "Good evening!"], "Afternoon = l’après-midi."],
    ["Il est 19 h 30, tu arrives chez des amis. Que dis-tu ?", "Good evening!", ["Good night!", "Good morning!", "Goodbye!"], "Good night se dit seulement au moment d’aller dormir."],
    ["Tu vas te coucher. Que dis-tu ?", "Good night!", ["Good evening!", "Good afternoon!", "Hello!"], ""],
    ["Que veut dire « How are you? »", "Comment vas-tu ?", ["Quel âge as-tu ?", "Qui es-tu ?", "Où es-tu ?"], ""],
    ["Quelle réponse veut dire « Je vais très bien, merci » ?", "I’m very well, thank you.", ["Not very well, thank you.", "I’m tired.", "Not too bad, thanks."], ""],
    ["Que veut dire « I’m tired » ?", "Je suis fatigué(e)", ["Je suis content(e)", "Je vais bien", "Je suis en retard"], ""],
    ["Que veut dire « Not too bad, thanks » ?", "Pas trop mal, merci", ["Très mal, merci", "Pas très bien, merci", "Super, merci"], ""],
    ["Que veut dire « See you tomorrow! »", "À demain !", ["À plus tard !", "Bonne journée !", "Bonne nuit !"], "Tomorrow = demain."],
    ["Comment dit-on « Bonne journée ! »", "Have a nice day!", ["See you later!", "Good morning!", "Good night!"], ""],
    ["Comment dit-on « À plus tard ! »", "See you later!", ["See you tomorrow!", "Have a nice day!", "Good afternoon!"], ""],
    ["Laquelle de ces expressions ne sert PAS à dire au revoir ?", "How are you?", ["Bye-bye!", "See you!", "Goodbye!"], ""],
    ["Complète : « — How are you? — I’m …, thanks! »", "fine", ["morning", "bye", "hello"], ""],
    ["Quelle est la façon la plus familière de dire bonjour à un copain ?", "Hi!", ["Good afternoon!", "Good evening!", "Goodbye!"], ""],
    ["Que veut dire « Not very well, thank you » ?", "Pas très bien, merci", ["Très bien, merci", "Pas trop mal, merci", "Je suis fatigué"], ""],
    ["Complète : « … morning, Mrs Smith! »", "Good", ["Nice", "Fine", "Well"], ""],
    ["Que veut dire « I’m happy » ?", "Je suis content(e)", ["Je suis triste", "J’ai faim", "Je suis fatigué(e)"], ""],
    ["Remets dans l’ordre de la journée.", "Good morning – Good afternoon – Good evening – Good night", ["Good afternoon – Good morning – Good night – Good evening", "Good evening – Good morning – Good afternoon – Good night", "Good morning – Good evening – Good afternoon – Good night"], ""],
  ],
  exercices: [
    { t: 'Greetings (fiche du professeur)', e: EN.photo('greetings-ex1', 'Six images de salutations') + '<p>Écris les bonnes salutations sous la bonne image : <i>Good afternoon. • Good night. • Good morning. • Good evening. • Hello. / Hi! • Goodbye. / Bye.</i></p>',
      c: '<p>Image 1 (petit déjeuner) : <b>Good morning.</b><br>Image 2 (deux amis sur le chemin de l’école) : <b>Hello. / Hi!</b><br>Image 3 (en classe, l’après-midi) : <b>Good afternoon.</b><br>Image 4 (ils se quittent en faisant signe) : <b>Goodbye. / Bye.</b><br>Image 5 (devant la porte, le soir) : <b>Good evening.</b><br>Image 6 (au lit) : <b>Good night.</b></p><p class="compteur">Correction proposée par le site d’après les dessins : compare avec celle faite en classe.</p>' },
    { t: 'Dans l’ordre de la journée (fiche du professeur)', e: EN.photo('greetings-ex2', 'A : 20:00, B : lever du soleil, C : 16:00, D : la lune') + '<p>a) Remets les images dans le bon ordre en commençant par le début de la journée.<br>b) Écris la bonne formule de salutation pour chacune.</p>',
      c: '<p>a) 1 = <b>B</b> (le lever du soleil), 2 = <b>C</b> (16:00), 3 = <b>A</b> (20:00), 4 = <b>D</b> (la nuit).</p><p>b) 1 = Good <b>morning</b> · 2 = Good <b>afternoon</b> · 3 = Good <b>evening</b> · 4 = Good <b>night</b>.</p>' },
    { t: 'Mini-dialogue', e: '<p>Écris un dialogue de six répliques entre Tom et Emma : ils se saluent le matin, se demandent comment ça va, puis se disent au revoir jusqu’à demain. Lis-le ensuite à voix haute.</p>',
      c: '<p><b>Tom:</b> Good morning, Emma!<br><b>Emma:</b> Hi, Tom! How are you?<br><b>Tom:</b> I’m fine, thanks! And you?<br><b>Emma:</b> Not too bad, thanks. I’m tired.<br><b>Tom:</b> Goodbye, Emma! See you tomorrow!<br><b>Emma:</b> Bye! Have a nice day!</p>' },
  ],
};

LECONS.chapitres.u2 = {
  numero: 'Unit 2', titre: 'Colours — les couleurs',
  cours: `
<p class="ecoute">🔊 Touche une couleur pour l’entendre.</p>
<h3>1. The colours</h3>
${EN.couleurs()}
${EN.photo('colours-pencils', 'Fiche du professeur : les crayons de couleur', 420)}
<h3>2. Trace écrite</h3>
${EN.dialogue([['A', 'What’s your favourite colour?', 'Quelle est ta couleur préférée ?'], ['B', 'It’s pink. / It’s golden.', 'C’est le rose. / C’est le doré.'], ['A', 'What colour is it?', 'De quelle couleur est-ce ?'], ['B', 'It’s pink.', 'C’est rose.']])}
<div class="retenir"><p><b>It’s</b> = <b>It is</b>.</p><p>En anglais, l’adjectif de couleur se place <b>avant</b> le nom et ne prend <b>jamais de s</b> : a <b>red</b> pen, two <b>red</b> pens.</p></div>
<div class="astuce"><p><b>Orthographe :</b> en anglais britannique on écrit <b>colour</b>, <b>favourite</b> et <b>grey</b> (avec un u, avec un e).</p></div>`,
  memo: [
    'white, grey, black, brown, pink, green, light blue, blue, purple, red, orange, yellow, golden.',
    'What’s your favourite colour? → It’s pink.',
    'What colour is it? → It’s blue.',
    'La couleur se place avant le nom et ne s’accorde pas : a blue pen, two blue pens.',
  ],
  competences: ['Nommer et écrire les couleurs', 'Demander et dire sa couleur préférée', 'Demander et dire la couleur d’un objet'],
  questions: [
    [EN.pastille('red') + "<h3>What colour is it?</h3>", "It’s red.", ["It’s pink.", "It’s orange.", "It’s purple."], ""],
    [EN.pastille('purple') + "<h3>What colour is it?</h3>", "It’s purple.", ["It’s blue.", "It’s pink.", "It’s brown."], "Purple = violet."],
    [EN.pastille('grey') + "<h3>What colour is it?</h3>", "It’s grey.", ["It’s white.", "It’s black.", "It’s green."], ""],
    [EN.pastille('brown') + "<h3>What colour is it?</h3>", "It’s brown.", ["It’s orange.", "It’s black.", "It’s golden."], "Brown = marron."],
    [EN.pastille('light blue') + "<h3>What colour is it?</h3>", "It’s light blue.", ["It’s blue.", "It’s white.", "It’s grey."], "Light = clair."],
    [EN.pastille('yellow') + "<h3>What colour is it?</h3>", "It’s yellow.", ["It’s golden.", "It’s orange.", "It’s green."], ""],
    [EN.pastille('pink') + "<h3>What colour is it?</h3>", "It’s pink.", ["It’s purple.", "It’s red.", "It’s orange."], ""],
    ["Comment dit-on « noir » ?", "black", ["brown", "blue", "white"], ""],
    ["Comment dit-on « vert » ?", "green", ["grey", "golden", "yellow"], ""],
    ["Comment dit-on « blanc » ?", "white", ["yellow", "black", "light"], ""],
    ["Que veut dire « golden » ?", "doré", ["jaune", "gris", "marron"], ""],
    ["Comment demande-t-on « Quelle est ta couleur préférée ? »", "What’s your favourite colour?", ["What colour is it?", "How are you?", "What’s your name?"], ""],
    ["Comment demande-t-on « De quelle couleur est-ce ? »", "What colour is it?", ["What’s your favourite colour?", "What is it?", "Where is it?"], ""],
    ["Quelle phrase est correcte ?", "two red pens", ["two reds pens", "two pens red", "two pens reds"], "L’adjectif se place avant le nom et ne prend pas de s."],
    ["Quelle est la bonne orthographe (anglais britannique) ?", "favourite colour", ["favorit colour", "favourite coulor", "faverite color"], ""],
    ["Que veut dire « It’s » ?", "It is", ["I is", "It has", "I am"], ""],
    ["Quelle couleur obtient-on en mélangeant « blue » et « yellow » ?", "green", ["purple", "orange", "brown"], ""],
    ["Quelle couleur obtient-on en mélangeant « red » et « yellow » ?", "orange", ["green", "purple", "pink"], ""],
  ],
  exercices: [
    { t: 'What colour is it?', e: '<p>Réponds par une phrase complète.</p><p>1) What colour is the sun?<br>2) What colour is the grass?<br>3) What colour is the sky?<br>4) What colour is snow?<br>5) What colour is a tomato?<br>6) What colour is chocolate?</p>',
      c: '<p>1) It’s <b>yellow</b>.<br>2) It’s <b>green</b>.<br>3) It’s <b>blue</b> (ou light blue).<br>4) It’s <b>white</b>.<br>5) It’s <b>red</b>.<br>6) It’s <b>brown</b>.</p>' },
    { t: 'Les crayons', e: '<p>Sur ta fiche, colorie chaque crayon de la bonne couleur. Puis écris les douze couleurs de mémoire, sans regarder.</p><p>Enfin, réponds : <i>What’s your favourite colour?</i></p>',
      c: '<p>white, grey, black, brown, pink, green, light blue, blue, purple, red, orange, yellow.</p><p>Exemple : <b>My favourite colour is blue.</b> / <b>It’s blue.</b></p>' },
  ],
};

LECONS.chapitres.u3 = {
  numero: 'Unit 3', titre: 'The alphabet and animals',
  cours: `
<p class="ecoute">🔊 Touche une lettre ou un mot pour l’entendre.</p>
<h3>1. The alphabet</h3>
${EN.mots('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((l) => [l, '']), 'serres')}
<div class="retenir"><p><b>Les lettres rangées par son</b> (phonologie vue en classe) :</p>
<p>son <b>/eɪ/</b> (comme « hey ») : A, H, J, K<br>son <b>/iː/</b> (comme « i » long) : B, C, D, E, G, P, T, V<br>son <b>/aɪ/</b> (comme « aïe ») : I, Y</p>
<p>Les autres : F, L, M, N, S, X, Z (son /e/) · Q, U, W (son /juː/) · O · R</p></div>
<div class="attention"><p><b>Les pièges :</b> <b>E</b> se dit « i », <b>I</b> se dit « aïe », <b>A</b> se dit « eï ». <b>G</b> se dit « dji » et <b>J</b> se dit « djeï ». <b>W</b> se dit « double U ».</p></div>
${EN.dialogue([['A', 'Can you spell “kangaroo”?', 'Peux-tu épeler « kangaroo » ?'], ['B', 'Yes: K, A, N, G, A, R, O, O.', 'Oui : K, A, N, G, A, R, deux O.'], ['A', 'Can you spell your name?', 'Peux-tu épeler ton prénom ?']])}

<h3>2. Animals</h3>
${EN.mots([['a cat', 'un chat 🐱'], ['a dog', 'un chien 🐶'], ['a fish', 'un poisson 🐟'], ['a bird', 'un oiseau 🐦'], ['a rabbit', 'un lapin 🐰'], ['a horse', 'un cheval 🐴'], ['a snake', 'un serpent 🐍'], ['a whale', 'une baleine 🐋'], ['a tiger', 'un tigre 🐯'], ['a lion', 'un lion 🦁'], ['a sheep', 'un mouton 🐑'], ['a bee', 'une abeille 🐝'], ['a monkey', 'un singe 🐒'], ['a giraffe', 'une girafe 🦒'], ['a kangaroo', 'un kangourou 🦘'], ['a pet', 'un animal de compagnie']])}
<div class="retenir"><p><b>Les sons dans les animaux</b> : /eɪ/ sn<b>a</b>ke, wh<b>a</b>le · /aɪ/ t<b>i</b>ger, l<b>i</b>on · /iː/ sh<b>ee</b>p, b<b>ee</b></p></div>
<p class="compteur">Liste d’animaux courants en 6e : complète-la avec le lexique « ANIMALS » de ton cahier.</p>`,
  memo: [
    'Son /eɪ/ : A, H, J, K. Son /iː/ : B, C, D, E, G, P, T, V. Son /aɪ/ : I, Y.',
    'Pièges : E = « i », I = « aïe », A = « eï », G = « dji », J = « djeï ».',
    'Can you spell your name? → Yes: A, L, E, X…',
    'Animals : cat, dog, fish, bird, rabbit, horse, snake, whale, tiger, lion, sheep, bee, monkey, giraffe, kangaroo. A pet = un animal de compagnie.',
  ],
  competences: ['Réciter l’alphabet anglais', 'Épeler mon prénom et un mot', 'Reconnaître les sons /eɪ/, /iː/, /aɪ/', 'Nommer des animaux'],
  questions: [
    ["Quelle lettre se prononce « aïe » ?", "I", ["E", "A", "O"], "I et Y ont le son /aɪ/."],
    ["Quelle lettre se prononce « i » (long) ?", "E", ["I", "A", "Y"], ""],
    ["Quelle lettre se prononce « eï » ?", "A", ["E", "I", "R"], ""],
    ["Quelle lettre se prononce « djeï » ?", "J", ["G", "D", "I"], "G se dit « dji », J se dit « djeï »."],
    ["Quelle lettre se prononce « dji » ?", "G", ["J", "H", "D"], ""],
    ["Quelles lettres ont le son /eɪ/ ?", "A, H, J, K", ["B, C, D, E", "I, Y", "F, L, M, N"], ""],
    ["Quelles lettres ont le son /aɪ/ ?", "I, Y", ["A, H", "E, G", "Q, U"], ""],
    ["Quelle lettre a le même son que B, C, D ?", "P", ["A", "I", "K"], "Son /iː/ : B, C, D, E, G, P, T, V."],
    ["Que veut dire « Can you spell your name? »", "Peux-tu épeler ton prénom ?", ["Peux-tu dire ton âge ?", "Peux-tu écrire la date ?", "Comment t’appelles-tu ?"], ""],
    ["Comment dit-on « un oiseau » ?", "a bird", ["a bee", "a fish", "a sheep"], ""],
    ["Comment dit-on « un cheval » ?", "a horse", ["a sheep", "a snake", "a whale"], ""],
    ["Que veut dire « a snake » ?", "un serpent", ["un escargot", "un singe", "un mouton"], ""],
    ["Que veut dire « a pet » ?", "un animal de compagnie", ["un chat", "une patte", "un petit animal sauvage"], ""],
    ["Dans quel mot entend-on le son /aɪ/ ?", "tiger", ["sheep", "snake", "fish"], ""],
    ["Dans quel mot entend-on le son /iː/ ?", "sheep", ["whale", "lion", "dog"], ""],
    ["Dans quel mot entend-on le son /eɪ/ ?", "whale", ["bee", "tiger", "cat"], ""],
    ["Comment épelle-t-on « kangaroo » ?", "K-A-N-G-A-R-O-O", ["K-A-N-G-O-U-R-O-U", "C-A-N-G-A-R-O-O", "K-A-N-G-A-R-O-U"], ""],
    ["Que veut dire « a rabbit » ?", "un lapin", ["un rat", "un renard", "un oiseau"], ""],
  ],
  exercices: [
    { t: 'Spelling', e: '<p>Épelle à voix haute, lettre par lettre, puis vérifie en touchant les lettres dans le cours : <b>ton prénom</b>, <b>SNAKE</b>, <b>GIRAFFE</b>, <b>JULY</b>, <b>WHITE</b>.</p>',
      c: '<p>Demande à un parent de t’écouter. Attention aux pièges : dans GIRAFFE, G = « dji », I = « aïe », E = « i ». Dans JULY, J = « djeï », Y = « ouaï ».</p>' },
    { t: 'Les sons', e: '<p>Classe ces mots dans trois colonnes /eɪ/, /iː/, /aɪ/ : <i>snake, bee, tiger, whale, sheep, lion, name, green, white, grey, nine, three</i>.</p>',
      c: '<p><b>/eɪ/</b> : snake, whale, name, grey.<br><b>/iː/</b> : bee, sheep, green, three.<br><b>/aɪ/</b> : tiger, lion, white, nine.</p>' },
  ],
};

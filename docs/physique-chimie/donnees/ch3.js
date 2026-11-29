// Chapitre 3 – Les mélanges
window.PC = window.PC || { chapitres: {} };
PC.chapitres.ch3 = {
  numero: 'Chapitre 3', titre: 'Les mélanges',
  cours: `
<h3>1. Distinguer mélange homogène et mélange hétérogène</h3>
<p><b>Activité :</b> Victor boit un jus d’orange avec pulpe, Mélina une tisane de verveine sucrée.</p>
<div class="duo">${FIGPC.photo('ch3-jus', 'Jus d’orange avant et après agitation', 220)}${FIGPC.photo('ch3-tisane', 'Préparation de la tisane de verveine')}</div>
<p class="compteur">À gauche : le jus d’orange avant et après agitation. À droite : la préparation de la tisane de verveine.</p>
${FIGPC.boissons()}
<div class="def"><p>Si on <b>ne distingue pas</b> les différents constituants d’un mélange à l’œil nu : c’est un <b>mélange homogène</b>.</p>
<p>Si on <b>peut distinguer</b> les différents constituants d’un mélange à l’œil nu : c’est un <b>mélange hétérogène</b>.</p>
<p>Un solide est <b>soluble</b> s’il se dissout dans un liquide pour donner une solution qui reste homogène.</p></div>
<ul>
<li>Dans le jus d’orange avec pulpe, on observe plusieurs constituants à l’œil nu : c’est un mélange <b>hétérogène</b>. Au repos, la pulpe se sépare du jus : il subit une décantation.</li>
<li>Dans la tisane, le sucre n’est plus visible : il s’est <b>dissous</b>. Les feuilles de verveine contenaient des substances qui se sont dissoutes dans l’eau chaude : elles donnent la couleur et le goût. Une fois les feuilles retirées, on ne distingue plus les constituants : la tisane est un mélange <b>homogène</b>.</li>
</ul>
<div class="astuce"><p><b>Vocabulaire</b></p>
<p><b>Arôme :</b> constituant qui donne du goût.</p>
<p><b>Décantation :</b> consiste à laisser au repos un mélange hétérogène jusqu’à la séparation d’un des constituants.</p>
<p><b>Suspension :</b> petites particules mélangées à un liquide qui apparaît trouble.</p>
<p><b>Limpide :</b> clair et transparent, sans trouble.</p></div>

<h3>2. Séparer des constituants d’un mélange</h3>
<div class="retenir"><p>La <b>décantation</b> consiste à laisser tomber au fond du récipient les constituants solides ou liquides non solubles d’un mélange.</p>
<p>La <b>filtration</b> permet de retirer les solides en suspension dans un mélange. Le filtre utilisé <b>retient les constituants solides</b> et <b>laisse passer les constituants liquides</b>.</p>
<p>L’<b>évaporation</b> permet de récupérer les solides dissous dans un mélange. Lors de l’évaporation du liquide, les constituants solides qui étaient dissous redeviennent solides et sont visibles dans le récipient. Ce phénomène peut prendre plusieurs jours, on peut l’<b>accélérer en chauffant</b>.</p></div>
<div class="trio">
<figure>${FIGPC.decantation()}<figcaption><b>Décantation</b></figcaption></figure>
<figure>${FIGPC.filtration('eau boueuse', 'liquide filtré')}<figcaption><b>Filtration</b></figcaption></figure>
<figure>${FIGPC.evaporation()}<figcaption><b>Évaporation</b></figcaption></figure>
</div>
<div class="duo">${FIGPC.photo('ch3-filtration', 'Filtration d’une eau boueuse')}${FIGPC.photo('ch3-marais', 'Évaporation de l’eau dans les marais salants')}</div>
<p><b>Exemples :</b> le filtre retient la boue d’une eau boueuse ; l’eau qui le traverse est limpide. Dans les marais salants, l’eau de mer s’évapore au Soleil et il reste des cristaux de sel.</p>
${FIGPC.photo('ch3-defi', 'Mélange de sel et de poivre', 300)}
<p><b>Le défi de Manon : séparer le sel du poivre.</b> Quand on ajoute de l’eau au mélange, le sel se dissout et le poivre reste visible.</p>
<div class="def"><p><b>Protocole</b></p><ol>
<li>Mettre le mélange de sel et de poivre dans un bécher, y ajouter de l’eau et agiter longuement avec un agitateur afin de dissoudre entièrement le sel.</li>
<li>Préparer le montage de filtration en mettant un filtre dans un entonnoir posé sur un erlenmeyer.</li>
<li>Verser la solution sur le filtre. Attendre que la filtration soit terminée pour récupérer les grains de poivre dans le filtre.</li>
<li>Chauffer le liquide obtenu après filtration dans un bécher, pour faire évaporer l’eau.</li>
<li>Lorsque toute l’eau s’est évaporée, récupérer le sel au fond du bécher.</li></ol></div>
<p><b>Comment faire une filtration :</b> 1) je plie le papier filtre de moitié ; 2) je le replie une seconde fois de moitié ; 3) je dépose le cône dans un entonnoir (3 épaisseurs de papier d’un côté et une de l’autre) ; 4) je mouille le papier filtre pour le faire adhérer à l’entonnoir ; 5) je place mon entonnoir dans un contenant ; 6) je verse délicatement le mélange à filtrer ; 7) les particules solides sont dans le papier filtre et le liquide est dans mon contenant.</p>
${FIGPC.photo('ch3-etapes-filtration', 'Comment faire une filtration, en 7 étapes')}
<p><b>Fiche méthode — Schématiser un dispositif expérimental</b></p>
${FIGPC.photo('ch3-methode', 'Fiche méthode : les 6 étapes du schéma')}
<ol>
<li>Prendre un crayon à papier et une règle. Dessiner l’élément qui est posé sur la table (l’erlenmeyer).</li>
<li>Dessiner l’élément suivant (l’entonnoir posé sur l’erlenmeyer : il doit le toucher).</li>
<li>Dessiner le filtre le long des parois de l’entonnoir.</li>
<li>Dessiner les liquides : leur surface est <b>plane et horizontale</b>.</li>
<li>Tracer autant de traits de légende que d’éléments dessinés. Ils doivent <b>s’arrêter au même niveau</b>.</li>
<li>Écrire au bout des traits le nom des éléments, <b>sans article</b> et au crayon à papier.</li>
</ol>

<h3>3. Certains mélanges peuvent être dangereux</h3>
<p><b>Activité :</b> Jules verse un détartrant dans la cuvette des toilettes où il y a déjà de l’eau de Javel. Aussitôt, il sent une très forte odeur de chlore, se met à tousser et doit consulter son médecin.</p>
${FIGPC.photo('ch3-etiquettes', 'Étiquettes de l’eau de Javel et du détartrant')}
<div class="def"><p><b>Transformation chimique :</b> transformation se produisant dans un mélange et donnant lieu à l’apparition d’un produit qui n’était pas présent au départ.</p></div>
<p>En mélangeant l’eau de Javel et le détartrant, un <b>gaz dangereux</b> qui n’était pas là au départ est apparu : il y a eu une transformation chimique. L’étiquette de l’eau de Javel le dit : ne pas utiliser en combinaison avec d’autres produits, peut libérer des gaz dangereux (chlore).</p>
<div class="attention"><p><b>Il ne faut jamais mélanger des produits ménagers.</b> On lit les pictogrammes de l’étiquette, on porte des gants et des lunettes, et on aère la pièce.</p></div>
<p class="compteur">Cette partie reprend l’activité documentaire n°3 ; complète-la avec la conclusion écrite en classe.</p>`,
  memo: [
    'Mélange homogène : on ne distingue pas les constituants à l’œil nu (tisane, eau sucrée, eau salée).',
    'Mélange hétérogène : on peut distinguer les constituants à l’œil nu (jus d’orange avec pulpe, eau boueuse).',
    'Un solide est soluble s’il se dissout dans un liquide pour donner une solution qui reste homogène.',
    'Décantation : on laisse reposer ; les constituants non solubles tombent au fond du récipient.',
    'Filtration : le filtre retient les solides en suspension et laisse passer les liquides.',
    'Évaporation : elle permet de récupérer les solides dissous ; on peut l’accélérer en chauffant.',
    'Sel + poivre : ajouter de l’eau et agiter (le sel se dissout), filtrer (le poivre reste dans le filtre), évaporer l’eau (on récupère le sel).',
    'Suspension : petites particules dans un liquide qui apparaît trouble. Limpide : clair et transparent.',
    'Schéma : crayon à papier et règle, surface des liquides horizontale, traits de légende alignés, noms sans article.',
    'Transformation chimique : apparition d’un produit qui n’était pas présent au départ. On ne mélange jamais des produits ménagers.',
  ],
  competences: ['Dire si un mélange est homogène ou hétérogène, en justifiant', 'Définir : soluble, décantation, suspension, limpide',
    'Expliquer le rôle du filtre', 'Choisir la bonne technique : décantation, filtration ou évaporation',
    'Rédiger le protocole pour séparer le sel du poivre', 'Schématiser et légender un montage de filtration',
    'Expliquer pourquoi il ne faut pas mélanger des produits ménagers'],
  questions: [
    ['Comment appelle-t-on un mélange dont on ne distingue pas les constituants à l’œil nu ?', 'Un mélange homogène', ['Un mélange hétérogène', 'Une suspension', 'Une décantation'], ''],
    ['Comment appelle-t-on un mélange dont on peut distinguer les constituants à l’œil nu ?', 'Un mélange hétérogène', ['Un mélange homogène', 'Une solution limpide', 'Une évaporation'], ''],
    ['Le jus d’orange avec pulpe est un mélange…', 'hétérogène', ['homogène', 'limpide', 'soluble'], 'On voit la pulpe à l’œil nu.'],
    ['La tisane de verveine sucrée, une fois les feuilles retirées, est un mélange…', 'homogène', ['hétérogène', 'en suspension', 'non soluble'], 'On ne distingue plus les constituants.'],
    ['Qu’est devenu le sucre dans la tisane de Mélina ?', 'Il s’est dissous', ['Il a fondu', 'Il s’est évaporé', 'Il est tombé au fond'], 'Il n’est plus visible : il est dissous dans l’eau.'],
    ['D’où viennent la couleur et le goût de la tisane ?', 'De substances des feuilles de verveine qui se sont dissoutes dans l’eau chaude', ['Du sucre', 'Du verre', 'De l’eau seule'], ''],
    ['Quand dit-on qu’un solide est soluble ?', 'Quand il se dissout dans un liquide pour donner une solution qui reste homogène', ['Quand il flotte sur le liquide', 'Quand il tombe au fond', 'Quand il reste en suspension'], ''],
    ['Que signifie « limpide » ?', 'Clair et transparent, sans trouble', ['Trouble', 'Coloré', 'Très salé'], ''],
    ['Qu’est-ce qu’une suspension ?', 'De petites particules mélangées à un liquide qui apparaît trouble', ['Un liquide clair et transparent', 'Un solide dissous', 'Un gaz dangereux'], ''],
    ['Qu’est-ce qu’un arôme ?', 'Un constituant qui donne du goût', ['Un constituant qui donne de la couleur', 'Un filtre', 'Un mélange hétérogène'], ''],
    ['En quoi consiste la décantation ?', 'À laisser reposer le mélange pour que les constituants non solubles tombent au fond', ['À chauffer le mélange', 'À verser le mélange dans un filtre', 'À ajouter de l’eau'], ''],
    ['Quel est le rôle du filtre lors d’une filtration ?', 'Il retient les solides et laisse passer les liquides', ['Il retient les liquides et laisse passer les solides', 'Il chauffe le mélange', 'Il dissout les solides'], ''],
    ['Quelle technique permet de récupérer un solide dissous dans l’eau ?', 'L’évaporation', ['La filtration', 'La décantation', 'L’agitation'], 'Un solide dissous traverse le filtre : il faut faire évaporer l’eau.'],
    ['Comment peut-on accélérer une évaporation ?', 'En chauffant', ['En refroidissant', 'En ajoutant de l’eau', 'En filtrant deux fois'], 'Dans les marais salants, les jours de forte chaleur, l’eau s’évapore plus vite.'],
    ['Mehdi ajoute de l’eau au mélange de sel et de poivre. Que se passe-t-il ?', 'Le sel se dissout et le poivre reste visible', ['Le poivre se dissout et le sel reste visible', 'Les deux se dissolvent', 'Rien ne se dissout'], ''],
    ['Quelle technique permet ensuite de récupérer le poivre ?', 'La filtration', ['L’évaporation', 'La dissolution', 'La fusion'], 'Le poivre est retenu dans le filtre, l’eau salée s’écoule dans l’erlenmeyer.'],
    ['Quelle technique permet enfin de récupérer le sel ?', 'L’évaporation', ['La filtration', 'La décantation', 'La tare'], ''],
    ['Après la filtration du mélange eau + sel + poivre, que contient l’erlenmeyer ?', 'De l’eau salée', ['Du poivre', 'De l’eau pure', 'Du sel solide'], 'Le sel dissous traverse le filtre avec l’eau.'],
    ['Dans les marais salants, comment récupère-t-on le sel de l’eau de mer ?', 'L’eau s’évapore au Soleil et il reste des cristaux de sel', ['On filtre l’eau de mer', 'On laisse le sel décanter', 'On congèle l’eau'], ''],
    ['Sur quoi pose-t-on l’entonnoir dans le montage de filtration du cours ?', 'Sur un erlenmeyer', ['Sur une balance', 'Sur une coupelle', 'Sur un chauffe-ballon'], ''],
    ['Combien de fois plie-t-on le papier filtre avant de le mettre dans l’entonnoir ?', 'Deux fois, de moitié à chaque fois', ['Une seule fois', 'Quatre fois', 'On ne le plie pas'], 'On obtient un cône : 3 épaisseurs d’un côté, une de l’autre.'],
    ['Pourquoi mouille-t-on le papier filtre ?', 'Pour le faire adhérer à l’entonnoir', ['Pour le laver', 'Pour dissoudre le poivre', 'Pour qu’il laisse passer les solides'], ''],
    ['Sur un schéma, comment dessine-t-on la surface d’un liquide ?', 'Plane et horizontale', ['Penchée', 'Arrondie vers le haut', 'On ne la dessine pas'], ''],
    ['Avec quoi réalise-t-on un schéma d’expérience ?', 'Un crayon à papier et une règle', ['Un stylo bleu', 'Des feutres de couleur', 'Un stylo rouge'], ''],
    ['Comment doivent être les traits de légende d’un schéma ?', 'Ils s’arrêtent tous au même niveau', ['Ils se croisent', 'Ils sont tracés à main levée', 'Ils sont en couleur'], 'Et on écrit les noms sans article : « entonnoir », pas « un entonnoir ».'],
    [FIGPC.photo('ch3-ex1', 'Six tubes : aluminium, café, sucre, sel, craie, sulfate de cuivre', 460) + '<h3>On a mélangé six solides avec de l’eau. Quels sont les mélanges homogènes ?</h3>', 'Sucre, sel et sulfate de cuivre', ['Aluminium, café et craie', 'Tous les six', 'Seulement le sulfate de cuivre'], 'On n’y distingue pas les constituants. Le sulfate de cuivre colore l’eau en bleu mais le mélange reste homogène.'],
    [FIGPC.photo('ch3-ex1', 'Six tubes : aluminium, café, sucre, sel, craie, sulfate de cuivre', 460) + '<h3>Pourquoi le mélange eau + craie est-il hétérogène ?</h3>', 'On distingue la craie au fond du tube', ['L’eau est devenue bleue', 'La craie s’est dissoute', 'Le tube est en verre'], ''],
    ['Qu’est-ce qu’une transformation chimique ?', 'Une transformation qui fait apparaître un produit qui n’était pas présent au départ', ['Un solide qui se dissout', 'Un liquide qui s’évapore', 'Un mélange qu’on filtre'], ''],
    ['Jules mélange de l’eau de Javel et un détartrant. Que se passe-t-il ?', 'Un gaz dangereux apparaît', ['Rien du tout', 'Le mélange nettoie deux fois mieux, sans danger', 'Le mélange gèle'], 'C’est une transformation chimique : le gaz n’était pas là au départ.'],
    ['Quelle règle faut-il retenir pour les produits ménagers ?', 'Ne jamais les mélanger', ['Les mélanger pour mieux nettoyer', 'Les mélanger seulement à l’eau chaude', 'Les sentir avant de les utiliser'], ''],
    ['De l’eau boueuse est…', 'un mélange hétérogène, trouble', ['un mélange homogène', 'une solution limpide', 'un solide dissous'], 'La terre est en suspension dans l’eau.'],
  ],
  exercices: [
    { t: 'Mélange homogène ou hétérogène ? (exercice 1)', e: '<p>On a mélangé différents solides avec de l’eau.</p>' + FIGPC.photo('ch3-ex1', 'Six tubes : aluminium, café, sucre, sel, craie, sulfate de cuivre', 460) + '<p>1) Quels sont les mélanges homogènes ? Justifier.<br>2) Quels sont les mélanges hétérogènes ? Justifier.</p>',
      c: '<p>1) Les mélanges avec le <b>sucre</b>, le <b>sel</b> et le <b>sulfate de cuivre</b> sont homogènes : on ne distingue pas les différents constituants à l’œil nu (ces solides se sont dissous).</p><p>2) Les mélanges avec l’<b>aluminium</b>, le <b>café</b> et la <b>craie</b> sont hétérogènes : on distingue un dépôt solide au fond du tube.</p>' },
    { t: 'Les boissons du goûter', e: '<p>Classe ces boissons en deux colonnes, « mélange homogène » et « mélange hétérogène », puis justifie pour deux d’entre elles : sirop de menthe à l’eau, jus d’orange avec pulpe, eau sucrée, chocolat chaud avec de la poudre au fond de la tasse, thé sans les feuilles, eau pétillante avec ses bulles.</p>',
      c: '<p><b>Homogènes :</b> sirop de menthe à l’eau, eau sucrée, thé sans les feuilles. On ne distingue pas les constituants à l’œil nu.</p><p><b>Hétérogènes :</b> jus d’orange avec pulpe (on voit la pulpe), chocolat avec de la poudre au fond (on voit la poudre), eau pétillante (on voit les bulles de gaz).</p>' },
    { t: 'Le sable et le sel', e: '<p>Au retour de la plage, Inès a un mélange de sable et de sel. Elle veut récupérer le sable d’un côté et le sel de l’autre.</p><p>1) Rédige le protocole, étape par étape, en nommant le matériel.<br>2) Schématise et légende le montage de filtration.</p>',
      c: '<p>1) a) Mettre le mélange dans un <b>bécher</b>, ajouter de l’eau et agiter avec un <b>agitateur</b> : le sel se dissout, pas le sable.<br>b) Placer un <b>filtre</b> dans un <b>entonnoir</b> posé sur un <b>erlenmeyer</b>.<br>c) Verser le mélange sur le filtre : le <b>sable</b> est retenu dans le filtre, l’eau salée s’écoule dans l’erlenmeyer.<br>d) Chauffer l’eau salée dans un bécher pour faire <b>évaporer</b> l’eau.<br>e) Quand toute l’eau s’est évaporée, récupérer le <b>sel</b> au fond du bécher.</p><p>2)</p>' + FIGPC.filtration('eau + sable', 'eau salée') },
    { t: 'Quelle technique ?', e: '<p>Indique la technique la plus adaptée (décantation, filtration ou évaporation) :</p><p>1) retirer le marc d’un café ;<br>2) récupérer le sucre d’une eau sucrée ;<br>3) laisser la terre d’une eau boueuse tomber au fond d’un seau ;<br>4) récupérer le sel de l’eau de mer ;<br>5) retirer des grains de sable d’une eau.</p>',
      c: '<p>1) <b>Filtration</b> (le filtre retient le marc).<br>2) <b>Évaporation</b> (le sucre est dissous).<br>3) <b>Décantation</b>.<br>4) <b>Évaporation</b>, comme dans les marais salants.<br>5) <b>Filtration</b> (ou décantation si on a le temps).</p>' },
    { t: 'Certains mélanges peuvent-ils être dangereux ? (activité n°3)', e: '<p>Jules utilise souvent l’eau de Javel pour désinfecter. Hier, pour retirer le tartre de la cuvette des toilettes, il y a également versé un produit détartrant. Aussitôt, il a senti une très forte odeur de chlore. Il s’est mis à tousser et a fini par consulter son médecin.</p>' + FIGPC.photo('ch3-etiquettes', 'Étiquettes de l’eau de Javel et du détartrant') + '<p>Sur l’étiquette de l’eau de Javel : pictogrammes « corrosif » et « dangereux pour l’environnement », et la phrase « Ne pas utiliser en combinaison avec d’autres produits. Peut libérer des gaz dangereux (chlore). » Sur l’étiquette du détartrant (acide chlorhydrique) : pictogrammes « corrosif » et point d’exclamation.</p><p>1) Donne la signification des pictogrammes.<br>2) Comment se protéger quand on utilise ces produits ?<br>3) Pourquoi peut-on dire qu’il y a une transformation chimique lorsqu’on mélange ces liquides ?<br>4) Explique pourquoi il ne faut pas réaliser de mélanges de produits ménagers.</p>',
      c: '<p>1) Corrosif : <b>ça ronge</b>. Dangereux pour l’environnement : <b>ça pollue</b>. Point d’exclamation : produit irritant, <b>ça irrite</b>.</p><p>2) On porte des <b>gants</b> et des <b>lunettes</b>, on aère la pièce et on ne respire pas le produit.</p><p>3) Un <b>gaz</b> (à l’odeur de chlore) est apparu alors qu’il n’était pas présent au départ : c’est la définition d’une transformation chimique.</p><p>4) Le mélange de produits ménagers peut provoquer une transformation chimique et faire apparaître un <b>produit dangereux</b> pour la santé.</p><p class="compteur">Correction proposée par le site : compare-la avec celle faite en classe.</p>' },
  ],
};

// Chapitre 1 – Expérimenter en chimie (matériel et sécurité)
window.PC = window.PC || { chapitres: {} };
PC.chapitres.ch1 = {
  numero: 'Chapitre 1', titre: 'Expérimenter en chimie',
  cours: `
<h3>1. Le matériel de chimie</h3>
<p>En chimie, chaque objet a un <b>nom</b> et un <b>schéma</b> : un dessin simplifié, tracé au crayon à papier et à la règle. Il faut savoir reconnaître, nommer et schématiser le matériel.</p>
<p class="compteur">Sur chaque carte : à gauche le schéma, à droite la photo.</p>
<p><b>La verrerie courante</b></p>
${FIGPC.photos(['tube', 'becher', 'verrePied', 'ballonRond', 'ballonPlat', 'erlenmeyer', 'cristallisoir', 'ampoule', 'coupelle', 'entonnoir'])}
${FIGPC.photos(['potence', 'agitateur', 'spatule', 'pince'])}
<p><b>Le petit matériel :</b> une <b>potence</b> (elle tient le matériel en hauteur), un <b>agitateur</b> (pour mélanger), une <b>spatule</b> (pour prélever un solide en poudre), une <b>pince en bois</b> (pour tenir un tube à essais que l’on chauffe).</p>
<div class="retenir"><p><b>Pour mesurer une masse :</b> une <b>balance électronique</b>.</p>
<p><b>Pour mesurer des volumes :</b> une <b>éprouvette graduée</b>, une <b>fiole jaugée</b>, une <b>pipette</b>.</p>
<p><b>Pour chauffer :</b> un <b>chauffe-ballon</b>, un <b>bec électrique</b>.</p></div>
${FIGPC.photos(['balance', 'eprouvette', 'fiole', 'pipette', 'chauffeBallon', 'bec'])}
<div class="astuce"><p><b>Pour ne pas confondre :</b> le bécher a des bords droits, l’erlenmeyer est en forme de cône, le ballon est rond. La fiole jaugée a un long col avec un seul trait (le trait de jauge) ; l’éprouvette graduée a beaucoup de traits (les graduations).</p></div>

<h3>2. La sécurité en chimie</h3>
<p><b>a) Recommandations</b></p>
<p>Afin que les expériences se déroulent dans de bonnes conditions, il convient d’adopter certains gestes :</p>
<div class="def"><ul>
<li><b>Dégager</b> sa table pour pouvoir manipuler.</li>
<li>S’attacher les <b>cheveux</b> et porter une <b>blouse</b>.</li>
<li>Porter des <b>lunettes</b> pour se protéger les yeux et des <b>gants</b> pour les mains.</li>
<li><b>Écouter</b> les consignes du professeur avant de <b>toucher</b> à la verrerie.</li>
<li>Rester calme et <b>attentif</b> : expérimenter n’est pas un <b>jeu</b> !</li>
<li>Ne jamais <b>respirer</b>, <b>boire</b> ou <b>toucher</b> un produit chimique.</li>
<li>Ne pas se placer au-dessus d’un récipient qui <b>chauffe</b>.</li>
<li>Ne pas <b>diriger</b> un tube à essais que l’on chauffe vers son camarade.</li>
<li>Ne pas <b>mélanger</b> des produits inconnus.</li>
<li><b>Manipuler</b> proprement et <b>ranger</b> son matériel à la fin de l’expérience.</li>
<li><b>Ranger</b> son sac sous la paillasse.</li>
<li><b>Appeler</b> le professeur en cas de contact accidentel avec un produit chimique.</li>
</ul></div>
<p><b>b) Les symboles de danger</b></p>
<div class="retenir"><p>Les produits <b>chimiques</b> et produits <b>ménagers</b> présentent parfois des risques pour la santé et notre environnement. Sur les flacons sont présentés des <b>pictogrammes</b> qui permettent d’identifier le <b>danger</b> et de prendre des <b>précautions</b>.</p></div>
${FIGPC.pictos()}`,
  memo: [
    'Verrerie à reconnaître et à schématiser : tube à essais, bécher, verre à pied, ballon à fond rond, ballon à fond plat, erlenmeyer, cristallisoir, ampoule à décanter, coupelle, entonnoir avec filtre.',
    'Petit matériel : potence, agitateur, spatule, pince en bois.',
    'Mesurer une masse : balance électronique. Mesurer un volume : éprouvette graduée, fiole jaugée, pipette. Chauffer : chauffe-ballon, bec électrique.',
    'Avant de manipuler : table dégagée, sac sous la paillasse, cheveux attachés, blouse, lunettes, gants, et on écoute les consignes.',
    'Pendant : calme et attentif. Ne jamais respirer, boire ou toucher un produit chimique. Ne pas mélanger des produits inconnus.',
    'Quand on chauffe : ne pas se placer au-dessus du récipient, ne pas diriger le tube à essais vers un camarade.',
    'Après : ranger son matériel. En cas de contact avec un produit : appeler le professeur.',
    'Les pictogrammes sur les flacons permettent d’identifier le danger et de prendre des précautions.',
    'Neuf pictogrammes : inflammable (ça s’enflamme), comburant (ça fait brûler), sous pression (ça explose et ça brûle), explosif (ça explose), corrosif (ça ronge), dangereux pour l’environnement (ça pollue), irritant (ça irrite), nocif (c’est dangereux pour la santé), toxique (ça empoisonne).',
  ],
  competences: ['Reconnaître et nommer le matériel de chimie', 'Schématiser la verrerie au crayon à papier',
    'Choisir le bon instrument pour mesurer une masse, mesurer un volume ou chauffer',
    'Citer les règles de sécurité au laboratoire', 'Donner la signification des neuf pictogrammes de danger'],
  questions: [
    [FIGPC.v('becher') + '<h3>Quel est ce matériel ?</h3>', 'Un bécher', ['Un erlenmeyer', 'Une éprouvette graduée', 'Un cristallisoir'], 'Le bécher a des bords droits et un petit bec verseur.'],
    [FIGPC.v('erlenmeyer') + '<h3>Quel est ce matériel ?</h3>', 'Un erlenmeyer', ['Un bécher', 'Un ballon à fond plat', 'Une fiole jaugée'], 'L’erlenmeyer est en forme de cône, avec un col étroit.'],
    [FIGPC.v('tube') + '<h3>Quel est ce matériel ?</h3>', 'Un tube à essais', ['Une pipette', 'Une éprouvette graduée', 'Un agitateur'], 'Le tube à essais est un tube étroit à fond arrondi, sans graduation.'],
    [FIGPC.v('ballonRond') + '<h3>Quel est ce matériel ?</h3>', 'Un ballon à fond rond', ['Un ballon à fond plat', 'Une fiole jaugée', 'Une ampoule à décanter'], 'Son fond est arrondi : il ne tient pas debout tout seul.'],
    [FIGPC.v('ballonPlat') + '<h3>Quel est ce matériel ?</h3>', 'Un ballon à fond plat', ['Un ballon à fond rond', 'Un erlenmeyer', 'Un cristallisoir'], 'Son fond est aplati : on peut le poser sur la paillasse.'],
    [FIGPC.v('verrePied') + '<h3>Quel est ce matériel ?</h3>', 'Un verre à pied', ['Un entonnoir', 'Une coupelle', 'Un bécher'], 'Le verre à pied repose sur un pied, contrairement à l’entonnoir qui se termine par un tube.'],
    [FIGPC.v('cristallisoir') + '<h3>Quel est ce matériel ?</h3>', 'Un cristallisoir', ['Un bécher', 'Une coupelle', 'Un verre à pied'], 'Le cristallisoir est un récipient large et bas, à bords droits.'],
    [FIGPC.v('ampoule') + '<h3>Quel est ce matériel ?</h3>', 'Une ampoule à décanter', ['Une pipette', 'Une fiole jaugée', 'Un ballon à fond rond'], 'On la reconnaît à son robinet, en bas.'],
    [FIGPC.v('entonnoir') + '<h3>Quel est ce matériel ?</h3>', 'Un entonnoir avec filtre', ['Un verre à pied', 'Un erlenmeyer', 'Une ampoule à décanter'], 'Le filtre est dessiné le long des parois de l’entonnoir.'],
    [FIGPC.v('eprouvette') + '<h3>Quel est ce matériel ?</h3>', 'Une éprouvette graduée', ['Un tube à essais', 'Une fiole jaugée', 'Une pipette'], 'Elle porte des graduations et tient sur un pied.'],
    [FIGPC.v('fiole') + '<h3>Quel est ce matériel ?</h3>', 'Une fiole jaugée', ['Un ballon à fond plat', 'Un erlenmeyer', 'Une éprouvette graduée'], 'La fiole jaugée a un long col avec un seul trait : le trait de jauge.'],
    [FIGPC.v('coupelle') + '<h3>Quel est ce matériel ?</h3>', 'Une coupelle', ['Un cristallisoir', 'Une spatule', 'Un bécher'], 'La coupelle est une petite assiette creuse.'],
    ['Quel instrument utilise-t-on pour mesurer une masse ?', 'Une balance électronique', ['Une éprouvette graduée', 'Une fiole jaugée', 'Un chauffe-ballon'], 'La masse se mesure avec une balance.'],
    ['Lequel de ces instruments sert à mesurer un volume ?', 'Une éprouvette graduée', ['Une balance électronique', 'Une spatule', 'Une potence'], 'Pour mesurer des volumes : éprouvette graduée, fiole jaugée, pipette.'],
    ['Lequel de ces appareils sert à chauffer ?', 'Un bec électrique', ['Une pipette', 'Un cristallisoir', 'Une ampoule à décanter'], 'Pour chauffer : un chauffe-ballon ou un bec électrique.'],
    ['Avec quoi tient-on un tube à essais que l’on chauffe ?', 'Une pince en bois', ['La main', 'Une spatule', 'Un agitateur'], 'La pince en bois évite de se brûler.'],
    ['Quel objet sert à mélanger le contenu d’un bécher ?', 'Un agitateur', ['Une spatule', 'Une potence', 'Une coupelle'], ''],
    ['Quel objet sert à prélever un peu de solide en poudre ?', 'Une spatule', ['Une pipette', 'Un agitateur', 'Un entonnoir'], 'La pipette sert à prélever un liquide, la spatule un solide.'],
    ['Que doit-on porter pour se protéger les yeux ?', 'Des lunettes', ['Des gants', 'Une blouse', 'Rien, il suffit de faire attention'], 'Lunettes pour les yeux, gants pour les mains, blouse pour le corps et les vêtements.'],
    ['Que fait-on de ses cheveux longs avant de manipuler ?', 'On les attache', ['On les laisse détachés', 'On les mouille', 'On les met dans son col'], 'Les cheveux pourraient tremper dans un produit ou s’enflammer.'],
    ['Où range-t-on son sac pendant une expérience ?', 'Sous la paillasse', ['Sur la table', 'Sur ses genoux', 'Dans l’allée'], 'La table doit être dégagée pour pouvoir manipuler, et personne ne doit trébucher.'],
    ['Que ne doit-on jamais faire avec un produit chimique ?', 'Le respirer, le boire ou le toucher', ['Le verser dans un bécher', 'Lire son étiquette', 'Le ranger à la fin'], ''],
    ['Tu chauffes un tube à essais. Vers où diriges-tu son ouverture ?', 'Vers un endroit où il n’y a personne', ['Vers ton camarade', 'Vers ton visage, pour bien voir', 'Peu importe'], 'Le contenu peut être projeté : on ne dirige jamais le tube vers quelqu’un.'],
    ['Un produit chimique touche ta main par accident. Que fais-tu ?', 'J’appelle le professeur', ['Je continue l’expérience', 'J’essuie sur ma blouse sans rien dire', 'Je demande à mon voisin'], ''],
    ['Tu trouves deux flacons sans étiquette. Peux-tu les mélanger pour voir ?', 'Non, on ne mélange pas des produits inconnus', ['Oui, s’ils sont incolores', 'Oui, en petite quantité', 'Oui, avec des lunettes'], 'Certains mélanges sont dangereux.'],
    ['À quoi servent les pictogrammes sur les flacons ?', 'À identifier le danger et à prendre des précautions', ['À décorer l’étiquette', 'À indiquer le prix', 'À donner la date de fabrication'], ''],
    [FIGPC.picto('inflammable') + '<h3>Que signifie ce pictogramme ?</h3>', 'Produit inflammable : ça s’enflamme', ['Produit explosif : ça explose', 'Produit toxique : ça empoisonne', 'Produit corrosif : ça ronge'], 'Une flamme seule : le produit prend feu facilement.'],
    [FIGPC.picto('comburant') + '<h3>Que signifie ce pictogramme ?</h3>', 'Produit comburant : ça fait brûler', ['Produit inflammable : ça s’enflamme', 'Produit sous pression', 'Produit irritant : ça irrite'], 'Une flamme au-dessus d’un cercle : le produit fait brûler les autres.'],
    [FIGPC.picto('pression') + '<h3>Que signifie ce pictogramme ?</h3>', 'Produit sous pression : ça explose et ça brûle', ['Produit explosif : ça explose', 'Produit corrosif : ça ronge', 'Produit nocif'], 'Le dessin est une bouteille de gaz.'],
    [FIGPC.picto('irritant') + '<h3>Que signifie ce pictogramme ?</h3>', 'Produit irritant : ça irrite', ['Produit toxique : ça empoisonne', 'Produit nocif : c’est dangereux pour la santé', 'Produit comburant : ça fait brûler'], 'Le point d’exclamation.'],
    [FIGPC.picto('nocif') + '<h3>Que signifie ce pictogramme ?</h3>', 'Produit nocif : c’est dangereux pour la santé', ['Produit irritant : ça irrite', 'Produit explosif : ça explose', 'Produit dangereux pour l’environnement'], 'Le buste d’une personne avec une étoile sur la poitrine.'],
    ['Que signifie le pictogramme avec une tête de mort ?', 'Produit toxique : ça empoisonne', ['Produit corrosif : ça ronge', 'Produit irritant : ça irrite', 'Produit comburant : ça fait brûler'], ''],
    ['Un pictogramme montre un liquide qui attaque une main et une plaque. Que signifie-t-il ?', 'Produit corrosif : ça ronge', ['Produit toxique : ça empoisonne', 'Produit inflammable : ça s’enflamme', 'Produit sous pression'], ''],
    ['Un pictogramme montre un arbre mort et un poisson mort. Que signifie-t-il ?', 'Produit dangereux pour l’environnement : ça pollue', ['Produit nocif', 'Produit corrosif : ça ronge', 'Produit comburant : ça fait brûler'], ''],
    ['Quel mot résume un produit « comburant » ?', 'Ça fait brûler', ['Ça ronge', 'Ça pollue', 'Ça irrite'], 'Ne pas confondre avec inflammable (ça s’enflamme).'],
  ],
  exercices: [
    { t: 'Je schématise le matériel', e: '<p>Sur ton cahier, au crayon à papier et à la règle, dessine le schéma de : un tube à essais, un bécher, un erlenmeyer, un ballon à fond rond, un entonnoir avec filtre, une éprouvette graduée. Écris le nom sous chaque schéma.</p>',
      c: FIGPC.materiel(['tube', 'becher', 'erlenmeyer', 'ballonRond', 'entonnoir', 'eprouvette']) + '<p>Un schéma est simplifié : pas d’épaisseur du verre, pas de couleur, des traits droits tracés à la règle.</p>' },
    { t: 'Le bon outil', e: '<p>Quel matériel choisis-tu pour :</p><p>1) mesurer 50 mL d’eau ;<br>2) peser 20 g de sel ;<br>3) prélever un peu de sel dans son pot ;<br>4) mélanger le sel et l’eau dans un bécher ;<br>5) tenir un tube à essais que l’on chauffe ;<br>6) chauffer un ballon à fond rond ?</p>',
      c: '<p>1) Une <b>éprouvette graduée</b>.<br>2) Une <b>balance électronique</b>.<br>3) Une <b>spatule</b>.<br>4) Un <b>agitateur</b>.<br>5) Une <b>pince en bois</b>.<br>6) Un <b>chauffe-ballon</b>.</p>' },
    { t: 'Cherche les erreurs', e: '<p>Lina arrive en salle de chimie. Elle pose son sac sur la table, garde ses cheveux détachés et commence à verser un liquide dans un tube à essais pendant que le professeur explique. Elle chauffe le tube en le tenant à la main, l’ouverture tournée vers son voisin, puis elle sent le produit pour voir s’il a une odeur.</p><p>Relève toutes les erreurs de Lina et écris ce qu’elle aurait dû faire.</p>',
      c: '<ul><li>Sac sur la table → <b>ranger son sac sous la paillasse</b> et dégager sa table.</li><li>Cheveux détachés → <b>s’attacher les cheveux</b> (et porter une blouse).</li><li>Elle manipule pendant les explications → <b>écouter les consignes</b> avant de toucher à la verrerie.</li><li>Pas de lunettes ni de gants → <b>porter des lunettes et des gants</b>.</li><li>Tube tenu à la main → utiliser une <b>pince en bois</b>.</li><li>Ouverture vers son voisin → <b>ne pas diriger le tube</b> que l’on chauffe vers son camarade.</li><li>Elle sent le produit → <b>ne jamais respirer</b> un produit chimique.</li></ul>' },
    { t: 'Lire une étiquette', e: '<p>Sur une bouteille de déboucheur pour évier, on voit le pictogramme « produit corrosif ». Sur une bombe de laque pour cheveux, on voit « produit inflammable » et « produit sous pression ».</p><p>1) Que signifie chacun de ces trois pictogrammes ?<br>2) Quelle précaution prends-tu avec le déboucheur ?<br>3) Pourquoi ne faut-il pas utiliser la laque près d’une bougie allumée ?</p>',
      c: '<p>1) Corrosif : <b>ça ronge</b>. Inflammable : <b>ça s’enflamme</b>. Sous pression : <b>ça explose et ça brûle</b>.</p><p>2) Je protège mes mains avec des <b>gants</b> et mes yeux avec des <b>lunettes</b>, et je ne touche pas le produit.</p><p>3) Le produit est inflammable : près d’une flamme, il peut <b>prendre feu</b>.</p>' },
  ],
};

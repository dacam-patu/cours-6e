// Objectif 1 : Travailler comme un scientifique (activités 1-a et 1-b)
LECONS.chapitres.s1 = {
  numero: 'Objectif 1', titre: 'La démarche scientifique',
  cours: `
<h3>Être un Terrien, quelle chance !</h3>
${SV.photo('terrien', 'Des plastiques dans le Pacifique — un paysage des Seychelles')}
<p>En 2026, nous savons tous que notre planète est en danger pour plusieurs raisons (la pollution, l’extinction de beaucoup d’espèces…). Pour chercher des solutions, il faut d’abord <b>comprendre notre planète</b> et comment nous, êtres vivants, fonctionnons et sommes en lien direct avec elle.</p>
<div class="astuce"><p><b>Les 5 objectifs de l’année de 6e en SVT</b></p><ol>
<li>Travailler comme un scientifique.</li><li>Connaître et comprendre notre planète.</li><li>Connaître les besoins de l’être humain.</li>
<li>Comprendre comment l’être humain peut vivre grâce à la Terre.</li><li>Comprendre comment l’être humain se reproduit et peuple la planète.</li></ol></div>

<h3>1. Que veut dire SVT ?</h3>
<div class="def"><p><b>SVT</b> veut dire <b>Sciences de la Vie et de la Terre</b>.</p>
<p>Le scientifique qui étudie la <b>vie</b> est un <b>biologiste</b>. Le scientifique qui étudie la <b>Terre</b> est un <b>géologue</b>.</p></div>
<p>Un scientifique est d’abord une personne <b>curieuse</b>, qui <b>observe</b> et <b>se pose des questions</b> sur ce qui l’entoure.</p>

<h3>2. La démarche scientifique</h3>
<p>Le scientifique pratique une <b>démarche scientifique</b> (que nous appellerons <b>démarche d’investigation</b> au collège). Elle compte 7 étapes :</p>
${SV.demarche()}
<div class="retenir"><ol>
<li><b>OBSERVATION</b></li>
<li><b>PROBLÈME</b> : question qui est le point de départ de la démarche scientifique.</li>
<li><b>HYPOTHÈSES</b> : réponses possibles au problème (elles sont vraies ou fausses, on a le droit de se tromper d’hypothèse).</li>
<li><b>EXPÉRIENCES</b> : tests permettant de vérifier l’hypothèse (il faut aussi un témoin).</li>
<li><b>RÉSULTATS</b> : ce qu’on observe ou mesure à la fin de l’expérience.</li>
<li><b>INTERPRÉTATION</b> : explication des résultats.</li>
<li><b>CONCLUSION</b> : réponse au problème.</li>
</ol></div>
<div class="astuce"><p><b>Pour retenir l’ordre :</b> <b>O</b>n <b>P</b>eut <b>H</b>abilement <b>E</b>xpliquer <b>R</b>ien qu’en <b>I</b>nterprétant <b>C</b>orrectement (Observation, Problème, Hypothèses, Expériences, Résultats, Interprétation, Conclusion).</p></div>`,
  memo: [
    'SVT = Sciences de la Vie et de la Terre. Biologiste : étudie la vie. Géologue : étudie la Terre.',
    'Un scientifique est curieux, il observe et se pose des questions.',
    'Démarche scientifique (ou d’investigation) : 1 observation, 2 problème, 3 hypothèses, 4 expériences, 5 résultats, 6 interprétation, 7 conclusion.',
    'Problème : la question de départ. Hypothèse : une réponse possible, vraie ou fausse.',
    'Expérience : un test pour vérifier l’hypothèse, avec un témoin. Résultats : ce qu’on observe ou mesure.',
    'Interprétation : explication des résultats. Conclusion : réponse au problème.',
  ],
  competences: ['Dire ce que signifie SVT', 'Distinguer biologiste et géologue', 'Citer dans l’ordre les 7 étapes de la démarche scientifique', 'Définir chaque étape'],
  questions: [
    ['Que veut dire SVT ?', 'Sciences de la Vie et de la Terre', ['Sciences du Vivant et de la Technologie', 'Sciences de la Ville et de la Terre', 'Savoirs de la Vie et du Temps'], ''],
    ['Comment appelle-t-on le scientifique qui étudie la vie ?', 'Un biologiste', ['Un géologue', 'Un astronome', 'Un chimiste'], ''],
    ['Comment appelle-t-on le scientifique qui étudie la Terre ?', 'Un géologue', ['Un biologiste', 'Un géographe', 'Un physicien'], ''],
    ['Quelle est la première étape de la démarche scientifique ?', 'L’observation', ['L’hypothèse', 'La conclusion', 'L’expérience'], ''],
    ['Quelle est la dernière étape de la démarche scientifique ?', 'La conclusion', ['L’interprétation', 'Les résultats', 'Le problème'], ''],
    ['Qu’est-ce que le « problème » ?', 'La question qui est le point de départ de la démarche', ['Une erreur dans l’expérience', 'La réponse à la question', 'Ce qu’on mesure'], ''],
    ['Qu’est-ce qu’une hypothèse ?', 'Une réponse possible au problème', ['Une question', 'Le résultat d’une mesure', 'La réponse sûre et définitive'], 'Elle peut être vraie ou fausse.'],
    ['À quoi servent les expériences ?', 'À vérifier l’hypothèse', ['À poser le problème', 'À écrire la conclusion', 'À observer le paysage'], ''],
    ['Que sont les résultats ?', 'Ce qu’on observe ou mesure à la fin de l’expérience', ['L’explication de ce qu’on observe', 'La réponse au problème', 'Les réponses possibles'], ''],
    ['Qu’est-ce que l’interprétation ?', 'L’explication des résultats', ['La question de départ', 'Le test de l’hypothèse', 'Ce qu’on mesure'], ''],
    ['Qu’est-ce que la conclusion ?', 'La réponse au problème', ['Une réponse possible', 'Le test de l’hypothèse', 'La question de départ'], ''],
    ['Quelle étape vient juste après le problème ?', 'Les hypothèses', ['Les expériences', 'Les résultats', 'L’observation'], ''],
    ['Quelle étape vient juste après les expériences ?', 'Les résultats', ['L’interprétation', 'La conclusion', 'Les hypothèses'], ''],
    ['Quelle étape vient entre les résultats et la conclusion ?', 'L’interprétation', ['L’hypothèse', 'L’expérience', 'Le problème'], ''],
    ['A-t-on le droit de se tromper d’hypothèse ?', 'Oui, une hypothèse peut être vraie ou fausse', ['Non, jamais', 'Seulement une fois', 'Oui, mais il faut cacher l’erreur'], ''],
    ['Que faut-il prévoir en plus dans une expérience pour pouvoir comparer ?', 'Un témoin', ['Une conclusion', 'Un problème', 'Une deuxième hypothèse'], ''],
    ['Quel autre nom donne-t-on à la démarche scientifique au collège ?', 'La démarche d’investigation', ['La démarche d’observation', 'La démarche d’imagination', 'La démarche de rédaction'], ''],
    ['Combien d’étapes compte la démarche scientifique vue en classe ?', '7', ['5', '4', '10'], ''],
    ['« Les plantes ont peut-être besoin de lumière pour pousser. » De quelle étape s’agit-il ?', 'Une hypothèse', ['Un résultat', 'Une conclusion', 'Une observation'], 'C’est une réponse possible, pas encore vérifiée.'],
    ['« La plante dans le noir a jauni en 10 jours. » De quelle étape s’agit-il ?', 'Un résultat', ['Une hypothèse', 'Un problème', 'Une conclusion'], 'C’est ce qu’on observe à la fin de l’expérience.'],
  ],
  exercices: [
    { t: 'Les étapes dans l’ordre (activité 1-a)', e: '<p>Replace les mots dans l’ordre de la démarche scientifique, puis écris la définition de chacun : hypothèses / expériences / observation / conclusion / problème / interprétation / résultats.</p>',
      c: '<p>1) <b>Observation</b><br>2) <b>Problème</b> : question qui est le point de départ.<br>3) <b>Hypothèses</b> : réponses possibles au problème.<br>4) <b>Expériences</b> : tests permettant de vérifier l’hypothèse (avec un témoin).<br>5) <b>Résultats</b> : ce qu’on observe ou mesure à la fin de l’expérience.<br>6) <b>Interprétation</b> : explication des résultats.<br>7) <b>Conclusion</b> : réponse au problème.</p>' },
    { t: 'Les graines de Léa', e: '<p>Léa remarque que les graines oubliées dans un placard sec n’ont pas germé, alors que celles tombées dans le jardin humide ont germé. Elle se demande : « Les graines ont-elles besoin d’eau pour germer ? » Elle pense que oui. Elle place 10 graines sur du coton mouillé et 10 graines sur du coton sec. Une semaine plus tard, 9 graines ont germé sur le coton mouillé et aucune sur le coton sec. L’eau a donc permis la germination. Les graines ont besoin d’eau pour germer.</p><p>Retrouve dans ce texte les 7 étapes de la démarche scientifique.</p>',
      c: '<p><b>Observation :</b> les graines du placard sec n’ont pas germé, celles du jardin humide ont germé.<br><b>Problème :</b> les graines ont-elles besoin d’eau pour germer ?<br><b>Hypothèse :</b> oui, elles ont besoin d’eau.<br><b>Expérience :</b> 10 graines sur coton mouillé, 10 graines sur coton sec (le témoin).<br><b>Résultats :</b> 9 graines germées sur le coton mouillé, aucune sur le coton sec.<br><b>Interprétation :</b> c’est l’eau qui a permis la germination.<br><b>Conclusion :</b> les graines ont besoin d’eau pour germer.</p>' },
    { t: 'Ma question de scientifique', e: '<p>Quelle question t’es-tu déjà posée en observant la planète, l’environnement ou une espèce vivante (y compris l’être humain), pour laquelle tu ne connais pas encore la réponse ? Écris-la, puis propose une hypothèse.</p>',
      c: '<p>Exemple : <b>Problème :</b> pourquoi les feuilles des arbres tombent-elles en automne ? <b>Hypothèse :</b> peut-être parce qu’il y a moins de lumière et qu’il fait plus froid.</p><p>Il n’y a pas une seule bonne réponse : l’important est de poser une vraie question et de proposer une réponse possible.</p>' },
  ],
};

LECONS.chapitres.s2 = {
  numero: 'Objectif 1', titre: 'Mon environnement proche',
  cours: `
<h3>1. Observer l’environnement du collège</h3>
<p>Lors de la sortie dans la cour, on fait la liste des éléments que l’on voit ou que l’on entend, puis on les classe dans un tableau. Certains mots peuvent être classés dans deux colonnes.</p>
<div class="defile"><table>
<tr><th style="background:#ffd2a6">Éléments naturels</th><th style="background:#fff2a6">Éléments fabriqués par l’Homme</th><th style="background:#c9efc9">Élément vivant</th><th style="background:#cfe4ff">Élément non vivant</th></tr>
<tr><td>plantes, fleurs<br>oiseaux (pigeon, moineau)<br>mouche<br>eau<br>cailloux</td><td>bâtiments, banc, tables<br>panier de basket<br>poubelles, déchets<br>fontaine à eau<br>voile d’ombrage<br>gradins, panneau d’information</td><td>plantes, fleurs<br>oiseaux<br>mouche<br>humains</td><td>eau<br>cailloux</td></tr></table></div>
<div class="retenir"><p><b>On remarque</b> que, dans l’environnement du collège, ce sont les éléments fabriqués par l’Homme qui sont les plus nombreux.</p>
<p>Et un élément naturel peut être <b>vivant</b> ou <b>non vivant</b>.</p></div>
<p>On étudie les éléments naturels en <b>SVT</b> et les éléments créés par l’Homme (donc non naturels) en <b>Technologie</b>. Les éléments naturels non vivants sont étudiés en SVT et en Sciences physiques.</p>

<h3>2. Bilan</h3>
<div class="def"><p>L’<b>environnement</b> est l’ensemble des éléments qui nous entourent.</p>
<p>L’environnement est composé de 2 catégories d’éléments : les <b>éléments créés par l’Homme</b> et les <b>éléments naturels</b>.</p>
<p>Parmi les éléments naturels on distingue :</p>
<ul><li>les éléments naturels <b>vivants</b>, qui <b>naissent, se nourrissent, respirent, grandissent, se reproduisent et meurent</b>. On dit que les êtres vivants constituent la <b>« composante vivante »</b> de l’environnement ;</li>
<li>les éléments naturels <b>non vivants</b> : <b>l’eau, l’air et le sol</b>. On dit que ces éléments constituent la <b>« composante minérale »</b> de l’environnement.</li></ul>
<p>Pour séparer les groupes, on a utilisé des critères. Un <b>critère</b>, c’est ce que l’on utilise pour faire un choix.</p></div>

<h3>3. Classification des éléments de l’environnement</h3>
<div class="boites"><div class="boite" style="background:#f4f8fc"><b>ENVIRONNEMENT</b><div class="cote">
<div class="boite" style="background:#ffe9d3"><b>ÉLÉMENTS NATURELS</b><div class="cote">
<div class="boite" style="background:#dff5df"><b>VIVANT</b><span>pigeon</span><span>humains</span><span>plantes</span></div>
<div class="boite" style="background:#dcebff"><b>NON-VIVANT</b><span>eau</span><span>cailloux</span></div></div></div>
<div class="boite" style="background:#fff7c9"><b>ÉLÉMENTS CRÉÉS PAR L’HOMME</b><span>bâtiments, bancs, tables</span><span>panneau de basket, poubelles</span><span>fontaine à eau, déchets</span><span>voile d’ombrage</span></div>
</div></div></div>`,
  memo: [
    'L’environnement est l’ensemble des éléments qui nous entourent.',
    'Deux catégories : les éléments créés par l’Homme et les éléments naturels.',
    'Les éléments naturels sont vivants ou non vivants.',
    'Un être vivant naît, se nourrit, respire, grandit, se reproduit et meurt : c’est la composante vivante.',
    'Les éléments naturels non vivants sont l’eau, l’air et le sol : c’est la composante minérale.',
    'Un critère, c’est ce que l’on utilise pour faire un choix (pour classer).',
    'Éléments naturels : SVT. Éléments créés par l’Homme : Technologie.',
  ],
  competences: ['Définir l’environnement', 'Classer un élément : naturel ou créé par l’Homme', 'Classer un élément naturel : vivant ou non vivant', 'Citer ce que fait un être vivant', 'Définir composante vivante, composante minérale et critère'],
  questions: [
    ['Qu’est-ce que l’environnement ?', 'L’ensemble des éléments qui nous entourent', ['Seulement la nature', 'Seulement les animaux', 'Seulement les bâtiments'], ''],
    ['Quelles sont les 2 catégories d’éléments de l’environnement ?', 'Les éléments créés par l’Homme et les éléments naturels', ['Les animaux et les plantes', 'L’eau et l’air', 'Les solides et les liquides'], ''],
    ['Un pigeon est un élément…', 'naturel vivant', ['naturel non vivant', 'créé par l’Homme', 'minéral'], ''],
    ['Un caillou est un élément…', 'naturel non vivant', ['naturel vivant', 'créé par l’Homme', 'vivant'], ''],
    ['Un banc est un élément…', 'créé par l’Homme', ['naturel vivant', 'naturel non vivant', 'de la composante minérale'], ''],
    ['L’eau est un élément…', 'naturel non vivant', ['naturel vivant', 'créé par l’Homme', 'de la composante vivante'], ''],
    ['Une plante est un élément…', 'naturel vivant', ['naturel non vivant', 'créé par l’Homme', 'minéral'], 'Une plante naît, se nourrit, respire, grandit, se reproduit et meurt.'],
    ['Quels sont les éléments de la « composante minérale » ?', 'L’eau, l’air et le sol', ['Les plantes et les animaux', 'Les bâtiments et les bancs', 'Les humains'], ''],
    ['Que forment les êtres vivants dans l’environnement ?', 'La composante vivante', ['La composante minérale', 'Les éléments créés par l’Homme', 'Le sol'], ''],
    ['Laquelle de ces listes décrit un être vivant ?', 'Il naît, se nourrit, respire, grandit, se reproduit et meurt', ['Il bouge, fait du bruit et brille', 'Il est fabriqué, utilisé puis jeté', 'Il coule, s’évapore et gèle'], ''],
    ['Qu’est-ce qu’un critère ?', 'Ce que l’on utilise pour faire un choix', ['Un être vivant', 'Un élément non vivant', 'Un outil de mesure'], ''],
    ['Dans quelle matière étudie-t-on les éléments créés par l’Homme ?', 'En Technologie', ['En SVT', 'En Histoire', 'En Français'], ''],
    ['Dans quelle matière étudie-t-on les éléments naturels vivants ?', 'En SVT', ['En Technologie', 'En Mathématiques', 'En Arts plastiques'], ''],
    ['Dans l’environnement du collège, quels éléments sont les plus nombreux ?', 'Les éléments fabriqués par l’Homme', ['Les éléments naturels vivants', 'Les éléments naturels non vivants', 'Les animaux'], ''],
    ['Un élément naturel est-il toujours vivant ?', 'Non, il peut être vivant ou non vivant', ['Oui, toujours', 'Non, jamais', 'Seulement s’il bouge'], 'L’eau et les cailloux sont naturels mais non vivants.'],
    ['Parmi ces éléments, lequel est naturel ?', 'Une mouche', ['Une poubelle', 'Une fontaine à eau', 'Un panneau d’information'], ''],
    ['Parmi ces éléments, lequel est fabriqué par l’Homme ?', 'Un voile d’ombrage', ['Un moineau', 'Une fleur', 'Un caillou'], ''],
    ['L’air fait partie de…', 'la composante minérale', ['la composante vivante', 'les éléments créés par l’Homme', 'aucune catégorie'], ''],
  ],
  exercices: [
    { t: 'Je classe (activité 1-b)', e: '<p>Classe ces éléments dans un tableau à quatre colonnes (éléments naturels / éléments fabriqués par l’Homme / élément vivant / élément non vivant). Certains mots vont dans deux colonnes : plantes, banc, eau, pigeon, cailloux, poubelles, mouche, bâtiments, fleurs, fontaine à eau, panier de basket, voile d’ombrage.</p>',
      c: '<p><b>Éléments naturels :</b> plantes, fleurs, pigeon, mouche, eau, cailloux.<br><b>Éléments fabriqués par l’Homme :</b> banc, poubelles, bâtiments, fontaine à eau, panier de basket, voile d’ombrage.<br><b>Élément vivant :</b> plantes, fleurs, pigeon, mouche.<br><b>Élément non vivant :</b> eau, cailloux.</p><p>On remarque qu’un élément naturel peut être vivant ou non vivant.</p>' },
    { t: 'Vivant ou non vivant ?', e: '<p>1) Cite les six choses que fait un être vivant au cours de sa vie.<br>2) Un robot aspirateur se déplace tout seul. Est-ce un être vivant ? Justifie avec les critères.<br>3) Un arbre ne se déplace pas. Est-ce un être vivant ? Justifie.</p>',
      c: '<p>1) Il <b>naît</b>, <b>se nourrit</b>, <b>respire</b>, <b>grandit</b>, <b>se reproduit</b> et <b>meurt</b>.</p><p>2) Non : il ne naît pas, ne se nourrit pas, ne respire pas, ne grandit pas et ne se reproduit pas. C’est un élément créé par l’Homme.</p><p>3) Oui : l’arbre naît (d’une graine), se nourrit, respire, grandit, se reproduit et meurt. Se déplacer n’est pas un critère du vivant.</p>' },
    { t: 'Dans mon jardin ou ma rue', e: '<p>Observe ton jardin, ta rue ou la vue depuis ta fenêtre. Fais la liste de dix éléments, puis dessine le schéma « Classification des éléments de l’environnement » (boîtes emboîtées) et places-y tes dix éléments.</p>',
      c: '<p>Ton schéma doit avoir une grande boîte ENVIRONNEMENT contenant deux boîtes : ÉLÉMENTS NATURELS (elle-même partagée en VIVANT et NON-VIVANT) et ÉLÉMENTS CRÉÉS PAR L’HOMME.</p><p>Exemple : vivant → chat, arbre, herbe, moineau ; non vivant → eau de pluie, cailloux, air ; créés par l’Homme → voiture, lampadaire, maison.</p>' },
  ],
};

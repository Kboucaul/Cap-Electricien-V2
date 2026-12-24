/**
 * Espace détente
 *
 * Anecdotes sur l'histoire de l'électricité (ANEC), lecture une par une.
 */

const ANEC = [
  [
    'Histoire',
    'Le mot vient de l’ambre',
    'Le mot « électricité » vient du grec ēlektron, qui désigne l’ambre. Dès l’Antiquité, on avait remarqué qu’un morceau d’ambre frotté attire les brins de paille : c’est de l’électricité statique.'
  ],
  [
    'Histoire',
    'La pile de Volta',
    'En 1800, l’Italien Alessandro Volta empile des disques de zinc et de cuivre séparés par du carton imbibé d’eau salée : c’est la première pile électrique. Le volt porte son nom.'
  ],
  [
    'Histoire',
    'Les cuisses de grenouille de Galvani',
    'Dans les années 1780, Luigi Galvani voit des cuisses de grenouille se contracter au contact de métaux. Il croit à une « électricité animale ». Volta lui répond avec sa pile… et le verbe « galvaniser » est resté.'
  ],
  [
    'Histoire',
    'Le cerf-volant de Franklin',
    'En 1752, Benjamin Franklin aurait fait voler un cerf-volant sous l’orage pour prouver que la foudre est électrique. On ne sait pas s’il l’a vraiment fait comme on le raconte, mais il a bien inventé le paratonnerre.'
  ],
  [
    'Histoire',
    'Ohm, mal accueilli',
    'Quand Georg Simon Ohm publie sa loi en 1827, elle est d’abord mal reçue par les savants allemands. Aujourd’hui, U = R × I est la première formule qu’apprend tout électricien.'
  ],
  [
    'Histoire',
    'Faraday et l’induction',
    'En 1831, Michael Faraday découvre qu’un aimant qui bouge près d’une bobine crée un courant. C’est le principe de tous les alternateurs et transformateurs. Faraday avait quitté l’école très jeune et commencé comme apprenti relieur.'
  ],
  [
    'Histoire',
    'La guerre des courants',
    'À la fin du XIXe siècle, Edison défend le courant continu, Westinghouse et Tesla l’alternatif. L’alternatif gagne : grâce au transformateur, on peut élever la tension pour transporter l’énergie loin avec peu de pertes.'
  ],
  [
    'Histoire',
    'La première centrale d’Edison',
    'En 1882, Thomas Edison met en service la centrale de Pearl Street à New York, l’une des premières à vendre de l’électricité à des clients. Elle produisait… du courant continu.'
  ],
  [
    'Histoire',
    'L’avenue de l’Opéra illuminée',
    'En 1878, l’avenue de l’Opéra à Paris est éclairée par des « bougies Jablochkoff », des lampes à arc électrique. Les Parisiens viennent en foule admirer cette lumière nouvelle.'
  ],
  [
    'Histoire',
    'La houille blanche',
    'L’ingénieur Aristide Bergès équipe une chute d’eau près de Grenoble dans les années 1860 et popularise l’expression « houille blanche » pour parler de l’énergie hydraulique. Les Alpes deviennent un berceau de l’hydroélectricité.'
  ],
  [
    'Histoire',
    'La Fée Électricité',
    'Pour l’Exposition internationale de Paris en 1937, Raoul Dufy peint « La Fée Électricité », une fresque d’environ 600 m² qui raconte l’histoire de l’électricité. On peut la voir au musée d’Art moderne de Paris.'
  ],
  [
    'Histoire',
    'La Jamais Contente',
    'En 1899, la première voiture à dépasser 100 km/h était… électrique ! Elle s’appelait « La Jamais Contente » et était pilotée par le Belge Camille Jenatzy.'
  ],
  [
    'Histoire',
    'Le cartel Phœbus',
    'En 1924, de grands fabricants d’ampoules s’entendent pour limiter la durée de vie des lampes à incandescence à environ 1 000 heures. C’est l’un des exemples les plus cités d’obsolescence programmée.'
  ],
  [
    'Histoire',
    'L’ampoule centenaire',
    'Dans une caserne de pompiers de Livermore, en Californie, une ampoule à incandescence brille presque sans interruption depuis 1901. Elle a même sa webcam !'
  ],
  [
    'Histoire',
    'La supraconductivité',
    'En 1911, le physicien néerlandais Heike Kamerlingh Onnes découvre qu’à très basse température, le mercure n’a plus aucune résistance électrique : c’est la supraconductivité.'
  ],
  [
    'Histoire',
    'Un ampère tout neuf',
    'Depuis le 20 mai 2019, l’ampère est défini à partir de la charge de l’électron, une constante de la nature. Avant, on le définissait avec la force entre deux fils infiniment longs… difficile à réaliser en atelier !'
  ],
  [
    'Histoire',
    'Du mho au siemens',
    'L’unité de conductance, l’inverse de la résistance, s’est longtemps appelée le « mho » : ohm écrit à l’envers. Aujourd’hui, on dit le siemens (S).'
  ],
  [
    'Histoire',
    'Hertz et les ondes',
    'Vers 1887, Heinrich Hertz prouve l’existence des ondes électromagnétiques. Le hertz, unité de fréquence, porte son nom. Nos 50 Hz, c’est 50 allers-retours du courant par seconde.'
  ],
  [
    'Nature',
    'La foudre, plus chaude que le Soleil',
    'Un éclair peut chauffer l’air à environ 30 000 °C, plusieurs fois la température de la surface du Soleil. C’est cette dilatation brutale de l’air qui produit le tonnerre.'
  ],
  [
    'Nature',
    'Des éclairs partout',
    'La foudre frappe la Terre environ 40 à 50 fois par seconde. Le courant d’un éclair atteint en moyenne plusieurs dizaines de milliers d’ampères, pendant quelques microsecondes.'
  ],
  [
    'Nature',
    'L’anguille électrique',
    'L’anguille électrique n’est pas une anguille mais un poisson-couteau. En 2019, des chercheurs ont décrit une espèce capable de produire des décharges jusqu’à 860 V, un record dans le monde animal.'
  ],
  [
    'Nature',
    'L’oiseau sur le fil',
    'Un oiseau peut se poser sur une ligne sous tension sans risque : ses deux pattes sont au même potentiel, aucune tension ne le traverse. S’il touchait en même temps deux fils, ou un fil et un poteau, ce serait une autre histoire.'
  ],
  [
    'Nature',
    'Le choc de la poignée de porte',
    'La petite décharge qu’on reçoit en touchant une poignée après avoir marché sur une moquette peut dépasser plusieurs milliers de volts. Elle ne fait pas de mal parce que l’énergie est minuscule.'
  ],
  [
    'Physique',
    'Les électrons avancent… lentement',
    'Dans un fil, les électrons avancent très lentement : souvent moins d’un millimètre par seconde. Mais le « signal » se propage presque à la vitesse de la lumière, c’est pour ça que la lampe s’allume tout de suite.'
  ],
  [
    'Physique',
    'Le joule, un brasseur',
    'James Prescott Joule, qui a montré le lien entre travail et chaleur, était aussi le fils d’un riche brasseur. Il faisait ses expériences de précision… comme on soigne une bonne bière.'
  ],
  [
    'Physique',
    'Kirchhoff, étudiant',
    'Gustav Kirchhoff a énoncé ses célèbres lois des nœuds et des mailles en 1845, alors qu’il était encore étudiant.'
  ],
  [
    'Au quotidien',
    '50 Hz ici, 60 Hz là-bas',
    'L’Europe vit en 50 Hz, l’Amérique du Nord en 60 Hz. Le Japon a les deux : l’est du pays est en 50 Hz et l’ouest en 60 Hz, un héritage de matériels achetés en Allemagne et aux États-Unis.'
  ],
  [
    'Au quotidien',
    'La prise française',
    'La prise française (type E) a la particularité d’avoir la broche de terre sur la prise murale et non sur la fiche. La prise allemande « Schuko » (type F) utilise des lames de terre sur les côtés.'
  ],
  [
    'Au quotidien',
    'La tour Eiffel scintille',
    'Depuis le passage à l’an 2000, la tour Eiffel scintille chaque heure à la tombée de la nuit grâce à 20 000 ampoules qui clignotent pendant cinq minutes.'
  ],
  [
    'Au quotidien',
    'Pourquoi 30 mA ?',
    'Le différentiel des logements déclenche à 30 mA car au-delà, un courant qui traverse le corps peut provoquer une paralysie respiratoire puis une fibrillation du cœur. Ce petit appareil sauve des vies tous les jours.'
  ],
  [
    'Au quotidien',
    'Des millions de Linky',
    'Plus de 35 millions de compteurs communicants Linky ont été installés en France. Ils transmettent les index à distance par la technologie CPL : les données circulent dans les câbles électriques eux-mêmes.'
  ],
  [
    'Au quotidien',
    'Le réseau de transport',
    'En France, le réseau de transport d’électricité géré par RTE compte plus de 100 000 km de lignes à haute et très haute tension, jusqu’à 400 000 V.'
  ],
  [
    'Au quotidien',
    'L’électricité nucléaire',
    'La première centrale nucléaire à fournir de l’électricité à un réseau a démarré en 1954 à Obninsk, en URSS. En France, le nucléaire produit aujourd’hui environ les deux tiers de l’électricité.'
  ],
  [
    'Au quotidien',
    'Une ampoule LED économe',
    'Une lampe LED de 9 W éclaire à peu près autant qu’une ancienne ampoule à incandescence de 60 W. L’ancienne ampoule transformait plus de 90 % de son énergie en chaleur.'
  ],
  [
    'Le métier',
    'Pourquoi un éclair ?',
    'Le symbole des électriciens, l’éclair, vient de la foudre, longtemps vue comme la manifestation d’un dieu : Zeus chez les Grecs, Jupiter chez les Romains.'
  ],
  [
    'Le métier',
    'L’habilitation',
    'L’habilitation électrique est encadrée en France par la norme NF C 18-510. Les lettres et chiffres (B1V, BR, BC…) disent ce que tu as le droit de faire : le « B » pour la basse tension, le « H » pour la haute.'
  ],
  [
    'Le métier',
    'Le vert-jaune intouchable',
    'Le conducteur vert-jaune est réservé à la protection (la terre). Il est interdit de l’utiliser pour autre chose, même s’il manque un fil : c’est l’une des règles les plus sacrées du métier.'
  ],
  [
    'Le métier',
    'Exposition de 1881',
    'En 1881, Paris accueille la première Exposition internationale d’électricité. On y présente des lampes, des dynamos et même un tramway électrique. C’est aussi là que les premières unités électriques internationales sont discutées.'
  ]
];
function zen(back = home) {
  const st =
    S.zen || (S.zen = { i: withSeed(+today().replace(/-/g, ''), () => ri(0, ANEC.length - 1)), read: [] });
  const draw = () => {
    const [cat, t, txt] = ANEC[st.i];
    if (!st.read.includes(st.i)) {
      st.read.push(st.i);
      save();
    }
    app.innerHTML = `<div class="wrap" style="--c:#8d6e63;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
  <header class="mhead"><h2>Espace détente</h2><p style="margin:6px 0 0;font-weight:700">Pas de note, pas de chrono. Juste des histoires d'électricité. ${st.read.length} / ${ANEC.length} lues.</p></header>
  <article class="anec"><span class="tag">${esc(cat)}</span><h3>${esc(t)}</h3><p>${anecTxt(txt)}</p><small>${st.i + 1} / ${ANEC.length}</small></article>
  <div class="acts" style="justify-content:center"><button class="btn" id="pv">◀ Précédente</button><button class="btn" id="rd">Au hasard</button><button class="btn y" id="nx">Suivante ▶</button></div>
  <div class="games" style="margin-top:14px"><button class="game" id="yt"><span class="gi">${ic('play')}</span><span><b>Envie de vidéos ?</b><small>l'espace lecteur : Les Disjonctés et tes chaînes</small></span></button></div></div>`;
    anecLie($('.anec'));
    $('#bk').onclick = () => go(back);
    $('#yt').onclick = () => go(() => lecteur(() => zen(back)));
    $('#pv').onclick = () => {
      st.i = (st.i + ANEC.length - 1) % ANEC.length;
      draw();
    };
    $('#nx').onclick = () => {
      st.i = (st.i + 1) % ANEC.length;
      draw();
    };
    $('#rd').onclick = () => {
      const unread = ANEC.map((_, k) => k).filter(k => !st.read.includes(k) && k !== st.i);
      st.i = unread.length ? pick(unread) : ri(0, ANEC.length - 1);
      draw();
    };
  };
  draw();
}

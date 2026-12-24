/**
 * Anecdotes : les mots et les noms expliqués
 *
 * ANEC_MOTS : [ce qui est écrit dans l'anecdote, l'explication, animation liée (facultatif)].
 * anecTxt(texte) rend le texte avec ces mots à toucher ; anecLie(hôte) affiche l'explication juste dessous.
 */
const ANEC_MOTS = [
  [
    'l’expérience d’Ørsted',
    'En 1820, le Danois Hans Christian Ørsted fait passer un courant dans un fil, à côté d’une boussole : l’aiguille se met à tourner. C’est la première preuve qu’un courant crée un champ magnétique. Les moteurs, les relais et les contacteurs marchent grâce à ça.',
    'contacteur'
  ],
  [
    'l’ambre',
    'De la résine d’arbre, durcie pendant des millions d’années. Jaune orangé, on en fait des bijoux.'
  ],
  [
    'électricité statique',
    'Des charges qui s’accumulent sur un objet frotté, sans circuler. Elles partent d’un coup quand on touche du métal.'
  ],
  ['ēlektron', 'Se prononce « élektrone ». C’est aussi de là que vient le mot électron.'],
  [
    '« galvaniser »',
    'Aujourd’hui, galvaniser l’acier, c’est le couvrir de zinc pour qu’il ne rouille pas : les chemins de câbles et les tubes en sont souvent faits.'
  ],
  [
    'paratonnerre',
    'Une pointe métallique sur le toit, reliée à la terre. Elle offre à la foudre un chemin direct vers le sol.'
  ],
  [
    'paratonnerres',
    'Une pointe métallique sur le toit, reliée à la terre. Elle offre à la foudre un chemin direct vers le sol.'
  ],
  [
    'alternateurs',
    'Des machines qui transforment une rotation en courant alternatif. Il y en a dans les centrales, et un sous le capot des voitures à essence.',
    'centrale'
  ],
  [
    'apprenti relieur',
    'Le relieur coud et couvre les livres. Faraday lisait tout ce qu’il reliait, et il a appris la science comme ça.'
  ],
  [
    'transformateurs',
    'Deux bobines autour d’un même noyau de fer. Ils montent ou descendent la tension, seulement en alternatif.',
    'transfo'
  ],
  [
    'transformateur',
    'Deux bobines autour d’un même noyau de fer. Il monte ou descend la tension, seulement en alternatif.',
    'transfo'
  ],
  [
    'courant continu',
    'Il circule toujours dans le même sens : pile, batterie, panneau solaire.',
    'alternatif'
  ],
  [
    'Westinghouse',
    'George Westinghouse, industriel américain. Il a racheté les brevets de Tesla et misé sur l’alternatif.',
    'alternatif'
  ],
  [
    'lampes à arc',
    'La lumière vient d’un arc électrique qui jaillit entre deux tiges de charbon. Très forte, mais trop violente pour une maison.'
  ],
  [
    'lampes à incandescence',
    'Un filament chauffé à blanc par le courant. Il éclaire un peu, et chauffe beaucoup.',
    'lumens'
  ],
  [
    'ampoule à incandescence',
    'Un filament chauffé à blanc par le courant. Elle éclaire un peu, et chauffe beaucoup.',
    'lumens'
  ],
  [
    'lampe à incandescence',
    'Un filament chauffé à blanc par le courant. Elle éclaire un peu, et chauffe beaucoup.',
    'lumens'
  ],
  [
    'ampoules à incandescence',
    'Un filament chauffé à blanc par le courant. Elles éclairent un peu, et chauffent beaucoup.',
    'lumens'
  ],
  [
    'énergie hydraulique',
    'La force de l’eau qui descend. Elle pousse une turbine, qui entraîne un alternateur.',
    'centrale'
  ],
  ['hydroélectricité', 'L’électricité produite par la force de l’eau.', 'centrale'],
  ['obsolescence programmée', 'Fabriquer un objet pour qu’il s’use vite, et qu’on en rachète un.'],
  [
    'la charge de l’électron',
    'Chaque électron porte une toute petite quantité d’électricité, toujours la même. Un ampère, c’est environ 6 milliards de milliards d’électrons qui passent chaque seconde.',
    'tension'
  ],
  ['conductance', 'La facilité à laisser passer le courant. C’est 1 divisé par la résistance.', 'ohm'],
  [
    'ondes électromagnétiques',
    'La radio, le Wi-Fi, les micro-ondes, la lumière : tout cela est la même chose, à des fréquences différentes.'
  ],
  [
    'onde électromagnétique',
    'La radio, le Wi-Fi, les micro-ondes, la lumière : tout cela est la même chose, à des fréquences différentes.'
  ],
  [
    'au même potentiel',
    'Au même niveau électrique. Sans différence entre deux points, il n’y a pas de tension, donc pas de courant.',
    'equipot'
  ],
  [
    'lois des nœuds et des mailles',
    'Au croisement de plusieurs fils, tout ce qui arrive repart. Et dans une boucle, la tension du générateur est partagée entre les appareils.',
    'noeud'
  ],
  [
    'fibrillation',
    'Le cœur tremble au lieu de battre : il ne pompe plus le sang. Il faut masser tout de suite, et un défibrillateur.',
    'seuils'
  ],
  [
    'défibrillations',
    'Un choc électrique bref qui arrête un cœur en train de trembler, pour qu’il reparte au bon rythme.',
    'secours'
  ],
  [
    'CPL',
    'Courant porteur en ligne : des informations ajoutées sur les fils du 230 volts, sans câble en plus.'
  ],
  [
    'les index',
    'Le nombre de kilowattheures affiché par le compteur. La différence entre deux relevés donne ce que tu as consommé.',
    'energie'
  ],
  [
    'RTE',
    'Réseau de transport d’électricité : l’entreprise qui gère les grands pylônes, à partir de 63 000 volts. Enedis s’occupe du reste, jusqu’au compteur.',
    'chemin'
  ],
  ['dynamos', 'Des génératrices : on tourne, elles donnent du courant continu.'],
  ['une dynamo', 'Une génératrice : on tourne, elle donne du courant continu.'],
  [
    'condensateurs',
    'Un composant qui garde des charges entre deux plaques, puis les rend. Il y en a dans les alimentations et pour démarrer certains moteurs.'
  ],
  ['l’abbé Nollet', 'Un physicien français du XVIIIe siècle, célèbre pour ses expériences faites en public.'],
  [
    'une balance de torsion',
    'Une tige suspendue à un fil très fin. La force fait tordre le fil : plus il tourne, plus la force est grande.'
  ],
  ['charge électrique', 'Une quantité d’électricité. Un coulomb, c’est un ampère pendant une seconde.'],
  ['« What hath God wrought »', 'Une phrase de la Bible : « Voilà ce que Dieu a fait. »'],
  [
    'télégraphique officiel',
    'Le télégraphe envoie des messages codés, par petites impulsions de courant dans un fil. C’est l’ancêtre du téléphone.'
  ],
  [
    'câble télégraphique',
    'Le télégraphe envoie des messages codés, par petites impulsions de courant dans un fil. C’est l’ancêtre du téléphone.'
  ],
  [
    'champ tournant',
    'Trois bobines décalées, trois phases décalées : le champ magnétique tourne tout seul, et entraîne le rotor.',
    'champ'
  ],
  [
    'General Electric',
    'La grande entreprise née de celle d’Edison. Elle défendait plutôt le courant continu.'
  ],
  ['accumulateur', 'Une batterie qu’on peut recharger, au lieu d’une pile qu’on jette.'],
  [
    'effet photovoltaïque',
    'La lumière met des électrons en mouvement dans un matériau : c’est du courant, sans rien qui tourne.',
    'cellule'
  ],
  [
    'effet photoélectrique',
    'La lumière arrive par petits grains, les photons. Chacun peut arracher un électron à un métal.',
    'cellule'
  ],
  [
    'silicium',
    'Un élément tiré du sable. Il sert à faire les panneaux solaires et les puces électroniques.',
    'cellule'
  ],
  [
    'diode électroluminescente',
    'C’est le nom complet de la LED : un composant qui éclaire quand le courant passe dans le bon sens.'
  ],
  [
    'magnétron de radar',
    'Un tube qui fabrique des micro-ondes. Il y en a un dans chaque four à micro-ondes.'
  ],
  [
    '« saut de fréquence »',
    'L’émetteur et le récepteur changent de fréquence ensemble, sans arrêt. Impossible à brouiller si on ne connaît pas l’ordre.'
  ],
  ['nœud sinusal', 'Un petit groupe de cellules, en haut du cœur, qui donne le rythme.'],
  [
    'électrocardiogramme',
    'Le tracé de l’activité électrique du cœur, relevé par des électrodes collées sur la peau.'
  ],
  [
    'aimants supraconducteurs',
    'Des bobines si froides qu’elles n’ont plus aucune résistance : énormément de courant, et pas d’échauffement.'
  ],
  [
    'bobine supraconductrice',
    'Une bobine si froide qu’elle n’a plus aucune résistance : énormément de courant, et pas d’échauffement.'
  ],
  [
    'supraconductivité',
    'Plus de résistance du tout : le courant tourne sans chauffer, et sans perte.',
    'joule'
  ],
  [
    'CERN',
    'Un grand laboratoire près de Genève, où l’on fait se percuter des particules pour comprendre la matière.'
  ],
  ['l’hélium liquide', 'L’hélium devient liquide à −269 °C. C’est le meilleur moyen de refroidir autant.'],
  [
    'usine marémotrice',
    'La mer monte et descend, elle traverse des turbines dans les deux sens.',
    'centrale'
  ],
  [
    'L’EPR',
    'Un modèle récent de réacteur nucléaire à eau sous pression, plus puissant que les précédents.',
    'centrale'
  ],
  [
    '240 MW',
    'Mégawatts : des millions de watts. 240 MW, c’est 240 000 radiateurs de 1 000 watts.',
    'puissance'
  ],
  [
    'caténaire',
    'Le câble tendu au-dessus des voies. Le train y prend son courant, qui revient par les rails.'
  ],
  [
    'panne en cascade',
    'Une ligne coupe, son courant passe par les voisines. Trop chargées, elles coupent à leur tour, et ainsi de suite.'
  ],
  ['VAT', 'Vérificateur d’absence de tension. On le teste avant et après, à chaque fois.', 'vat'],
  [
    'particules électriquement chargées',
    'Surtout des électrons, éjectés par le Soleil. C’est le « vent solaire ».'
  ],
  ['jusqu’à 860 V', 'Le courant est bref et faible, mais le choc suffit à assommer une proie.'],
  [
    'décharge d’une bouteille de Leyde',
    'Un bocal tapissé de métal, chargé d’électricité statique. Quand on le touche, tout part d’un coup.'
  ]
];
/** Texte d'une anecdote, avec ses mots à toucher (une fois chacun, les plus longs d'abord). */
function anecTxt(t) {
  const P = [];
  ANEC_MOTS.map((m, i) => [m[0], i])
    .sort((a, b) => b[0].length - a[0].length)
    .forEach(([w, i]) => {
      const k = t.indexOf(w);
      if (k < 0 || P.some(p => k < p[1] && k + w.length > p[0])) return;
      if (/[a-zà-ÿ]/i.test(t[k - 1] || ' ') || /[a-zà-ÿ]/i.test(t[k + w.length] || ' ')) return;
      P.push([k, k + w.length, i]);
    });
  P.sort((a, b) => a[0] - b[0]);
  let h = '',
    c = 0;
  P.forEach(([a, b, i]) => {
    h += esc(t.slice(c, a)) + `<span class="an-mot" role="button" tabindex="0" data-mot="${i}">${esc(t.slice(a, b))}</span>`;
    c = b;
  });
  return h + esc(t.slice(c));
}
function anecLie(h) {
  h.querySelectorAll('[data-mot]').forEach(
    b =>
      (b.onclick = e => {
        e.preventDefault();
        const m = ANEC_MOTS[+b.dataset.mot],
          on = b.classList.contains('on');
        h.querySelectorAll('.an-mot').forEach(x => x.classList.remove('on'));
        let x = h.querySelector('.an-expl');
        if (x) x.remove();
        if (on) return;
        b.classList.add('on');
        const p = b.closest('p');
        p.insertAdjacentHTML(
          'afterend',
          `<div class="an-expl"><p>${esc(m[1])}</p>${m[2] && anGet(m[2]) ? `<button class="an-voir" data-anv="${m[2]}">${ic('lire')} Voir l’animation</button>` : ''}</div>`
        );
      })
  );
}
/** Carte « Le savais-tu ? » de l'accueil : une anecdote par jour, et autant d'autres qu'on veut. */
function savaisTu(h) {
  if (!h) return;
  let i = +h.dataset.i;
  const p = h.querySelector('.fun-t'),
    s = h.querySelector('summary small'),
    z = () => S.zen || (S.zen = { i, read: [] }),
    montre = () => {
      s.textContent = ANEC[i][1];
      p.innerHTML = `<p>${anecTxt(ANEC[i][2])}</p><button class="btn fun-n">${ic('dice')} Une autre</button>`;
      anecLie(p);
      p.querySelector('.fun-n').onclick = () => {
        const L = ANEC.map((_, k) => k).filter(k => k !== i && !z().read.includes(k));
        i = pick(L.length ? L : ANEC.map((_, k) => k).filter(k => k !== i));
        lu();
        montre();
      };
    },
    lu = () => {
      if (z().read.includes(i)) return;
      z().read.push(i);
      save();
    };
  h.ontoggle = () => h.open && lu();
  montre();
}

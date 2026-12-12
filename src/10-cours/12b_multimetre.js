/**
 * Exercices « Multimètre »
 *
 * Choisir la fonction, la borne et le branchement, comme sur un vrai appareil.
 */

const mm = (t, f, s, b, x) => ({ k: 'multi', t, f, s, b, x });
const MULTI = [
  mm(
    "Mesurer la tension d'une prise de courant 230 V.",
    'vac',
    'vo',
    'par',
    'Tension alternative : fonction V~, pointe rouge dans VΩ, en parallèle (entre phase et neutre).'
  ),
  mm(
    "Mesurer la tension d'une pile 9 V.",
    'vdc',
    'vo',
    'par',
    'Une pile délivre du continu : fonction V⎓, en parallèle sur ses bornes.'
  ),
  mm(
    "Contrôler la tension d'une batterie de voiture.",
    'vdc',
    'vo',
    'par',
    'Batterie = 12 V continu : V⎓ en parallèle.'
  ),
  mm(
    "Mesurer la tension au secondaire d'un transformateur de sonnette (8 V).",
    'vac',
    'vo',
    'par',
    "Un transformateur donne de l'alternatif : V~."
  ),
  mm(
    'Mesurer la tension délivrée par un panneau photovoltaïque.',
    'vdc',
    'vo',
    'par',
    'Un panneau PV produit du courant continu : V⎓.'
  ),
  mm(
    "Vérifier la tension en sortie d'une alimentation de ruban LED 24 V.",
    'vdc',
    'vo',
    'par',
    'Les alimentations de LED délivrent du 24 V continu : V⎓.'
  ),
  mm(
    "Mesurer la tension entre deux phases d'un réseau triphasé.",
    'vac',
    'vo',
    'par',
    'Tension composée (environ 400 V) : V~, en parallèle entre les deux phases. Calibre ≥ 600 V et EPI adaptés.'
  ),
  mm(
    "Dépannage : mesurer la tension aux bornes d'un interrupteur ouvert sur un circuit d'éclairage.",
    'vac',
    'vo',
    'par',
    "En V~ aux bornes d'un interrupteur ouvert, on lit environ 230 V si la lampe et le circuit sont bons."
  ),
  mm(
    "Mesurer la tension d'alimentation d'un capteur 24 V continu sur une machine.",
    'vdc',
    'vo',
    'par',
    '24 V continu : V⎓ en parallèle entre + et 0 V.'
  ),
  mm(
    'Mesurer le courant absorbé par un radiateur de 2 000 W en 230 V (environ 8,7 A).',
    'aac',
    'a10',
    'ser',
    'Ampèremètre en série, fonction A~, borne 10 A car le courant dépasse largement le calibre mA. Plus simple et plus sûr : la pince ampèremétrique.'
  ),
  mm(
    "Mesurer le courant d'une LED alimentée par une pile (environ 20 mA).",
    'adc',
    'ma',
    'ser',
    'Courant continu faible : A⎓, borne mA, en série dans le circuit.'
  ),
  mm(
    "Mesurer le courant de la bobine d'un relais 24 V continu (environ 50 mA).",
    'adc',
    'ma',
    'ser',
    '50 mA en continu : A⎓, borne mA, en série.'
  ),
  mm(
    'Mesurer le courant absorbé par une perceuse (environ 5 A).',
    'aac',
    'a10',
    'ser',
    '5 A alternatif : A~, borne 10 A, en série.'
  ),
  mm(
    "Mesurer le courant de charge d'une batterie 12 V (environ 3 A).",
    'adc',
    'a10',
    'ser',
    '3 A continu : A⎓, borne 10 A (le calibre mA est limité à quelques centaines de mA).'
  ),
  mm(
    "Mesurer le signal d'un capteur 4-20 mA.",
    'adc',
    'ma',
    'ser',
    'Boucle 4-20 mA = courant continu faible : A⎓, borne mA, en série dans la boucle.'
  ),
  mm(
    "Mesurer la résistance de l'élément chauffant d'un chauffe-eau.",
    'ohm',
    'vo',
    'hors',
    'Ohmmètre : TOUJOURS hors tension, appareil consigné et isolé du circuit.'
  ),
  mm(
    "Mesurer la résistance d'un enroulement de moteur.",
    'ohm',
    'vo',
    'hors',
    'Fonction Ω, moteur consigné et déconnecté. Les trois enroulements doivent avoir la même valeur.'
  ),
  mm(
    "Mesurer la résistance de la bobine d'un contacteur.",
    'ohm',
    'vo',
    'hors',
    'Fonction Ω hors tension. Bobine coupée = OL (infini).'
  ),
  mm(
    "Vérifier la valeur d'une résistance démontée d'une carte.",
    'ohm',
    'vo',
    'hors',
    'Fonction Ω, composant hors tension et hors circuit.'
  ),
  mm(
    "Vérifier la continuité du conducteur vert-jaune d'une rallonge.",
    'bip',
    'vo',
    'hors',
    "Testeur de continuité (bip) hors tension : un bip = le conducteur n'est pas coupé."
  ),
  mm(
    "Vérifier qu'un fusible n'est pas grillé.",
    'bip',
    'vo',
    'hors',
    'Fusible retiré, testeur de continuité : bip = fusible bon, rien = fusible grillé.'
  ),
  mm(
    "Repérer les deux extrémités d'un même fil dans une gaine.",
    'bip',
    'vo',
    'hors',
    'Sonnage des conducteurs : continuité hors tension.'
  ),
  mm(
    "Vérifier que le contact NO d'un bouton poussoir se ferme quand on appuie.",
    'bip',
    'vo',
    'hors',
    'Continuité hors tension : pas de bip au repos, bip quand on appuie.'
  ),
  mm("Contrôler la tension aux bornes d'un chargeur USB.", 'vdc', 'vo', 'par', 'USB = 5 V continu : V⎓.')
];
MODS.find(m => m.id === 'mesures').ex.push(
  ...MULTI,
  q(
    'Un four absorbe 15 A. Ton multimètre a une borne 10 A maximum. Que fais-tu ?',
    [
      "J'utilise une pince ampèremétrique",
      'Je branche quand même sur la borne 10 A',
      'Je mets la pointe sur la borne mA',
      'Je mesure en parallèle'
    ],
    'On ne dépasse jamais le calibre max : la pince mesure sans ouvrir le circuit et sans limite de 10 A.'
  ),
  q(
    'Pourquoi ne faut-il jamais brancher le multimètre en parallèle sur une prise quand la pointe est sur la borne A ?',
    [
      "L'ampèremètre a une résistance quasi nulle : c'est un court-circuit",
      'La mesure serait fausse mais sans danger',
      'Le multimètre afficherait 0',
      'Ça mesure la puissance'
    ],
    "En position ampèremètre, l'appareil est un fil : en parallèle sur 230 V, c'est le court-circuit (fusible de l'appareil, arc électrique)."
  ),
  vf(
    "Pour vérifier l'absence de tension avant d'intervenir, on utilise un VAT, pas un multimètre.",
    true,
    "Le VAT (vérificateur d'absence de tension, NF EN 61243-3) est l'appareil obligatoire pour la VAT. Le multimètre peut être mal réglé ou avoir un fusible grillé."
  )
);

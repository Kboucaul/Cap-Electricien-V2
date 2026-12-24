/**
 * Ma boîte : l'histoire
 *
 * HI : les scènes. { id, ch: chapitre, t: titre, ou: lieu de la carte, si: s => vrai quand elle peut arriver, dec: décor, L: répliques }.
 * Réplique : [qui, texte, expression]. qui : une clé de HI_PERSO, 'moi' (le joueur) ou 'nar' (le narrateur).
 * { q, c: [[choix, effets, suite]] } : un choix. { q, o: [étapes dans le bon ordre], x } : remettre dans l'ordre.
 * { dec } change le décor, { fn } agit sur la partie, { si, L, non } : une suite selon ce qu'on a fait avant.
 * Effets : par (ta parole, de 0 à 100), eur, avis, f (un fait retenu dans S.bo.hf), ok (bon ou mauvais réflexe), x (l'explication).
 * Les règles citées ont été vérifiées en décembre 2026 : DGCCRF (dépannage à domicile), INRS (accident électrique, échelles),
 * ministère de la Santé et OPPBTP (amiante), service-public.fr (travail dissimulé, accident du travail), Capeb (impayés, mention de l'assurance),
 * Éducation nationale (stage de troisième), Legrand et arrêté du 14 décembre 2011 (éclairage de sécurité).
 */
const hiS = () => {
  const s = boS();
  s.hf = s.hf || {};
  s.hv = s.hv || {};
  if (s.par == null) s.par = 50;
  return s;
};
const hiArgent = (m, x) => {
  const s = boS();
  if (s.ch) ((s.eur += m), boLg(x, m));
  else s.perso += m;
};
const HI = [
  // ---------- chapitre 1 : chez Morel ----------
  {
    id: 'trajet',
    ch: 0,
    t: 'Sofiane t’attend au camion',
    ou: 'morel',
    si: () => true,
    dec: 'camion',
    L: [
      [
        'sofiane',
        'Monte. Moi, c’est Sofiane. Huit ans que je conduis ce camion, et il me doit encore deux embrayages.',
        'c'
      ],
      ['sofiane', 'Mireille t’a fait le coup de la règle ? L’absence de tension ?', 'n'],
      ['moi', 'On ne touche à rien sans avoir vérifié.'],
      ['sofiane', 'Bien. Et tu vérifies avec quoi ?', 'r'],
      {
        q: 'Avec quoi vérifies-tu l’absence de tension ?',
        c: [
          [
            'Un VAT, testé juste avant et juste après',
            { ok: 1, par: 4, dom: 'secu' },
            [
              [
                'sofiane',
                'Voilà. Sinon, tu ne sais pas si c’est le circuit qui est mort, ou ton appareil.',
                'c'
              ]
            ]
          ],
          [
            'Un tournevis testeur',
            { ok: 0, dom: 'secu' },
            [
              [
                'sofiane',
                'Celui-là, laisse-le au tiroir. Il s’allume en passant par ton corps, et il ment quand il veut.',
                'i'
              ],
              ['sofiane', 'Le VAT. Un vrai. Testé avant, testé après.', 'n']
            ]
          ],
          [
            'Mon multimètre, en voltmètre',
            { ok: 0, dom: 'secu' },
            [
              [
                'sofiane',
                'Un multimètre mal réglé affiche zéro, exactement comme un circuit coupé. Tu paries ta peau là-dessus ?',
                'i'
              ],
              ['sofiane', 'Pour l’absence de tension, c’est le VAT. Testé avant, testé après.', 'n']
            ]
          ]
        ]
      },
      ['sofiane', 'Allez, premier client. Et on dit bonjour en entrant, même quand ça sent le brûlé.', 'c']
    ]
  },
  {
    id: 'samedi',
    ch: 0,
    t: 'Un client te prend à part',
    ou: 'v4',
    si: s => s.st.ok >= 2,
    dec: 'cuisine',
    L: [
      ['rey', 'Dites, entre nous. Mon garage, vous me le feriez samedi ?', 'r'],
      ['rey', 'Deux cents euros, de la main à la main. Madame Morel n’a pas besoin de savoir.', 'c'],
      {
        q: 'Que réponds-tu à M. Rey ?',
        c: [
          [
            'Non. Sans facture, vous n’avez aucune garantie',
            {
              ok: 1,
              par: 10,
              x: 'Travail dissimulé : jusqu’à *3 ans de prison et 45 000 €* d’amende. Et sans facture, le client ne peut faire jouer *ni garantie ni assurance* si ça tourne mal.'
            },
            [
              ['rey', 'Je voulais juste économiser la TVA…', 'i'],
              [
                'moi',
                'Sur un logement de plus de deux ans, elle est à 10 %, pas à 20. Appelez Mme Morel, elle vous fera un devis honnête.'
              ],
              ['rey', 'Dix ? On m’avait toujours dit vingt. Bon. Je l’appelle.', 's']
            ]
          ],
          [
            'Je pose la question à Mme Morel',
            {
              ok: 1,
              par: 6,
              x: 'Demander, c’est déjà refuser de cacher. Le travail dissimulé expose à *3 ans de prison et 45 000 €* d’amende, et le client perd toute garantie.'
            },
            [
              ['rey', 'Non non, ne lui dites rien… Bon. Faites-moi plutôt un devis.', 'i'],
              ['sofiane', 'Bien joué. Il essaie avec tous les nouveaux.', 'c']
            ]
          ],
          [
            'D’accord pour samedi',
            {
              ok: 0,
              par: -22,
              eur: 200,
              f: 'noir',
              x: 'Travail dissimulé : jusqu’à *3 ans de prison et 45 000 €* d’amende. Aucune assurance ne couvre ce que tu poses là-bas.'
            },
            [
              ['nar', 'Samedi, tu tires deux prises dans le garage de M. Rey. Deux billets dans ta poche.'],
              ['nar', 'Dimanche, tu dors un peu moins bien.']
            ]
          ]
        ]
      }
    ]
  },
  {
    id: 'garage',
    ch: 0,
    t: 'Mme Morel veut te parler',
    ou: 'morel',
    si: s => s.hf.noir && s.t > s.hf.noir + 8,
    dec: 'depot',
    L: [
      [
        'morel',
        'Monsieur Rey vient d’appeler. Son garage a disjoncté trois fois, et il cherche sa garantie.',
        'f'
      ],
      ['morel', 'Je n’ai aucun chantier à ce nom. Mais lui, il a un prénom.', 'n'],
      {
        q: 'Que lui dis-tu ?',
        c: [
          [
            'C’est moi. J’ai eu tort',
            { par: 16, eur: -200, f: 'aveu', ok: 1 },
            [
              ['morel', 'Merci de le dire. C’est plus rare que de bien câbler.', 'n'],
              [
                'morel',
                'Tu lui rends son argent, et on refait le travail ensemble, avec une facture. Même à zéro euro.',
                'n'
              ],
              ['morel', 'Et tu ne recommences jamais. Pas pour moi. Pour eux.', 'i']
            ]
          ],
          [
            'Je ne vois pas de quoi il parle',
            { par: -14, avis: 2, ok: 0 },
            [
              ['morel', 'Il m’a montré ton message.', 't'],
              ['nar', 'Le silence dure longtemps. Elle retourne à ses devis sans te regarder.'],
              ['sofiane', 'Rattrape-toi. Avec elle, ça prend du temps. Mais ça se fait.', 'i']
            ]
          ]
        ]
      }
    ]
  },
  {
    id: 'sanchez',
    ch: 0,
    t: 'La facture de Mme Sanchez',
    ou: 'r1',
    si: s => s.st.ok >= 3,
    dec: 'cuisine',
    L: [
      [
        'sanchez',
        'Asseyez-vous, mon petit. Voilà. C’est pour une lumière qui ne s’allumait plus, un dimanche soir.',
        'i'
      ],
      [
        'sanchez',
        'Le monsieur a dit que toute la maison allait brûler. Alors j’ai signé. Mille quatre cent quatre-vingts euros.',
        't'
      ],
      [
        'nar',
        'Sur la facture : « Vasseur Dépann’, 24 heures sur 24. Mise en sécurité. » Dans le tableau, un seul disjoncteur a été changé.'
      ],
      [
        'sofiane',
        'Un disjoncteur à douze euros. Une demi-heure de travail. Il a fait ça à la moitié de la rue.',
        'f'
      ],
      {
        q: 'Que conseilles-tu à Mme Sanchez ?',
        c: [
          [
            'Tout garder, et faire un signalement sur SignalConso',
            {
              ok: 1,
              par: 8,
              f: 'signal',
              x: 'Même en urgence, un dépanneur doit remettre un *devis écrit avant* de commencer. Il faut garder devis, facture et pièces remplacées. *SignalConso* transmet aux services de contrôle.'
            },
            [
              ['sanchez', 'La pièce changée ? Il me l’a laissée dans un sac. Je l’ai gardée.', 's'],
              ['moi', 'Parfait. On remplit le signalement ensemble, ça prend dix minutes.']
            ]
          ],
          [
            'C’est signé, c’est trop tard',
            {
              ok: 0,
              par: -6,
              x: 'Non : un devis signé sous la pression d’une fausse urgence se conteste. Il faut garder devis, facture et pièces remplacées, et faire un signalement sur *SignalConso*.'
            },
            [
              ['sofiane', 'Trop tard ? Sûrement pas. On garde les papiers, et on signale.', 'f'],
              ['sanchez', 'Vous pouvez faire ça ? Pour de vrai ?', 's']
            ]
          ],
          [
            'On va chez Vasseur lui dire deux mots',
            {
              ok: 0,
              par: -2,
              x: 'Une dispute ne rend pas l’argent, et peut se retourner contre toi. Le bon chemin : garder les papiers et la pièce, puis *SignalConso*.'
            },
            [
              ['sofiane', 'J’adorerais. Mais c’est lui qui porterait plainte. On fait ça proprement.', 'i'],
              ['sanchez', 'Proprement, oui. J’ai gardé la pièce, dans un sac.', 'n']
            ]
          ]
        ]
      },
      ['sanchez', 'Et sinon… ma lumière. Elle ne marche toujours pas.', 'i'],
      {
        fn: s => s.ap.unshift({ id: s.id++, k: 'dep', cl: 'Mme Sanchez', p: 'lampe', lim: s.t + 10, vs: 1 })
      },
      ['nar', 'La panne de Mme Sanchez est maintenant sur la carte. À toi de la trouver.']
    ]
  },
  {
    id: 'seconde',
    ch: 0,
    t: 'Sofiane est pressé',
    ou: 'immB',
    si: s => s.st.ch >= 1,
    dec: 'chantier',
    L: [
      [
        'sofiane',
        'Il reste une vis à serrer dans le tableau. Pas la peine de tout couper, j’en ai pour une seconde.',
        'n'
      ],
      ['nar', 'Il a baissé le disjoncteur marqué « cuisine ». Il n’a pas sorti son VAT.'],
      {
        q: 'Que fais-tu ?',
        c: [
          [
            'Stop. On vérifie d’abord',
            { ok: 1, par: 10, f: 'sauve', dom: 'secu' },
            [
              ['sofiane', 'Tu vas me faire la leçon ? À moi ?', 'f'],
              ['moi', 'Juste le VAT. Une seconde, comme tu dis.'],
              ['nar', 'Il pose les pointes. L’appareil hurle : 230 volts.'],
              ['sofiane', 'L’étiquette… elle ment. Celui qui a câblé ça s’est trompé de rangée.', 's'],
              ['sofiane', 'J’ai deux enfants. J’allais mettre la main dedans.', 'i'],
              ['sofiane', 'Merci. Je ne dirai pas ça deux fois. Mais merci.', 'n']
            ]
          ],
          [
            'Il a huit ans de métier, il sait',
            { ok: 0, par: -6, f: 'accident', dom: 'secu' },
            [
              ['nar', 'Un claquement. Sofiane est au sol, la main encore crispée contre le tableau.'],
              {
                q: 'Chaque seconde compte. Dans quel ordre ?',
                o: [
                  'Ne pas le toucher, et couper le courant',
                  'Regarder s’il répond et s’il respire',
                  'Appeler les secours : 15 ou 112',
                  'Rester avec lui, prêt à masser s’il ne respire plus'
                ],
                x: 'Protéger, examiner, alerter, secourir. On coupe *avant* de toucher, sinon il y a deux victimes. S’il ne respire pas : massage cardiaque et défibrillateur, sans attendre les secours.'
              },
              ['nar', 'Il ouvre les yeux avant l’arrivée des secours.'],
              ['sofiane', 'Ça va. C’est bon. J’ai juste pris une châtaigne. On reprend.', 'i'],
              {
                q: 'Sofiane veut reprendre le travail. Tu dis quoi ?',
                c: [
                  [
                    'Tu montes avec eux, même si tu te sens bien',
                    {
                      ok: 1,
                      par: 8,
                      x: 'Un courant qui traverse le corps peut dérégler le cœur *sans douleur immédiate*. Après une électrisation, un avis médical s’impose, même sans symptôme.'
                    },
                    [['sofiane', 'D’accord. D’accord. Tu préviens Mireille ?', 't']]
                  ],
                  [
                    'Assieds-toi dix minutes, et on finit',
                    {
                      ok: 0,
                      par: -6,
                      x: 'Non. Un courant qui traverse le corps peut dérégler le cœur *sans douleur immédiate*. Avis médical, toujours.'
                    },
                    [
                      [
                        'nar',
                        'Les pompiers ne sont pas d’accord avec toi. Ils l’emmènent, et ils ont raison.'
                      ]
                    ]
                  ]
                ]
              },
              ['morel', 'Il va bien. Il sort demain. Toi, retiens le bruit que ça a fait.', 't']
            ]
          ]
        ]
      }
    ]
  },
  {
    id: 'offre',
    ch: 0,
    t: 'Un homme en costume te sourit',
    ou: 'vass',
    si: s => s.st.ok >= 6,
    dec: 'rue',
    L: [
      ['vasseur', 'C’est toi, le nouveau de Morel ? Franck Vasseur. Dépannage, 24 heures sur 24.', 'r'],
      [
        'vasseur',
        'Elle te paie combien ? Quinze cents ? Chez moi, tu doubles. Et vingt pour cent sur chaque tableau vendu.',
        'c'
      ],
      {
        q: 'Que réponds-tu à Vasseur ?',
        c: [
          [
            'Et si le tableau n’a pas besoin d’être changé ?',
            { ok: 1, par: 10 },
            [
              ['vasseur', 'Il en a toujours besoin, voyons. C’est une question de vocabulaire.', 'r'],
              ['moi', 'Alors gardez votre place.'],
              ['vasseur', 'Tu reviendras. Ils reviennent tous quand le loyer tombe.', 'n']
            ]
          ],
          [
            'Je vais réfléchir',
            { par: 0 },
            [
              ['vasseur', 'Réfléchis vite. Les gens honnêtes finissent fatigués.', 'r'],
              [
                'sofiane',
                'Tu parlais à qui ? … À lui ? Fais attention. Il est gentil jusqu’à la signature.',
                'i'
              ]
            ]
          ],
          [
            'Une journée d’essai, pour voir',
            { par: -4, f: 'essai' },
            [
              { dec: 'cuisine' },
              ['nar', 'Premier client de Vasseur : un vieux monsieur, une prise qui bouge. Rien de grave.'],
              ['vasseur', 'Dis-lui que le tableau est dangereux. Vas-y. C’est ton métier, non ?', 'r'],
              {
                q: 'Le vieux monsieur te regarde. Que dis-tu ?',
                c: [
                  [
                    'Votre tableau va bien. Je resserre la prise',
                    { ok: 1, par: 16 },
                    [
                      ['vasseur', 'Dehors. Tu viens de me coûter deux mille euros.', 'f'],
                      ['nar', 'Le vieux monsieur te serre la main longtemps. Tu rentres chez Morel à pied.']
                    ]
                  ],
                  [
                    'Votre tableau est dangereux',
                    { ok: 0, par: -26, eur: 400, f: 'menti' },
                    [
                      ['nar', 'Il signe. Sa main tremble. Vasseur te glisse quatre billets dans le camion.'],
                      [
                        'nar',
                        'Tu n’y retournes pas. Mais l’argent, lui, ne sent rien. C’est bien ça, le problème.'
                      ]
                    ]
                  ]
                ]
              }
            ]
          ]
        ]
      }
    ]
  },
  {
    id: 'carnet',
    ch: 0,
    t: 'Le carnet de Mireille',
    ou: 'morel',
    si: s => s.st.ok >= 9 && s.par >= 30,
    dec: 'depot_n',
    L: [
      ['morel', 'Tu es encore là ? Assieds-toi. Le café est mauvais, mais il est chaud.', 'c'],
      [
        'morel',
        'Quand j’ai commencé, on m’appelait « la petite ». On me demandait où était l’électricien.',
        'n'
      ],
      [
        'morel',
        'J’ai fermé deux fois. La première, j’avais mal compté mes heures. La deuxième, un gros client n’a jamais payé.',
        't'
      ],
      ['moi', 'Et vous avez recommencé ?'],
      [
        'morel',
        'On compte mieux, et on ne dépend plus d’un seul client. Voilà, tu viens d’avoir trente ans de gestion en deux phrases.',
        'c'
      ],
      {
        si: s => s.par >= 60,
        L: [['morel', 'Les gens commencent à te demander par ton prénom. Ça, ça ne s’achète pas.', 'c']],
        non: [['morel', 'Travaille ta parole autant que tes mains. C’est elle qu’on rappelle.', 'n']]
      },
      ['morel', 'Tu ne resteras pas salarié toute ta vie. Ça se voit à ta façon de regarder les devis.', 'n']
    ]
  },
  // ---------- chapitre 2 : à ton compte ----------
  {
    id: 'cadeau',
    ch: 1,
    t: 'Mireille passe te voir',
    ou: 'depot',
    si: () => true,
    dec: 'depot',
    L: [
      ['morel', 'Alors c’est ici, le siège social. Ça sent le carton neuf.', 'c'],
      [
        'morel',
        'Je t’ai apporté mon carnet d’adresses. Pas mon vieux VAT : il a quinze ans, il ne vaut plus la confiance que tu lui donnerais.',
        'n'
      ],
      ['morel', 'Dis-moi. Sur ton devis, à part le prix, qu’est-ce que tu mets toujours ?', 'r'],
      {
        q: 'Une mention obligatoire sur tes devis et factures d’artisan :',
        c: [
          [
            'Mon assurance décennale, et les coordonnées de l’assureur',
            {
              ok: 1,
              par: 4,
              x: 'L’assurance professionnelle obligatoire, les coordonnées de l’assureur et la zone couverte doivent figurer sur *chaque devis et chaque facture*.'
            },
            [['morel', 'Bien. Les clients sérieux regardent cette ligne avant le total.', 'c']]
          ],
          [
            'Le nom de mes autres clients',
            {
              ok: 0,
              x: 'Surtout pas : c’est privé. Ce qui est obligatoire, c’est ton *assurance professionnelle* : assureur, coordonnées, zone couverte.'
            },
            [['morel', 'Ils ne te diront pas merci. Ton assurance, voilà ce qu’on écrit.', 'i']]
          ],
          [
            'Rien d’autre, le prix suffit',
            {
              ok: 0,
              x: 'Un devis décrit les travaux, le prix, la TVA, la durée de validité, et ton *assurance professionnelle* : assureur, coordonnées, zone couverte.'
            },
            [
              [
                'morel',
                'Le jour où quelqu’un conteste, tu regretteras les lignes que tu n’as pas écrites.',
                'i'
              ]
            ]
          ]
        ]
      },
      ['morel', 'Allez. Et n’oublie pas de facturer. Moi, ça m’a coûté une maison.', 'n']
    ]
  },
  {
    id: 'impaye',
    ch: 1,
    t: 'M. Lenoir ne répond plus',
    ou: 'v2',
    si: s => s.st.ch - (s.st.ch0 || 0) >= 1,
    dec: 'bureau',
    L: [
      ['nar', 'M. Lenoir te doit 640 euros depuis six semaines. Il ne décroche plus.'],
      ['lenoir', 'Ah, c’est vous. Je vous règle la semaine prochaine. Sûr et certain.', 'r'],
      {
        q: 'La semaine prochaine est passée. Que fais-tu ?',
        c: [
          [
            'Suivre les étapes, par écrit',
            { ok: 1, par: 4 },
            [
              {
                q: 'Dans quel ordre récupère-t-on son argent ?',
                o: [
                  'Relancer, au téléphone puis par écrit',
                  'Envoyer une mise en demeure en recommandé',
                  'Demander une injonction de payer au tribunal'
                ],
                x: 'Attention au calendrier : face à un *particulier*, tu as *deux ans* pour agir en justice. Et une lettre recommandée n’arrête pas ce compteur.'
              }
            ]
          ],
          [
            'Aller chez lui débrancher ce que j’ai posé',
            {
              ok: 0,
              par: -10,
              x: 'Se faire justice soi-même, c’est passer du côté de celui qui a tort. On relance, puis *mise en demeure* en recommandé, puis *injonction de payer*. Face à un particulier : *deux ans* pour agir.'
            },
            [['nadia', 'Pose cette pince. On va plutôt lui écrire, en recommandé.', 'i']]
          ],
          [
            'Laisser tomber, c’est la vie',
            {
              ok: 0,
              par: -2,
              x: 'C’est ton salaire, pas un pourboire. Relance, *mise en demeure* en recommandé, puis *injonction de payer*. Face à un particulier, tu as *deux ans*.'
            },
            [['nadia', 'Laisser tomber ? Je fais tes comptes. Non.', 'f']]
          ]
        ]
      },
      ['nar', 'Trois jours après la lettre recommandée, le virement arrive.'],
      { fn: () => hiArgent(640, 'M. Lenoir, facture en retard') },
      ['nadia', 'Tu vois. Les gens paient d’abord ceux qui savent écrire.', 'c']
    ]
  },
  {
    id: 'plafond',
    ch: 1,
    t: 'Un plafond de 1974',
    ou: 't3',
    si: s => s.st.ok - (s.okA || 0) >= 3,
    dec: 'chantier',
    L: [
      [
        'nar',
        'Un pavillon de 1974. Six spots à encastrer. Le plafond est fait de plaques grises, un peu fibreuses.'
      ],
      ['rey', 'C’est solide, hein ? C’est d’origine. Allez-y, percez !', 'c'],
      {
        q: 'Ta scie cloche est prête. Que fais-tu ?',
        c: [
          [
            'Je ne perce pas : il faut un repérage amiante',
            {
              ok: 1,
              par: 10,
              dom: 'secu',
              x: 'L’amiante est interdit depuis *1997*. Avant de percer dans un bâtiment plus ancien, un *repérage avant travaux* est obligatoire. C’est au *client* de le faire faire et de te le remettre.'
            },
            [
              ['rey', 'Encore un papier ! Et qui paie ?', 'f'],
              [
                'moi',
                'Vous. Mais ces fibres, une fois dans l’air, restent dans vos poumons et dans ceux de vos enfants.'
              ],
              ['rey', '… Donnez-moi le nom de quelqu’un.', 'i'],
              [
                'nar',
                'Quinze jours plus tard, le rapport tombe : amiante. Un spécialiste retire les plaques. M. Rey t’appelle lui-même pour te le dire.'
              ]
            ]
          ],
          [
            'Je perce, avec un masque en papier',
            {
              ok: 0,
              par: -8,
              dom: 'secu',
              x: 'Un masque en papier n’arrête pas ces fibres, et tu en mets partout chez les gens. Bâtiment d’avant *1997* : *repérage amiante avant travaux*, à la charge du client.'
            },
            [
              [
                'nar',
                'La poussière retombe sur la table du salon. Le soir, tu lis un article sur les plaques des années soixante-dix.'
              ],
              [
                'morel',
                'Tu arrêtes tout, tu fermes la pièce, et tu fais venir un diagnostiqueur. Aujourd’hui.',
                'f'
              ]
            ]
          ],
          [
            'Je mouille le plafond et je perce doucement',
            {
              ok: 0,
              par: -4,
              dom: 'secu',
              x: 'Mouiller limite la poussière, mais ne t’autorise pas à percer sans savoir. Bâtiment d’avant *1997* : *repérage amiante avant travaux*, à la charge du client.'
            },
            [
              [
                'morel',
                'Tu as mouillé. Bien. Et tu respires quoi, à ton avis ? On ne devine pas. On fait analyser.',
                'f'
              ]
            ]
          ]
        ]
      }
    ]
  },
  {
    id: 'etoile',
    ch: 1,
    t: 'Une étoile sur cinq',
    ou: 'depot',
    si: s => s.rep.n >= 9,
    dec: 'bureau',
    L: [
      ['nar', 'Ton téléphone vibre. « Incompétent, voleur, à fuir. » Une étoile. Signé : Client déçu.'],
      [
        'nadia',
        'Aucun dossier à ce nom. Et il a écrit la même chose chez Morel, avec la même faute d’orthographe.',
        'i'
      ],
      ['nadia', 'Tu ne devines pas qui se cache derrière ?', 'r'],
      {
        q: 'Comment réagis-tu ?',
        c: [
          [
            'Répondre calmement, et signaler l’avis au site',
            {
              ok: 1,
              par: 6,
              avis: 4.8,
              x: 'Une réponse courte et polie se lit autant que l’avis : aucun client à ce nom, contactez-nous. Puis on demande au site de vérifier. Un faux avis est une *pratique commerciale trompeuse*.'
            },
            [['nar', 'L’avis disparaît dix jours plus tard. Ta réponse, elle, t’a amené un client.']]
          ],
          [
            'Écrire cinq faux avis sur Vasseur',
            {
              ok: 0,
              par: -16,
              avis: 2.5,
              x: 'Les faux avis sont une *pratique commerciale trompeuse*, punie par la loi, pour lui comme pour toi.'
            },
            [['nadia', 'Efface ça tout de suite. Tu veux qu’on parle de toi comme de lui ?', 'f']]
          ],
          [
            'Ne rien faire',
            {
              par: 0,
              avis: 3,
              x: 'Un faux avis se signale : le site doit pouvoir vérifier. Et ta réponse, polie, sera lue par les prochains clients.'
            },
            [['nadia', 'Dommage. Le silence, ça se lit aussi.', 'n']]
          ]
        ]
      }
    ]
  },
  {
    id: 'brule',
    ch: 1,
    t: 'Une odeur de brûlé, chemin de la Rivière',
    ou: 'r2',
    si: s => s.st.ok - (s.okA || 0) >= 6,
    dec: 'cuisine_n',
    L: [
      [
        'perrin',
        'Perrin, expert pour l’assurance. Le feu a pris derrière ce mur. Personne n’est blessé. Regardez, et dites-moi ce que vous voyez.',
        'n'
      ],
      [
        'nar',
        'Des fils de 2,5 mm², noirs sur un mètre. Au tableau, un disjoncteur de 32 ampères tout neuf. À côté, dans la poubelle, l’ancien : 20 ampères.'
      ],
      {
        q: 'Que s’est-il passé ?',
        c: [
          [
            'Le calibre est trop fort : le fil a chauffé sans que rien coupe',
            {
              ok: 1,
              par: 6,
              dom: 'norme',
              x: 'Le disjoncteur protège *le fil*. En 2,5 mm², c’est *20 A au plus*. Un 32 A « pour que ça ne saute plus » laisse le câble brûler en silence.'
            },
            [
              [
                'perrin',
                'C’est ce que je pense aussi. « Pour que ça ne saute plus », m’a dit le propriétaire.',
                'n'
              ]
            ]
          ],
          [
            'Le fil était de mauvaise qualité',
            {
              ok: 0,
              dom: 'norme',
              x: 'Le fil n’y est pour rien. Le disjoncteur protège *le fil* : en 2,5 mm², c’est *20 A au plus*. Avec un 32 A, il chauffe sans que rien coupe.'
            },
            [['perrin', 'Regardez plutôt le calibre du disjoncteur, à côté de l’ancien.', 'i']]
          ],
          [
            'Il manquait un parafoudre',
            {
              ok: 0,
              dom: 'norme',
              x: 'Un parafoudre protège des surtensions, pas d’une surcharge. Ici le disjoncteur de 32 A est trop fort pour du 2,5 mm² : *20 A au plus*.'
            },
            [['perrin', 'Il n’y a pas eu d’orage. Regardez le calibre.', 'i']]
          ]
        ]
      },
      ['perrin', 'La facture porte le nom de Vasseur. Il me faut un avis écrit. Vous me faites ça ?', 'n'],
      {
        q: 'Qu’écris-tu dans ton rapport ?',
        c: [
          [
            'Ce que j’ai vu : sections, calibres, photos, dates',
            {
              ok: 1,
              par: 10,
              f: 'temoin',
              x: 'Un constat décrit des *faits*. Il laisse l’expert et le juge dire qui est responsable. C’est ce qui lui donne du poids.'
            },
            [['perrin', 'Propre, daté, sans un mot de trop. On devrait vous appeler plus souvent.', 'c']]
          ],
          [
            'Que Vasseur est un criminel',
            {
              ok: 0,
              par: -4,
              f: 'temoin',
              x: 'Accuser quelqu’un par écrit sans preuve peut te coûter cher. On décrit des *faits* : sections, calibres, photos, dates.'
            },
            [['perrin', 'Gardez les adjectifs. Je veux des millimètres carrés et des ampères.', 'i']]
          ],
          [
            'Rien, je ne veux pas d’ennuis',
            { par: -8 },
            [['perrin', 'Je comprends. C’est ce que tout le monde m’a répondu. Et il continue.', 't']]
          ]
        ]
      }
    ]
  },
  {
    id: 'stage',
    ch: 1,
    t: 'Une stagiaire de troisième',
    ou: 'depot',
    si: s => s.st.ch - (s.st.ch0 || 0) >= 2,
    dec: 'depot',
    L: [
      ['lou', 'Bonjour. Lou. J’ai quinze ans. C’est pour le stage d’observation. Je peux toucher ?', 'c'],
      {
        q: 'Une élève de troisième, une semaine. Que peut-elle faire ?',
        c: [
          [
            'Observer, poser des questions, tenir la lampe à distance',
            {
              ok: 1,
              par: 4,
              x: 'Un stage de troisième sert à *découvrir*. L’élève ne travaille pas : pas de machine, pas de travaux dangereux, et jamais près d’un conducteur sous tension.'
            },
            [['lou', 'Même pas une petite vis ? … D’accord. Mais je note tout.', 'r']]
          ],
          [
            'Câbler une prise, sous ma surveillance',
            {
              ok: 0,
              par: -4,
              x: 'Non : un stage d’observation n’est pas un travail. Pas de machine, pas de travaux dangereux, jamais près d’un conducteur sous tension.'
            },
            [['lou', 'Le papier du collège dit « observation ». C’est vous l’adulte, normalement.', 'r']]
          ]
        ]
      },
      ['lou', 'Pourquoi le fil bleu, c’est toujours le neutre ? Et si quelqu’un s’est trompé avant ?', 'n'],
      ['moi', 'Bonne question. C’est pour ça qu’on mesure.'],
      ['lou', 'Donc la couleur dit ce que ça devrait être, et l’appareil dit ce que c’est.', 's'],
      ['nar', 'Tu restes une seconde sans répondre. Il a fallu des mois à certains pour comprendre ça.'],
      ['lou', 'L’an prochain, je reviens. Vous verrez.', 'c']
    ]
  },
  {
    id: 'cafe',
    ch: 1,
    t: 'Un café avec Sofiane',
    ou: 'bout',
    si: s => s.st.ch - (s.st.ch0 || 0) >= 4,
    dec: 'rue',
    L: [
      ['sofiane', 'Regarde-toi. Ton nom sur le camion. Moi je conduis encore celui de Mireille.', 'c'],
      {
        si: s => s.hf.accident,
        L: [
          [
            'sofiane',
            'J’ai encore une marque sur la main. Je sors le VAT même pour changer une ampoule, maintenant.',
            'n'
          ]
        ],
        non: [['sofiane', 'L’étiquette qui mentait, tu te souviens ? J’y pense à chaque tableau.', 'n']]
      },
      ['sofiane', 'Elle ralentit, tu sais. Elle refuse des chantiers. Ses genoux.', 't'],
      ['sofiane', 'Le jour où tu as une vraie boîte, tu m’appelles. Avant les autres.', 'n'],
      ['moi', 'Promis.'],
      { fn: s => (s.hf.promis = s.t) }
    ]
  },
  // ---------- chapitre 3 : patron ----------
  {
    id: 'embauche',
    ch: 2,
    t: 'Sofiane a rendu ses clés',
    ou: 'depot',
    si: () => true,
    dec: 'depot',
    L: [
      ['sofiane', 'Mireille m’a dit : va. Alors me voilà. Avec mes outils, et mes deux embrayages.', 'c'],
      {
        q: 'Sofiane a neuf ans de métier et travaille seul. Que lui proposes-tu ?',
        c: [
          [
            'Compagnon, au coefficient 230',
            {
              ok: 1,
              par: 6,
              act: 'sof',
              x: 'Le *coefficient* suit ce que la personne sait faire seule. Le salaire minimum en découle. Payer au bon niveau, c’est aussi garder ses gens.'
            },
            [['sofiane', 'C’est plus que ce que j’avais. Tu ne vas pas le regretter.', 'c']]
          ],
          [
            'Le minimum : ouvrier, coefficient 185',
            {
              ok: 0,
              par: -10,
              act: 'sof2',
              x: 'À *185*, on classe un ouvrier professionnel qui débute. Neuf ans d’expérience et de l’autonomie, c’est plus haut : sinon il partira, et il aura raison.'
            },
            [
              ['sofiane', 'Tu te fiches de moi ? C’est la paie d’un débutant.', 'f'],
              ['sofiane', 'Bon. Je signe parce que c’est toi. Mais je compte les mois.', 'n']
            ]
          ]
        ]
      },
      [
        'nar',
        'Sofiane rejoint l’équipe. Depuis la fiche d’une demande, tu peux maintenant l’envoyer à ta place.'
      ]
    ]
  },
  {
    id: 'retour',
    ch: 2,
    t: 'Une rousse avec un casque trop grand',
    ou: 'depot',
    si: s => s.t > (s.hT || 0),
    dec: 'depot',
    L: [
      [
        'lou',
        'Je vous avais dit que je reviendrais. J’ai seize ans, un contrat d’apprentissage à signer, et toujours des questions.',
        'c'
      ],
      {
        q: 'Son premier matin d’apprentie. Tu commences par quoi ?',
        c: [
          [
            'Des chaussures, des gants et un casque à sa taille, puis la visite des risques',
            {
              ok: 1,
              par: 6,
              x: 'L’employeur fournit des *protections adaptées à la personne*, et forme à la sécurité *dès l’arrivée*. Avant 18 ans, certains travaux sont interdits ou soumis à dérogation.'
            },
            [
              [
                'lou',
                'Ils font du 37 ! C’est la première fois qu’on me donne des chaussures qui ne flottent pas.',
                'c'
              ]
            ]
          ],
          [
            'Un tableau à câbler, elle apprendra en faisant',
            {
              ok: 0,
              par: -4,
              x: 'D’abord *les protections à sa taille* et *la formation à la sécurité*, dès l’arrivée. Avant 18 ans, certains travaux sont interdits ou soumis à dérogation.'
            },
            [['sofiane', 'Attends. Elle a un casque qui lui tombe sur les yeux. On commence par là.', 'i']]
          ]
        ]
      },
      { fn: s => hiLou(s) },
      ['nar', 'Lou rejoint l’équipe. Tu es son maître d’apprentissage : ses progrès dépendent aussi de toi.']
    ]
  },
  {
    id: 'echelle',
    ch: 2,
    t: 'Quatre mètres de haut',
    ou: 'c1',
    si: s => s.st.ok - (s.okB || 0) >= 2,
    dec: 'toit',
    L: [
      [
        'sofiane',
        'Le client veut ses deux projecteurs ce soir. L’échelle suffit, j’en ai pour la journée.',
        'n'
      ],
      {
        q: 'Une journée de travail sur une façade, à quatre mètres. Tu décides quoi ?',
        c: [
          [
            'On loue un échafaudage roulant',
            {
              ok: 1,
              par: 6,
              eur: -140,
              dom: 'secu',
              x: 'Le code du travail interdit d’utiliser une *échelle comme poste de travail*, sauf impossibilité technique ou travail court, sans répétition et peu risqué. Ici : échafaudage ou plateforme.'
            },
            [
              ['sofiane', 'Cent quarante euros de location…', 'i'],
              ['moi', 'Et toi, tu coûtes combien, plié en deux dans un massif de rosiers ?'],
              ['sofiane', 'Vu comme ça.', 'c']
            ]
          ],
          [
            'L’échelle, mais Lou la tient',
            {
              ok: 0,
              par: -6,
              dom: 'secu',
              x: 'Tenir l’échelle n’en fait pas un poste de travail : elle sert à *monter*, pas à travailler une journée. Et Lou serait dessous. Échafaudage ou plateforme.'
            },
            [['lou', 'Donc si le perforateur tombe, c’est moi qui le rattrape. Avec la tête.', 'i']]
          ],
          [
            'L’échelle, avec un harnais accroché à la gouttière',
            {
              ok: 0,
              par: -6,
              dom: 'secu',
              x: 'Une gouttière ne retient personne. Un harnais demande un *vrai point d’ancrage* et une formation. Une journée à quatre mètres : échafaudage ou plateforme.'
            },
            [['sofiane', 'La gouttière ? Celle qui bouge quand je souffle dessus ?', 's']]
          ]
        ]
      }
    ]
  },
  {
    id: 'chute',
    ch: 2,
    t: 'Le téléphone sonne trop longtemps',
    ou: 'immA',
    si: s => s.st.ok - (s.okB || 0) >= 5 && s.eq.length,
    dec: 'chantier',
    L: [
      [
        'lou',
        'C’est Sofiane. Il a glissé dans l’escalier avec le touret. Il dit que c’est rien, mais il ne pose plus le pied.',
        'i'
      ],
      ['nar', 'Aux urgences : cheville cassée. Six semaines d’arrêt.'],
      ['sofiane', 'On n’est pas obligés d’en faire toute une histoire. Je dirai que c’était chez moi.', 't'],
      {
        q: 'Que fais-tu ?',
        c: [
          [
            'Je déclare l’accident du travail tout de suite',
            {
              ok: 1,
              par: 10,
              x: 'L’employeur déclare l’accident du travail à la caisse d’assurance maladie sous *48 heures*, dimanches et jours fériés non compris. Le salarié est alors soigné et indemnisé comme il doit l’être.'
            },
            [
              ['sofiane', 'Ça va te compliquer la vie.', 'i'],
              ['moi', 'Te laisser payer tes soins, ça, ça me la compliquerait.']
            ]
          ],
          [
            'D’accord, on dira que c’était chez toi',
            {
              ok: 0,
              par: -24,
              f: 'cache',
              x: 'Cacher un accident du travail est interdit, et prive le salarié de ses droits. L’employeur a *48 heures* pour déclarer, dimanches et jours fériés non compris.'
            },
            [
              [
                'nadia',
                'Non. Je n’ai rien entendu, et tu vas me signer cette déclaration avant ce soir.',
                'f'
              ],
              ['lou', 'Moi, j’ai entendu.', 't']
            ]
          ],
          [
            'J’attends de voir comment ça évolue',
            {
              ok: 0,
              par: -6,
              x: 'Le délai court dès que tu l’apprends : *48 heures*, dimanches et jours fériés non compris, même si la blessure paraît légère.'
            },
            [['nadia', 'Tu as quarante-huit heures. Il en reste trente. Je prépare le formulaire.', 'i']]
          ]
        ]
      },
      ['nar', 'Le touret est maintenant livré à l’étage par un monte-charge. Ça ne coûtait pas si cher.']
    ]
  },
  {
    id: 'transfuge',
    ch: 2,
    t: 'Un blouson rouge à ta porte',
    ou: 'depot',
    si: s => s.st.ok - (s.okB || 0) >= 8,
    dec: 'depot_n',
    L: [
      ['mathis', 'Je travaille chez Vasseur. Enfin, travaillais. Je peux entrer ?', 'i'],
      [
        'mathis',
        'Il ne m’a jamais payé mes nuits. Et on changeait des tableaux qui n’avaient rien. J’ai tout noté.',
        't'
      ],
      {
        q: 'Mathis pose un cahier sur la table. Que lui conseilles-tu ?',
        c: [
          [
            'Garder ses preuves, prévenir l’inspection du travail et les prud’hommes',
            {
              ok: 1,
              par: 10,
              f: 'cahier',
              x: 'Des heures notées au jour le jour sont une preuve. Pour des salaires impayés, un salarié a *trois ans* pour saisir les prud’hommes. L’inspection du travail peut contrôler.'
            },
            [
              ['mathis', 'On m’avait dit que sans contrat bien rempli, je n’avais aucun droit.', 's'],
              ['moi', 'Celui qui t’a dit ça avait intérêt à ce que tu le croies.']
            ]
          ],
          [
            'Me donner la liste des clients de Vasseur',
            {
              ok: 0,
              par: -12,
              x: 'Un fichier client emporté sans droit, c’est du vol, et des données personnelles. Ce dont il a besoin, c’est de l’*inspection du travail* et des *prud’hommes* : trois ans pour réclamer des salaires.'
            },
            [['mathis', 'Alors vous aussi, vous voulez juste me prendre quelque chose.', 't']]
          ],
          [
            'Oublier tout ça et tourner la page',
            {
              ok: 0,
              par: -2,
              x: 'Il a *trois ans* pour réclamer ses salaires aux prud’hommes, et son cahier est une preuve. L’inspection du travail peut contrôler.'
            },
            [['lou', 'Tourner la page ? Il a un cahier entier de pages !', 'f']]
          ]
        ]
      },
      [
        'mathis',
        'Et sinon… vous cherchez quelqu’un ? J’ai mon CAP. Je n’ai jamais eu le droit de m’en servir.',
        'i'
      ],
      {
        q: 'Tu l’embauches ?',
        c: [
          [
            'Oui. Lundi, huit heures',
            { par: 4, act: 'mat' },
            [['mathis', 'Huit heures. Je serai là à sept.', 'c']]
          ],
          [
            'Pas maintenant, mais je garde ton numéro',
            { par: 0 },
            [['mathis', 'Merci d’avoir écouté. C’est déjà beaucoup.', 'n']]
          ]
        ]
      }
    ]
  },
  {
    id: 'controle',
    ch: 2,
    t: 'Une dame avec un dossier',
    ou: 'immB',
    si: s => s.st.ok - (s.okB || 0) >= 11,
    dec: 'chantier',
    L: [
      ['nar', 'Une inspectrice du travail arrive sur ton chantier, sans prévenir. C’est son droit.'],
      ['sofiane', 'Patron… On fait quoi ?', 'i'],
      {
        q: 'Elle demande à voir les gens et les papiers.',
        c: [
          [
            'La laisser entrer, et tout montrer',
            {
              ok: 1,
              par: 6,
              x: 'L’inspection du travail entre *librement* sur un chantier. On présente les *cartes BTP*, les titres d’habilitation, les contrats. Empêcher le contrôle est un délit.'
            },
            [['nar', 'Cartes, habilitations, harnais, coffret de chantier. Elle remplit une seule page.']]
          ],
          [
            'Demander à Lou de se cacher dans le camion',
            {
              ok: 0,
              par: -14,
              x: 'Lou est déclarée : pourquoi la cacher ? Faire obstacle à un contrôle est un *délit*. On ouvre, on montre les cartes BTP, les habilitations, les contrats.'
            },
            [
              [
                'lou',
                'Me cacher ? J’ai un contrat, une carte et des chaussures à ma taille. Je vais lui dire bonjour.',
                'f'
              ]
            ]
          ]
        ]
      },
      ['nar', 'En partant, elle te demande si tu connais un certain Vasseur.']
    ]
  },
  {
    id: 'vasseur',
    ch: 2,
    t: 'La lumière est éteinte chez Vasseur',
    ou: 'vass',
    si: s => (s.hf.cahier || s.hf.temoin || s.hf.signal) && s.st.ok - (s.okB || 0) >= 14,
    dec: 'rue_n',
    L: [
      ['nar', 'Trop de signalements. Trop de plaintes. Le rideau de Vasseur Dépann’ est baissé.'],
      ['vasseur', 'Tu viens savourer ? Vas-y. Tu l’as bien mérité.', 't'],
      [
        'vasseur',
        'J’étais bon, tu sais. Meilleur que Morel. Et puis un mois, je n’ai pas pu payer le loyer. J’ai changé un tableau pour rien. Une fois.',
        'n'
      ],
      ['vasseur', 'C’est la première fois qui coûte. Après, ça vient tout seul.', 't'],
      {
        q: 'Que réponds-tu ?',
        c: [
          [
            'Vos clients ont encore des pannes. Je vais les réparer, au prix normal',
            { ok: 1, par: 12, f: 'vfin', act: 'vcl' },
            [
              [
                'vasseur',
                'Il y en a un, rue des Glycines… Son différentiel ne marche pas. Je le savais. Commence par lui.',
                't'
              ],
              ['nar', 'Trois anciens clients de Vasseur sont sur ta carte.']
            ]
          ],
          [
            'Vous avez eu ce que vous méritiez',
            { par: 0, f: 'vfin' },
            [
              ['vasseur', 'Sûrement.', 't'],
              ['nar', 'Il éteint l’enseigne. La rue paraît plus grande.']
            ]
          ],
          [
            'Si vous remboursez les gens, je vous aiderai à recommencer',
            { ok: 1, par: 16, f: 'vfin', act: 'vcl' },
            [
              [
                'vasseur',
                'Tu parles comme elle. Comme Mireille, il y a vingt ans. Elle me l’avait déjà proposé.',
                's'
              ],
              ['vasseur', '… Je commence par la dame du chemin de la Rivière.', 't']
            ]
          ]
        ]
      }
    ]
  },
  // ---------- chapitre 4 : la relève ----------
  {
    id: 'cle',
    ch: 3,
    t: 'La clé de Mireille',
    ou: 'morel',
    si: () => true,
    dec: 'depot',
    L: [
      [
        'morel',
        'C’est vide, hein ? J’ai donné les étagères à l’école. Ils ont une section électricité, maintenant.',
        'c'
      ],
      ['morel', 'Tiens. La clé. Elle n’ouvre plus rien, mais je ne voulais pas la jeter.', 'n'],
      {
        si: s => s.par >= 65,
        L: [
          ['morel', 'J’ai eu onze apprentis. Trois ont monté leur boîte. Un seul dont je parle à table.', 'c']
        ],
        non: [
          [
            'morel',
            'Tu n’as pas toujours pris le bon chemin. Mais tu l’as trouvé. C’est plus dur que de partir droit.',
            'n'
          ]
        ]
      },
      [
        'morel',
        'Maintenant, regarde Lou. Pas ses mains. Ses questions. Le jour où elle en pose une à laquelle tu ne sais pas répondre, elle est prête.',
        'n'
      ]
    ]
  },
  {
    id: 'erreur',
    ch: 3,
    t: 'Lou a la voix qui tremble',
    ou: 't2',
    si: s => s.t > (s.hT || 0),
    dec: 'chantier',
    L: [
      [
        'lou',
        'J’ai fait une bêtise. J’ai refermé trois boîtes sans resserrer les bornes. Je m’en suis rendu compte ce soir.',
        't'
      ],
      ['lou', 'Personne n’a rien vu. Mais je n’arrive pas à dormir.', 'i'],
      {
        q: 'Que lui dis-tu ?',
        c: [
          [
            'Merci de l’avoir dit. On y va, et on les resserre ensemble',
            {
              ok: 1,
              par: 10,
              act: 'lou1',
              x: 'Une borne mal serrée chauffe : c’est une cause classique d’incendie. Et un apprenti qu’on *remercie d’avouer* ne cachera jamais la prochaine erreur.'
            },
            [
              ['lou', 'Vous n’êtes pas fâché ?', 's'],
              ['moi', 'Je le serais si tu avais dormi.']
            ]
          ],
          [
            'C’est inadmissible. Je le ferai moi-même',
            {
              ok: 0,
              par: -4,
              x: 'Il faut resserrer, oui : une borne mal serrée chauffe. Mais punir l’aveu, c’est apprendre à *cacher*. On y retourne avec elle.'
            },
            [['nar', 'Elle hoche la tête. La fois d’après, elle hésitera avant de parler.']]
          ]
        ]
      }
    ]
  },
  {
    id: 'veille',
    ch: 3,
    t: 'La veille de l’examen',
    ou: 'ecole',
    si: s => {
      const a = s.eq.find(e => e.id === s.lou);
      return a && (a.k !== 'app' || a.x >= 55);
    },
    dec: 'bureau',
    L: [
      ['lou', 'J’ai tout oublié. Tout. Demande-moi quelque chose. Vite.', 'i'],
      ['moi', 'Circuit de prises en 2,5 mm² : quel disjoncteur ?'],
      ['lou', 'Vingt ampères. Au plus.', 'n'],
      ['moi', 'Avant de poser les mains dans un tableau ?'],
      [
        'lou',
        'Séparer, condamner, identifier, vérifier l’absence de tension. Avec le VAT testé avant et après.',
        'c'
      ],
      [
        'lou',
        '… À moi. Pourquoi le différentiel de 30 milliampères ne protège pas si on touche la phase et le neutre en même temps ?',
        'r'
      ],
      {
        q: 'Lou attend ta réponse.',
        c: [
          [
            'Parce que tout le courant revient par le neutre : il ne voit aucune fuite',
            {
              ok: 1,
              par: 4,
              dom: 'norme',
              x: 'Le différentiel *compare* l’aller et le retour. Entre phase et neutre, ce qui part revient : pour lui, tout va bien. Seul un courant qui *fuit vers la terre* le fait couper.'
            },
            [['lou', 'Exact. Donc même avec un différentiel, on coupe avant. Toujours.', 'c']]
          ],
          [
            'Parce que 30 milliampères, c’est trop peu pour lui',
            {
              ok: 0,
              dom: 'norme',
              x: 'Non : le différentiel *compare* l’aller et le retour. Entre phase et neutre, ce qui part revient : il ne voit *aucune fuite*, quelle que soit l’intensité.'
            },
            [
              ['lou', 'Raté ! Il compare l’aller et le retour. Et là, tout revient.', 'r'],
              ['lou', 'Je viens de t’apprendre un truc. Je vais dormir comme un bébé.', 'c']
            ]
          ]
        ]
      }
    ]
  },
  {
    id: 'mieux',
    ch: 3,
    t: 'Elle a trouvé avant toi',
    ou: 'vidal',
    si: s => {
      const a = s.eq.find(e => e.id === s.lou);
      return a && a.k !== 'app';
    },
    dec: 'bureau',
    L: [
      [
        'nar',
        'L’imprimerie est arrêtée. Tu cherches depuis une heure. Lou arrive, regarde l’armoire, et pose sa main sur le contacteur.'
      ],
      ['lou', 'Il vibre. Tu ne l’entends pas ? La bobine reçoit moins que sa tension.', 'n'],
      ['nar', 'Tu mesures. Elle a raison : une borne oxydée, sur le circuit de commande.'],
      ['lou', 'Tu m’as appris à mesurer. Mais Mireille m’a appris à écouter.', 'c'],
      ['moi', 'Elle ne m’a jamais dit ça, à moi.'],
      ['lou', 'Elle m’a dit que tu répondrais exactement ça.', 'r']
    ]
  },
  {
    id: 'rachat',
    ch: 3,
    t: 'M. Delmas a une proposition',
    ou: 'mairie',
    si: s => s.eur >= 30000,
    dec: 'bureau',
    L: [
      [
        'delmas',
        'Un grand groupe veut racheter votre entreprise. Cher. Ils garderaient l’enseigne, pas forcément les gens.',
        'n'
      ],
      ['delmas', 'Vous pourriez vous arrêter demain. Qu’est-ce que je leur réponds ?', 'c'],
      {
        q: 'Ta réponse ?',
        c: [
          [
            'Non. Cette boîte ira à ceux qui la font vivre',
            { par: 10, f: 'garde' },
            [
              [
                'delmas',
                'Mon prédécesseur m’avait dit que Mme Morel lui avait répondu la même chose. Mot pour mot.',
                's'
              ]
            ]
          ],
          [
            'Dites-leur que j’y réfléchis',
            { par: 0, f: 'vend' },
            [['delmas', 'Ils attendront. L’argent sait attendre. Les gens, un peu moins.', 'n']]
          ]
        ]
      }
    ]
  }
];

/** Lou devient l'apprentie, ou rejoint l'équipe comme telle si la place était prise. */
function hiLou(s) {
  if (s.eq.some(e => e.p === 'Lou')) return;
  s.eq.push({ id: s.id++, p: 'Lou', f: true, k: 'app', br: 950, niv: 1, x: 8, mor: 90 });
}
const HI_ACT = {
  sof: s =>
    s.eq.some(e => e.p === 'Sofiane') ||
    s.eq.push({ id: s.id++, p: 'Sofiane', k: 'cp', br: 2245, niv: 3, x: 30, mor: 95 }),
  sof2: s =>
    s.eq.some(e => e.p === 'Sofiane') ||
    s.eq.push({ id: s.id++, p: 'Sofiane', k: 'cp', br: 1899, niv: 3, x: 30, mor: 38 }),
  mat: s =>
    s.eq.some(e => e.p === 'Mathis') ||
    s.eq.push({ id: s.id++, p: 'Mathis', k: 'cp', br: 1899, niv: 2, x: 20, mor: 92 }),
  vcl: s => {
    const L = ['id_hs', 'borne', 'open_N'],
      C = ['M. Hamon', 'M. Jolivet', 'Mme Colas'];
    s.ap = s.ap.filter(a => !C.includes(a.cl));
    L.forEach((p, i) => s.ap.unshift({ id: s.id++, k: 'dep', cl: C[i], p, lim: s.t + 24, vs: 1 }));
  },
  lou1: s => {
    const a = s.eq.find(e => e.id === s.lou);
    if (a) ((a.mor = 100), boSavoir(a, 12));
  }
};
/** La prochaine scène prête, s'il y en a une. Elles laissent respirer : quelques demi-journées entre deux. */
function hiPrete() {
  const s = hiS();
  if (s.t < (s.hT || 0)) return null;
  return HI.find(h => h.ch === s.ch && !s.hv[h.id] && h.si(s)) || null;
}
const hiVa = h => boCarteOu(() => viRoule(viGet(h.ou || 'morel'), () => boScene(h, () => boBureau('jour'))));
/** Effets d'un choix. */
function hiEffet(o) {
  const s = hiS();
  if (o.par) s.par = Math.max(0, Math.min(100, s.par + o.par));
  if (o.eur) hiArgent(o.eur, 'Une histoire en ville');
  if (o.avis) boAvis(o.avis);
  if (o.f) s.hf[o.f] = s.t || 1;
  if (o.act) HI_ACT[o.act](s);
  if (o.dom) prNote(o.dom, o.ok ? 1 : 0);
  if (o.ok) boXp({ cli: 8, ges: s.ch ? 6 : 0 });
  save();
}

/** Joue une scène, réplique après réplique. fin() à la fin. */
function boScene(h, fin, o = {}) {
  const s = hiS(),
    file = [...h.L];
  let dec = h.dec,
    G = null, // qui est à gauche, qui est à droite
    D = null,
    cur = null,
    n = 0;
  const son = () => anS().voix;
  app.innerHTML = `<div class="hi" id="hi"><div class="hi-f" id="hif"></div><div class="hi-s" id="his"></div><header><button class="bo-x" id="hix" aria-label="Passer la scène">${ic('x')}</button><b>${esc(h.t)}</b><button class="bo-x" id="hiv" aria-label="Voix">${ic(son() ? 'son' : 'muet')}</button></header><section class="hi-t" id="hit" aria-live="polite"></section></div>`;
  scrollTo(0, 0);
  const E = id => document.getElementById(id),
    fond = () =>
      (E('hif').innerHTML =
        `<svg viewBox="0 0 360 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${hiDecor(dec)}</svg>`),
    fini = () => {
      audioStop();
      if (!o.libre) {
        s.hv[h.id] = 1;
        s.hT = s.t + ri(3, 5);
        save();
      }
      fin();
    },
    // les deux derniers personnages restent à l'écran, celui qui parle est en avant
    acteurs = (qui, e) => {
      if (HI_PERSO[qui]) {
        if (G && G[0] === qui) G[1] = e;
        else if (D && D[0] === qui) D[1] = e;
        else if (!G) G = [qui, e];
        else if (!D) D = [qui, e];
        else if (cur === 'G') D = [qui, e];
        else G = [qui, e];
        cur = G && G[0] === qui ? 'G' : 'D';
      }
      const v = (z, c) =>
        z
          ? `<svg viewBox="0 0 240 300" class="${c}${qui === z[0] ? ' on' : ''}${D ? '' : ' seul'}" aria-hidden="true">${hiPerso(z[0], z[1])}</svg>`
          : '';
      E('his').innerHTML = v(G, 'g') + v(D, 'd');
    },
    suite = () => {
      const l = file.shift();
      if (!l) return fini();
      if (l.dec) return ((dec = l.dec), (G = D = cur = null), fond(), acteurs(''), suite());
      if (l.fn) return (l.fn(s), save(), suite());
      if (l.si) return (file.unshift(...((l.si(s) ? l.L : l.non) || [])), suite());
      if (l.c) return choix(l);
      if (l.o) return ordre(l);
      const [qui, tx, e] = l,
        p = HI_PERSO[qui];
      n++;
      acteurs(qui, e || 'n');
      E('hit').className = 'hi-t ' + (qui === 'moi' ? 'moi' : qui === 'nar' ? 'nar' : '');
      E('hit').innerHTML =
        `<button class="hi-r" id="hir">${p || qui === 'moi' ? `<b>${p ? esc(p.n) : 'Toi'}</b>` : ''}<span>${boTx(tx)}</span><u aria-hidden="true"></u></button>`;
      E('hir').onclick = () => (fxSound('tick'), audioStop(), suite());
      if (son() && qui !== 'moi') {
        const b = E('his').querySelector('.on .hi-bo');
        if (audioDit(anTxt(tx), () => b && b.classList.remove('parle')) && b) b.classList.add('parle');
      } else audioStop();
    },
    // l'explication reste à l'écran jusqu'à ce qu'on la ferme
    expl = (ok, x, f) => {
      if (!x) return f();
      E('hit').className = 'hi-t';
      E('hit').innerHTML =
        `<div class="hi-x ${ok ? 'ok' : 'ko'}"><b>${ok ? 'Bon réflexe' : 'À retenir'}</b><p>${boTx(x)}</p></div><button class="btn y bo-go" id="hic">Continuer</button>`;
      E('hic').onclick = f;
    },
    choix = l => {
      audioStop();
      E('hit').className = 'hi-t ch';
      const M = shuf(l.c.map((c, i) => i));
      E('hit').innerHTML =
        `<p class="hi-q">${boTx(l.q)}</p>${M.map(i => `<button data-c="${i}">${boTx(l.c[i][0])}</button>`).join('')}`;
      E('hit')
        .querySelectorAll('[data-c]')
        .forEach(
          b =>
            (b.onclick = () => {
              const [t, f, su] = l.c[+b.dataset.c];
              fxSound(f.ok === 0 ? 'ko' : 'ok');
              if (f.ok === 0)
                prFaute(f.dom || 'cli', {
                  p: h.t,
                  q: l.q,
                  toi: t,
                  b: (l.c.find(c => c[1].ok) || [''])[0],
                  x: f.x || ''
                });
              hiEffet(f);
              file.unshift(['moi', t], ...(su || []));
              expl(f.ok !== 0, f.x, suite);
            })
        );
    },
    ordre = l => {
      audioStop();
      E('hit').className = 'hi-t ch';
      const M = shuf(l.o.map((_, i) => i));
      let k = 0,
        err = 0;
      E('hit').innerHTML =
        `<p class="hi-q">${boTx(l.q)}</p>${M.map(i => `<button data-o="${i}"><i></i>${boTx(l.o[i])}</button>`).join('')}`;
      E('hit')
        .querySelectorAll('[data-o]')
        .forEach(
          b =>
            (b.onclick = () => {
              if (b.disabled) return;
              if (+b.dataset.o !== k) {
                err++;
                fxSound('ko');
                fxBuzz([40, 30, 40]);
                b.classList.add('non');
                return setTimeout(() => b.classList.remove('non'), 420);
              }
              k++;
              b.disabled = true;
              b.classList.add('oui');
              b.querySelector('i').textContent = k;
              fxSound('ok');
              if (k === l.o.length) {
                if (l.fin) l.fin(err);
                else hiEffet({ ok: err < 2 ? 1 : 0, dom: l.dom || (h.id === 'seconde' ? 'secu' : 'cli') });
                setTimeout(() => expl(err < 2, l.x, suite), 500);
              }
            })
        );
    };
  fond();
  E('hiv').onclick = () => {
    anS().voix = !anS().voix;
    save();
    E('hiv').innerHTML = ic(son() ? 'son' : 'muet');
    if (!son()) audioStop();
  };
  let conf = 0;
  E('hix').onclick = () => {
    // les choix comptent : on ne passe pas une scène par accident
    if (file.some(l => l.c) && !conf++) return toast('Il reste un choix à faire. Touche encore pour quitter');
    audioStop();
    boBureau('jour');
  };
  suite();
}

/** L'épilogue : ce que chacun est devenu, selon les choix faits en route. */
function hiFin(s) {
  const f = s.hf || {};
  return [
    ['nar', 'Le temps passe. Les camions changent, les visages un peu aussi.'],
    f.signal
      ? [
          'sanchez',
          'J’ai été remboursée, vous savez. Pas tout. Mais assez pour refaire la cuisine. Vous repasserez ?',
          'c'
        ]
      : ['sanchez', 'Ma lumière marche toujours. Je pense à vous tous les soirs, en l’allumant.', 'c'],
    f.vfin
      ? s.par >= 60
        ? [
            'vasseur',
            'Je suis formateur, maintenant. Je leur apprends tout ce qu’il ne faut pas faire. Je suis très bon.',
            'r'
          ]
        : ['nar', 'Le local de Vasseur est devenu une librairie. Personne ne se souvient de l’enseigne.']
      : [
          'nar',
          'Vasseur a changé de ville, et d’enseigne. Quelqu’un, là-bas, garde ses factures dans un tiroir.'
        ],
    f.accident
      ? [
          'sofiane',
          'Je forme les nouveaux. Je leur montre ma main. Après ça, ils sortent tous leur VAT.',
          'n'
        ]
      : [
          'sofiane',
          'Je forme les nouveaux. Je leur raconte l’étiquette qui mentait. Ça marche à tous les coups.',
          'c'
        ],
    [
      'morel',
      'Je suis passée devant l’école hier. Il y a un tableau d’honneur. Avec un nom que je connais.',
      'c'
    ],
    s.par >= 70
      ? [
          'morel',
          'Tu sais ce qu’on dit de toi en ville ? Rien. On donne ton numéro, c’est tout. C’est le plus beau compliment du métier.',
          'c'
        ]
      : [
          'morel',
          'Tu n’as pas toujours pris la route la plus droite. Mais tu as appris à la montrer aux autres.',
          'n'
        ],
    ['lou', 'Patronne. Ça me fait bizarre. J’ai gardé ton crochet, dans l’entrée. Au cas où.', 'c'],
    [
      'nar',
      'Sur le mur du dépôt, une feuille jaunie : « On ne touche à rien sans avoir vérifié l’absence de tension. »'
    ]
  ];
}

/* VITA · tout le contenu de la partie Apprendre : modules, mises en situation, idées reçues, sources.
   Chaque module cite ses sources (champ « src » : clé de SOURCES, puis l'endroit précis).
   Reformulé à partir des documents cités, adapté au Sénégal. À FAIRE VALIDER par un formateur en secourisme.
   Champs d'une étape : h titre, t texte, p dessin, liste signes, non à éviter, cas cas particulier, wo wolof (provisoire). */
(function () {
  'use strict';

  const SOURCES = {
    psc: { court: 'Références PSC 2026', nom: 'Références techniques nationales « Premiers secours citoyen »', qui: 'Direction générale de la Sécurité civile, France, édition juillet 2026', url: 'https://www.secourisme.net/IMG/pdf/re_fe_rences_techniques_nationales_-_premiers_secours_citoyen.pdf' },
    ifrc: { court: 'Croix-Rouge internationale 2020', nom: 'International first aid, resuscitation and education guidelines', qui: 'Fédération internationale de la Croix-Rouge et du Croissant-Rouge, 2020', url: 'https://www.ifrc.org/sites/default/files/2022-02/EN_GFARC_GUIDELINES_2020.pdf' },
    rcuk: { court: 'Resuscitation Council UK 2025', nom: 'First aid guidelines et Adult basic life support guidelines', qui: 'Resuscitation Council UK, 2025, adaptées des recommandations européennes', url: 'https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/first-aid-guidelines' },
    msf: { court: 'MSF, guide clinique', nom: 'Crises généralisées tonico-cloniques', qui: 'Médecins Sans Frontières, octobre 2024', url: 'https://medicalguidelines.msf.org/fr/node/176' },
    oms: { court: 'OMS 2026', nom: 'Noyade, principaux faits', qui: 'Organisation mondiale de la Santé, mai 2026', url: 'https://www.who.int/fr/news-room/fact-sheets/detail/drowning' },
  };

  const GROUPES = [['base', 'Les gestes vitaux'], ['malaise', 'Malaises et maladies'], ['accident', 'Accidents']];

  const MODULES = [
    { id: 'alerter', groupe: 'base', nom: 'Protéger et alerter', min: 3, img: 'guider', src: [['psc', 'p. 10 à 12']],
      etapes: [
        { h: 'Protégez-vous d’abord', t: 'Regardez avant d’approcher : circulation, feu, courant, eau, bagarre. Un sauveteur blessé fait une victime de plus.', p: 'securite', non: 'Déplacer la personne, sauf si un danger réel la menace tout de suite.' },
        { h: 'Appelez le bon numéro', t: 'Pour un problème de santé, appelez le SAMU au 1515. Pour la police, la gendarmerie ou les pompiers, le 112 est le numéro unique depuis novembre 2026.', wo: 'Wool 1515', p: 'appel' },
        { h: 'Donnez le lieu exact', t: 'Quartier, rue, et surtout un repère que tout le monde connaît : mosquée, école, station, pharmacie. Dites aussi l’étage ou l’entrée.', p: 'lieu' },
        { h: 'Décrivez en trois phrases', t: 'Ce qui s’est passé, combien de personnes sont touchées, dans quel état elles sont. Donnez aussi votre numéro de téléphone.', p: 'appel' },
        { h: 'Restez en ligne', t: 'Mettez le haut-parleur et suivez les consignes. C’est le SAMU qui vous dit de raccrocher.', p: 'heure' },
        { h: 'Envoyez quelqu’un au-devant', t: 'Demandez à une personne d’attendre les secours au bord de la route et de les guider jusqu’à la victime.', p: 'guider' }],
      quiz: [
        ['Que faire avant d’approcher la victime ?', ['Vérifier qu’il n’y a plus de danger', 'Courir la relever', 'Prendre une vidéo'], 0, 'On protège d’abord : soi-même, la victime, les autres.'],
        ['Quel numéro pour une urgence médicale au Sénégal ?', ['Le 15', 'Le 1515', 'Le 911'], 1, 'Le SAMU national répond au 1515, gratuitement, jour et nuit.'],
        ['Quelle information aide le plus à vous trouver ?', ['La couleur du ciel', 'Un repère connu, comme une mosquée ou une station', 'Votre prénom'], 1, 'Beaucoup de rues n’ont pas de plaque : un repère connu fait gagner des minutes.'],
        ['Quand raccrocher ?', ['Dès que j’ai donné l’adresse', 'Quand le SAMU me le dit', 'Après une minute'], 1, 'L’opérateur peut encore vous poser des questions et vous guider dans les gestes.']] },

    { id: 'cardiaque', groupe: 'base', nom: 'Arrêt cardiaque', min: 5, img: 'masser', src: [['psc', 'p. 26 à 35'], ['rcuk', 'Adult basic life support']],
      etapes: [
        { h: 'Comment le reconnaître', p: 'reagit', liste: ['Elle s’effondre et ne répond pas', 'Elle ne réagit pas quand on lui prend la main', 'Elle ne respire pas, ou respire mal : lent, bruyant, par à-coups'], cas: ['Attention', 'de courtes secousses, comme une crise d’épilepsie, peuvent marquer le début de l’arrêt.'] },
        { h: 'Vérifiez qu’elle réagit', t: 'Parlez-lui : « Vous m’entendez ? Serrez-moi la main. » Secouez doucement ses épaules. Sans réponse, demandez de l’aide et allongez-la sur le dos.', wo: 'Ndax dégg nga ma?', p: 'reagit' },
        { h: 'Regardez si elle respire', t: 'Une main sur le front, deux doigts sous le menton : basculez la tête en arrière. Regardez, écoutez, sentez pendant 10 secondes au plus.', wo: 'Xoolal ndax mu ngi noyyi', p: 'respire', non: 'Prendre des râles isolés pour une respiration. C’est un arrêt cardiaque.' },
        { h: 'Faites appeler le 1515', t: 'Désignez une personne précise : « Toi, appelle le 1515 et cherche un défibrillateur. » Seul, mettez le haut-parleur et massez en même temps.', wo: 'Wool 1515', p: 'appel' },
        { h: 'Massez au centre de la poitrine', t: 'Talon de la main sur le bas du sternum, l’autre main dessus, bras tendus. Enfoncez d’environ 5 cm, sans dépasser 6, à 100 ou 120 par minute. Laissez remonter à chaque fois.', wo: 'Bësal ci digg dënn bi, bu dëgër te gaaw', p: 'masser', cas: ['Enfant', 'une seule main, un tiers de l’épaisseur de la poitrine.'] },
        { h: 'Faut-il faire du bouche-à-bouche ?', t: 'Si vous avez appris : 30 compressions, puis 2 insufflations. Sinon, massez sans vous arrêter. C’est déjà ce qui compte le plus.', p: 'souffler', cas: ['Enfant et bébé', '15 compressions, puis 2 insufflations si vous êtes formé.'] },
        { h: 'Posez le défibrillateur', t: 'Allumez-le, collez les électrodes sur la peau nue et sèche, suivez la voix. Tout le monde peut s’en servir. Reprenez le massage juste après.', wo: 'Bul ko laal', p: 'dae', non: 'Toucher la victime pendant l’analyse et le choc.' },
        { h: 'Relayez-vous', t: 'On fatigue vite. Changez de personne toutes les 2 minutes environ, sans pause, jusqu’à l’arrivée des secours.', wo: 'Bul taxaw ba ndimbal mi agsi', p: 'masser' }],
      quiz: [
        ['À quel rythme faut-il masser ?', ['60 à 80 par minute', '100 à 120 par minute', '150 par minute'], 1, 'Entre 100 et 120 compressions par minute, soit presque 2 par seconde.'],
        ['Elle ne répond pas et fait des râles isolés. Que faites-vous ?', ['J’attends, elle respire', 'Je la mets sur le côté', 'Je fais appeler le 1515 et je masse'], 2, 'Une respiration lente, bruyante et inefficace est un signe d’arrêt cardiaque.'],
        ['Vous n’avez jamais appris le bouche-à-bouche. Que faire ?', ['Masser sans s’arrêter', 'Ne rien faire', 'Essayer quand même toutes les 5 compressions'], 0, 'Le massage seul, sans interruption, est la consigne pour une personne non formée.'],
        ['Que faire pendant l’analyse du défibrillateur ?', ['Continuer à masser', 'Ne pas toucher la victime', 'Lui donner à boire'], 1, 'Un mouvement peut fausser l’analyse. On reprend le massage juste après.']] },

    { id: 'etouffement', groupe: 'base', nom: 'Étouffement', min: 4, img: 'heimlich', src: [['psc', 'p. 20 à 25'], ['rcuk', 'First aid, Choking']],
      etapes: [
        { h: 'Total ou partiel ?', p: 'tousser', liste: ['Elle parle, tousse ou crie : l’air passe encore', 'Elle ne peut plus ni parler, ni tousser, ni crier : c’est total, agissez'], cas: ['Le plus souvent', 'cela arrive en mangeant, chez l’enfant et la personne âgée.'] },
        { h: 'Elle tousse ? Encouragez-la', t: 'Demandez-lui si elle s’étouffe et dites-lui de tousser fort. Restez près d’elle et surveillez : la toux peut faiblir.', wo: 'Sëqëtal!', p: 'tousser', non: 'Taper dans le dos tant qu’elle tousse bien.' },
        { h: 'Jusqu’à 5 claques dans le dos', t: 'Mettez-vous sur le côté, soutenez sa poitrine, penchez-la en avant. Frappez entre les omoplates avec le talon de la main.', wo: 'Dóor ko ci ginnaawam juróomi yoon', p: 'dos' },
        { h: 'Jusqu’à 5 compressions du ventre', t: 'Derrière elle, le poing juste au-dessus du nombril, l’autre main dessus. Tirez franchement vers vous et vers le haut.', wo: 'Bësal biiram juróomi yoon', p: 'heimlich', cas: ['Femme enceinte ou personne forte', 'appuyez au milieu de la poitrine, pas sur le ventre.'] },
        { h: 'Pour un bébé', t: 'À plat ventre sur votre avant-bras, la tête plus basse : jusqu’à 5 claques. Puis sur le dos, sur vos cuisses : jusqu’à 5 compressions de la poitrine avec les deux pouces.', p: 'bebe', non: 'Appuyer sur le ventre d’un bébé.' },
        { h: 'Alternez, puis appelez', t: 'Recommencez claques et compressions, et faites appeler le 1515. Si elle perd connaissance, allongez-la et commencez le massage cardiaque.', wo: 'Wool 1515', p: 'masser', non: 'Chercher l’objet à l’aveugle avec les doigts.' }],
      quiz: [
        ['Elle tousse fortement. Que faites-vous ?', ['Je l’encourage à tousser', 'Je la tape dans le dos', 'Je lui donne de l’eau'], 0, 'Tant qu’elle tousse, la toux est plus efficace que nos gestes.'],
        ['Où frapper ?', ['Sur la nuque', 'Entre les omoplates', 'Sur les reins'], 1, 'Entre les omoplates, la personne penchée en avant.'],
        ['Que faire pour une femme enceinte ?', ['Compressions du ventre', 'Compressions de la poitrine', 'Rien'], 1, 'On appuie au milieu de la poitrine, comme pour un massage, mais debout derrière elle.'],
        ['L’objet est sorti, elle respire. C’est fini ?', ['Oui, elle peut rentrer', 'Non, il faut un avis médical', 'Oui, si elle boit de l’eau'], 1, 'Un petit morceau peut rester, et les compressions peuvent blesser. Appelez le 1515.']] },

    { id: 'inconscience', groupe: 'base', nom: 'Perte de connaissance', min: 4, img: 'pls', src: [['psc', 'p. 36 à 39'], ['rcuk', 'First aid, Recovery position']],
      etapes: [
        { h: 'Comment la reconnaître', p: 'reagit', liste: ['Elle ne répond pas et ne réagit pas', 'Mais son ventre et sa poitrine se soulèvent normalement'], cas: ['Le danger', 'sur le dos, sa langue ou un vomissement peut l’étouffer.'] },
        { h: 'Vérifiez sa respiration', t: 'Basculez la tête en arrière, menton relevé. Regardez, écoutez, sentez pendant 10 secondes au plus. Si elle ne respire pas bien, massez.', wo: 'Xoolal ndax mu ngi noyyi', p: 'respire' },
        { h: 'Préparez le retournement', t: 'Enlevez ses lunettes. Placez son bras le plus proche à angle droit. Posez le dos de son autre main contre son oreille, et relevez son genou le plus éloigné.', p: 'plier' },
        { h: 'Tournez-la vers vous', t: 'Tirez sur le genou d’un seul geste, sans brusquer. Ajustez la jambe à angle droit et ouvrez sa bouche vers le sol.', wo: 'Tëral ko ci wetam', p: 'pls', cas: ['Femme enceinte', 'tournez-la sur le côté gauche.'] },
        { h: 'Après un choc, laissez-la sur le dos', t: 'Chute, accident ou cause inconnue : ne la tournez pas. Gardez la tête basculée et surveillez. Si elle vomit, tournez-la en gardant la tête et le dos alignés.', p: 'immobile' },
        { h: 'Appelez et surveillez', t: 'Appelez le 1515. Gardez la main sur son ventre et contrôlez sa respiration sans arrêt. Si elle s’arrête, commencez le massage.', wo: 'Wool 1515', p: 'appel' }],
      quiz: [
        ['Elle ne répond pas mais respire bien, sans choc. Que faire ?', ['La laisser sur le dos', 'La mettre sur le côté', 'L’asseoir'], 1, 'Sur le côté, bouche ouverte, elle ne risque pas de s’étouffer.'],
        ['Elle est tombée d’un toit et respire. Que faire ?', ['La mettre tout de suite sur le côté', 'La laisser sur le dos et surveiller', 'La relever'], 1, 'Après un choc, on bouge le moins possible. On la tourne seulement si elle vomit.'],
        ['Combien de temps pour vérifier la respiration ?', ['10 secondes au plus', '1 minute', '5 minutes'], 0, 'Au-delà de 10 secondes, on perd un temps précieux.'],
        ['Peut-on lui donner à boire ?', ['Oui, de l’eau fraîche', 'Oui, du sucre', 'Non, jamais'], 2, 'Une personne inconsciente ne peut pas avaler : elle risque de s’étouffer.']] },

    { id: 'hemorragie', groupe: 'base', nom: 'Saignement grave', min: 4, img: 'saigne', src: [['psc', 'p. 15 à 19'], ['rcuk', 'First aid, Control of life-threatening bleeding']],
      etapes: [
        { h: 'Comment le reconnaître', p: 'saigne', liste: ['Le sang imbibe un mouchoir en quelques secondes', 'Il ne s’arrête pas tout seul'], cas: ['Pensez à vérifier', 'un vêtement épais ou sombre peut cacher le sang.'] },
        { h: 'Appuyez tout de suite', t: 'Appuyez fort, directement sur la plaie, avec un tissu propre si possible. Si elle en est capable, la victime appuie elle-même.', wo: 'Bësal bu dëgër ci góom bi', p: 'saigne', cas: ['Protégez-vous', 'glissez votre main dans un gant ou un sac plastique.'], non: 'Retirer un couteau ou un morceau de verre planté.' },
        { h: 'Allongez et appelez', t: 'Allongez la personne et appelez le 1515. Couvrez-la : le froid aggrave son état.', wo: 'Tëral ko, bul bàyyi', p: 'appel' },
        { h: 'Gardez la pression', t: 'Ne relâchez pas. Pour vous libérer, serrez un tissu épais sur la plaie avec un lien large. Si ça saigne encore, appuyez par-dessus.', p: 'saigne', cas: ['Cou, tête, poitrine, ventre', 'pas de lien serré : gardez la main.'] },
        { h: 'En dernier recours, le garrot', t: 'Seulement sur un bras ou une jambe, si appuyer ne suffit pas. Lien large à 5 ou 7 cm au-dessus de la plaie, serré jusqu’à l’arrêt du sang.', p: 'garrot', non: 'Le poser sur le coude ou le genou, ou le desserrer ensuite.' },
        { h: 'Notez l’heure', t: 'Écrivez l’heure de pose du garrot et donnez-la aux secours. Parlez à la victime et surveillez : pâleur, sueurs, sensation de froid.', p: 'heure' },
        { h: 'Et si le nez saigne ?', t: 'Assis, tête penchée en avant. Se moucher, puis pincer les deux narines pendant 10 minutes sans relâcher.', p: 'nez', non: 'Pencher la tête en arrière.' }],
      quiz: [
        ['Premier geste devant un saignement abondant ?', ['Poser un garrot', 'Appuyer fort sur la plaie', 'Laver la plaie'], 1, 'La pression directe est toujours le premier geste.'],
        ['Où poser un garrot ?', ['Au-dessus de la plaie, sur le bras ou la jambe', 'Sur l’articulation', 'Au cou'], 0, 'Entre le cœur et la plaie, à 5 ou 7 cm, jamais sur une articulation.'],
        ['Un couteau est planté. Que faire ?', ['Le retirer vite', 'Le laisser en place', 'Le tourner'], 1, 'Il bouche en partie la plaie. Le retirer peut tout aggraver.'],
        ['Comment arrêter un saignement de nez ?', ['Tête en arrière', 'Tête en avant, narines pincées 10 minutes', 'S’allonger'], 1, 'Tête en arrière, le sang coule dans la gorge.']] },

    { id: 'avc', groupe: 'malaise', nom: 'AVC', min: 3, img: 'visage', src: [['psc', 'p. 40 et 41'], ['ifrc', 'p. 271 et 272'], ['rcuk', 'First aid, Stroke']],
      etapes: [
        { h: 'Le visage', t: 'Demandez-lui de sourire. Un côté de la bouche tombe ou ne bouge pas : c’est un signe.', p: 'visage' },
        { h: 'Les bras', t: 'Demandez-lui de lever les deux bras. L’un des deux retombe ou reste faible : c’est un signe.', p: 'bras' },
        { h: 'La parole', t: 'Faites-lui répéter une phrase simple. Elle cherche ses mots, parle de travers ou ne comprend pas : c’est un signe.', p: 'parole', cas: ['Autres signes soudains', 'perte de la vue, d’équilibre, ou mal de tête très violent.'] },
        { h: 'Un seul signe suffit : 1515', t: 'Notez l’heure du début et appelez tout de suite. Certains traitements ne marchent que dans les premières heures.', wo: 'Wool 1515', p: 'heure', non: 'Attendre que ça passe. Même si les signes disparaissent, appelez.' },
        { h: 'Installez-la et restez', t: 'Allongez-la confortablement, desserrez ses vêtements, parlez-lui. Si elle perd connaissance mais respire, tournez-la sur le côté.', wo: 'Dalal sa xel, maa ngi fi', p: 'rassurer' }],
      quiz: [
        ['Quels sont les trois tests rapides ?', ['Visage, bras, parole', 'Pouls, fièvre, tension', 'Yeux, oreilles, nez'], 0, 'Visage, bras, parole. Et l’heure, à noter.'],
        ['La bouche était de travers, c’est passé en 10 minutes. Que faire ?', ['Rien, c’est fini', 'Appeler quand même le 1515', 'Attendre demain'], 1, 'C’est parfois l’avertissement d’un AVC plus grave.'],
        ['Pourquoi noter l’heure ?', ['Pour le certificat', 'Le traitement dépend du temps écoulé', 'Cela ne sert à rien'], 1, 'Les médecins doivent savoir depuis combien de temps les signes ont commencé.']] },

    { id: 'malaise', groupe: 'malaise', nom: 'Malaise et douleur à la poitrine', min: 4, img: 'assis', src: [['psc', 'p. 40 à 42'], ['rcuk', 'First aid, Chest pain et Hypoglycaemia']],
      etapes: [
        { h: 'Les signes qui doivent alerter', p: 'assis', liste: ['Douleur dans la poitrine', 'Difficulté à respirer ou à parler', 'Sueurs abondantes, pâleur, sensation de froid', 'Malaise chez une personne diabétique'] },
        { h: 'Mettez-la au repos', t: 'Allongez-la, ou asseyez-la si elle respire mal. Desserrez ses vêtements. Elle ne doit plus faire d’effort.', wo: 'Dalal sa xel, maa ngi fi', p: 'assis', non: 'La faire marcher ou la conduire à moto.' },
        { h: 'Posez quatre questions', t: 'Quel âge avez-vous ? Depuis quand ? Est-ce déjà arrivé ? Quels médicaments prenez-vous ? Retenez les réponses pour le 1515.', p: 'parole' },
        { h: 'Appelez le 1515', t: 'Douleur dans la poitrine : appelez sans attendre. Aidez-la à prendre son traitement habituel si elle le demande ou si le SAMU le dit.', wo: 'Wool 1515', p: 'appel', non: 'Donner un médicament de votre propre initiative.' },
        { h: 'Diabète : pensez au sucre', t: 'Si elle est consciente et avale bien, donnez du sucre en morceaux, un jus ou une boisson sucrée. Recommencez si rien ne change après 15 minutes.', p: 'sucre', non: 'Donner quoi que ce soit à une personne inconsciente.' },
        { h: 'Elle sent qu’elle va s’évanouir ?', t: 'Allongez-la tout de suite. Si c’est impossible, dans un car rapide par exemple, faites-la s’accroupir ou croiser les jambes en serrant les muscles.', p: 'rassurer' }],
      quiz: [
        ['Un homme a mal à la poitrine et transpire. Que faire ?', ['L’emmener à moto à l’hôpital', 'Le mettre au repos et appeler le 1515', 'Le faire marcher un peu'], 1, 'Cela peut être un infarctus : repos complet et appel immédiat.'],
        ['Une personne diabétique est confuse mais avale bien. Que donner ?', ['Du sucre', 'Du sel', 'Rien'], 0, 'Un manque de sucre se corrige vite avec du sucre ou une boisson sucrée.'],
        ['Elle est maintenant inconsciente. Et le sucre ?', ['Sous la langue, vite', 'Rien dans la bouche, j’appelle le 1515', 'Une boisson sucrée'], 1, 'Elle risquerait de s’étouffer.']] },

    { id: 'epilepsie', groupe: 'malaise', nom: 'Crise d’épilepsie', min: 4, img: 'convulse', src: [['ifrc', 'p. 295 à 298'], ['msf', 'Gestes pendant une crise'], ['psc', 'p. 27']],
      etapes: [
        { h: 'Comment la reconnaître', p: 'convulse', liste: ['Elle tombe, son corps se raidit', 'Puis elle tremble par secousses', 'Sa respiration peut devenir bruyante'], cas: ['Rassurez autour de vous', 'l’épilepsie est une maladie du cerveau. Elle n’est pas contagieuse.'] },
        { h: 'Dégagez l’espace', t: 'Écartez ce qui peut la blesser et glissez un vêtement plié sous sa tête. Demandez aux curieux de reculer.', wo: 'Dindil li ko wër te mën koo gaañ', p: 'ecarter' },
        { h: 'Laissez passer la crise', t: 'Regardez l’heure et attendez. La plupart des crises s’arrêtent seules.', wo: 'Bul ko téye, bul def dara ci gémmiñam', p: 'convulse', non: 'Bloquer ses mouvements ou mettre quelque chose dans sa bouche.' },
        { h: 'Après la crise, sur le côté', t: 'Quand les secousses cessent, vérifiez qu’elle respire et tournez-la sur le côté. Si elle ne respire pas bien, massez : ce peut être un arrêt cardiaque.', wo: 'Tëral ko ci wetam', p: 'pls' },
        { h: 'Quand appeler le 1515', p: 'heure', liste: ['La crise dépasse 5 minutes ou recommence', 'C’est la première crise', 'Elle est blessée', 'Elle ne reprend pas connaissance'] },
        { h: 'Restez et rassurez', t: 'Elle sera confuse et peut-être gênée. Couvrez-la, parlez-lui doucement, restez jusqu’à ce qu’elle aille bien.', wo: 'Dalal sa xel, maa ngi fi', p: 'rassurer' }],
      quiz: [
        ['Que mettre dans la bouche pendant la crise ?', ['Une cuillère', 'Un tissu', 'Rien du tout'], 2, 'Un objet peut casser une dent ou étouffer la personne.'],
        ['Quand appeler le 1515 ?', ['Si la crise dépasse 5 minutes', 'Jamais, ça passe tout seul', 'Seulement le lendemain'], 0, 'Au-delà de 5 minutes, c’est une urgence grave.'],
        ['Que faire de ses mouvements ?', ['Les bloquer', 'Les laisser et protéger la tête', 'L’asseoir'], 1, 'La retenir peut la blesser.'],
        ['L’épilepsie est-elle contagieuse ?', ['Oui, par la salive', 'Oui, si on la touche', 'Non'], 2, 'On peut toucher et aider la personne sans aucun risque de contagion.']] },

    { id: 'chaleur', groupe: 'malaise', nom: 'Coup de chaleur', min: 3, img: 'ombre', src: [['psc', 'p. 41'], ['rcuk', 'First aid, Heat stroke'], ['ifrc', 'p. 332 à 336']],
      etapes: [
        { h: 'Comment le reconnaître', p: 'ombre', liste: ['Il fait très chaud, ou elle vient de faire un effort long', 'Fatigue, maux de tête, peau brûlante', 'Plus grave : elle est confuse, agitée, convulse ou s’évanouit'] },
        { h: 'À l’ombre, tout de suite', t: 'Emmenez-la dans un endroit frais et aéré. Enlevez les vêtements en trop.', p: 'ombre' },
        { h: 'Refroidissez-la', t: 'Mouillez tout son corps et ventilez. Linges mouillés, ventilateur, seau d’eau, glace dans un tissu sous les bras, au cou et à l’aine.', p: 'arroser' },
        { h: 'Faites boire, si elle avale bien', t: 'De l’eau fraîche, par petites quantités, seulement si elle est bien consciente.', p: 'sucre', non: 'Faire boire une personne confuse ou inconsciente.' },
        { h: 'Confusion ? 1515 immédiatement', t: 'C’est un coup de chaleur, une urgence vitale. Refroidissez d’abord, transportez ensuite, et continuez à refroidir jusqu’à l’arrivée des secours.', wo: 'Wool 1515', p: 'appel' }],
      quiz: [
        ['Un joueur titube et dit n’importe quoi en plein soleil. C’est…', ['De la fatigue, il finit le match', 'Une urgence vitale', 'Une insolation légère'], 1, 'La confusion par forte chaleur signe le coup de chaleur.'],
        ['Que faire en premier ?', ['Le refroidir tout de suite', 'Le conduire à l’hôpital sans rien faire', 'Le couvrir'], 0, 'On refroidit d’abord, on transporte ensuite.'],
        ['Il est confus. Lui donner de l’eau à boire ?', ['Oui, beaucoup', 'Non, il pourrait s’étouffer', 'Oui, glacée'], 1, 'On ne fait boire que quelqu’un de bien conscient. On le mouille à la place.']] },

    { id: 'route', groupe: 'accident', nom: 'Accident de la route', min: 4, img: 'securite', src: [['psc', 'p. 10 à 12, 37 et 47'], ['rcuk', 'First aid, Spinal motion restriction']],
      etapes: [
        { h: 'Protégez', t: 'Garez-vous après l’accident, feux de détresse allumés. Faites ralentir les véhicules des deux côtés et coupez les moteurs.', wo: 'Taxawal auto yi', p: 'securite' },
        { h: 'Alertez', t: 'SAMU au 1515, pompiers au 112. Donnez le lieu, le sens de circulation, le nombre de blessés et leur état.', wo: 'Wool 1515', p: 'appel' },
        { h: 'Ne déplacez pas les blessés', t: 'Demandez-leur de ne pas bouger, surtout la tête. Déplacez quelqu’un seulement s’il risque d’être brûlé ou percuté.', wo: 'Bul ko yëngal', p: 'immobile', non: 'Retirer le casque d’un motard qui respire, ou redresser un membre déformé.' },
        { h: 'Occupez-vous du plus grave', p: 'saigne', liste: ['Il saigne beaucoup : appuyez sur la plaie', 'Il ne répond pas et ne respire pas : massez', 'Il ne répond pas mais respire : laissez-le sur le dos et surveillez'] },
        { h: 'Parlez et couvrez', t: 'Protégez du soleil ou du froid, expliquez ce qui se passe. Quelqu’un qui semble aller bien peut s’aggraver : maux de tête, vomissements, somnolence.', wo: 'Dalal sa xel, maa ngi fi', p: 'rassurer' }],
      quiz: [
        ['Quelle est la toute première action ?', ['Sortir les blessés', 'Protéger les lieux', 'Prendre des photos'], 1, 'Protéger évite un second accident, qui toucherait aussi les secours.'],
        ['Un motard respire et parle. Son casque ?', ['On le laisse', 'On le retire vite', 'On tire doucement dessus'], 0, 'On bouge le moins possible la tête et le cou.'],
        ['Un blessé ne répond pas mais respire. Que faire ?', ['Le laisser sur le dos et surveiller', 'L’asseoir contre la voiture', 'Le mettre dans un taxi'], 0, 'Après un choc, on ne le tourne que s’il vomit.'],
        ['Sa jambe est déformée. Que faire ?', ['La remettre droite', 'Ne pas y toucher', 'La masser'], 1, 'On n’essaie jamais de redresser une fracture.']] },

    { id: 'brulure', groupe: 'accident', nom: 'Brûlure', min: 4, img: 'eau', src: [['psc', 'p. 45 et 46'], ['ifrc', 'p. 213 à 222']],
      etapes: [
        { h: 'De l’eau, tout de suite', t: 'Faites couler de l’eau tempérée, sans forte pression, pendant 10 minutes au moins, 20 si possible. Cela n’a d’intérêt que dans la première demi-heure.', p: 'eau', cas: ['Sans robinet', 'versez l’eau d’une bassine et récupérez-la pour recommencer.'], non: 'Mettre de la glace ou de l’eau glacée.' },
        { h: 'Retirez vêtements et bijoux', t: 'Enlevez-les pendant que l’eau coule, avant que la peau gonfle.', p: 'eau', non: 'Arracher un tissu collé à la peau.' },
        { h: 'Rien d’autre sur la brûlure', t: 'Ni dentifrice, ni huile, ni beurre, ni œuf : ces remèdes gênent les soins et peuvent infecter la plaie.', p: 'rien', non: 'Percer les cloques.' },
        { h: 'Grave ? Appelez le 1515', p: 'appel', liste: ['Plus grande que la moitié de la paume de la victime', 'Visage, cou, mains, articulations, parties intimes', 'Peau blanche, noire ou qui ne fait plus mal', 'Cause électrique ou chimique'], cas: ['Enfant et bébé', 'consultez toujours, même pour une petite brûlure.'] },
        { h: 'Électricité : coupez d’abord', t: 'Ne touchez pas la victime avant d’avoir coupé le courant au compteur. Ensuite seulement, vérifiez si elle respire.', p: 'courant' },
        { h: 'Petite brûlure : protégez-la', t: 'Quand la douleur est passée, couvrez avec un pansement propre ou un film alimentaire, sans serrer. Consultez si elle devient rouge, chaude ou suinte.', p: 'eau' }],
      quiz: [
        ['Combien de temps refroidir ?', ['30 secondes', '10 à 20 minutes', '1 heure'], 1, 'Au moins 10 minutes, idéalement 20, sous une eau tempérée.'],
        ['Un voisin apporte du dentifrice. Que faire ?', ['L’étaler vite', 'Refuser et continuer l’eau', 'Le mélanger à de l’huile'], 1, 'Aucun produit sur une brûlure grave sans avis médical.'],
        ['Une personne touche un fil électrique. Premier geste ?', ['La tirer par le bras', 'Couper le courant', 'Verser de l’eau'], 1, 'Si vous la touchez, vous risquez d’être électrocuté aussi.'],
        ['Une cloque s’est formée. Que faire ?', ['La percer', 'La laisser intacte', 'La frotter'], 1, 'La peau de la cloque protège de l’infection.']] },

    { id: 'noyade', groupe: 'accident', nom: 'Noyade', min: 3, img: 'bouee', src: [['rcuk', 'First aid, Drowning'], ['oms', 'Principaux faits']],
      etapes: [
        { h: 'N’entrez pas dans l’eau', t: 'Si vous n’êtes pas formé, restez au bord et appelez à l’aide. Un sauveteur non formé peut se noyer aussi.', p: 'bouee' },
        { h: 'Lancez ce qui flotte', t: 'Bouée, bidon vide fermé, planche, corde. Tendez une branche ou un tissu et tirez depuis le bord.', p: 'bouee' },
        { h: 'Faites appeler les secours', t: 'Pompiers au 112, SAMU au 1515. Gardez les yeux sur la victime pour ne pas perdre l’endroit.', wo: 'Wool 1515', p: 'appel' },
        { h: 'Sortie de l’eau, respire-t-elle ?', t: 'Allongez-la sur le dos et vérifiez pendant 10 secondes. Si elle respire sans répondre, tournez-la sur le côté.', wo: 'Xoolal ndax mu ngi noyyi', p: 'respire', non: 'Lui appuyer sur le ventre pour « vider l’eau ».' },
        { h: 'Elle ne respire pas : l’air d’abord', t: 'Ici, c’est l’air qui manque. Si vous savez faire, commencez par 5 insufflations, puis le massage. Sinon, massez sans vous arrêter.', p: 'souffler' },
        { h: 'Séchez et réchauffez', t: 'Retirez les vêtements mouillés et couvrez-la. Même si elle va mieux, elle doit être vue par un médecin.', p: 'rassurer', cas: ['Pour éviter le pire', 'un enfant près de l’eau, même une bassine, ne reste jamais seul.'] }],
      quiz: [
        ['Quelqu’un se noie. Vous nagez mal. Que faire ?', ['Plonger', 'Lancer un objet qui flotte et appeler', 'Partir chercher un ami'], 1, 'Tendre ou lancer depuis le bord sauve sans créer une deuxième victime.'],
        ['Sortie de l’eau, elle ne respire pas. Vous êtes formé. Par quoi commencer ?', ['5 insufflations', 'Appuyer sur le ventre', 'La mettre la tête en bas'], 0, 'Le cœur s’arrête par manque d’air : on lui en redonne d’abord.'],
        ['Où un petit enfant peut-il se noyer ?', ['Seulement en mer', 'Même dans une bassine', 'Seulement dans une piscine'], 1, 'Quelques centimètres d’eau suffisent. La surveillance est la meilleure protection.']] },
  ];

  const SITUATIONS = [
    { id: 'marche', module: 'cardiaque', titre: 'Au marché Tilène', p: 'masser', scenes: [
      ['Un vendeur de 50 ans s’effondre entre deux étals. La foule crie. Vous êtes à trois mètres.', 'Votre premier geste ?', [['Je vérifie qu’il répond et je regarde s’il respire', 1, 'Oui. En 10 secondes, vous savez s’il faut masser.'], ['Je lui verse de l’eau sur le visage', 0, 'L’eau ne sert à rien ici et fait perdre des secondes.'], ['Je l’assois contre un mur', 0, 'Il doit être à plat sur le dos pour qu’on puisse vérifier sa respiration et masser.']]],
      ['Il ne répond pas. Il fait un râle bruyant toutes les dix secondes.', 'Que comprenez-vous ?', [['Il respire, je le mets sur le côté', 0, 'Ces râles ne sont pas une vraie respiration. C’est le piège le plus courant.'], ['C’est un arrêt cardiaque', 1, 'Exact. Lent, bruyant, inefficace : on masse.']]],
      ['Vingt personnes regardent. Personne ne bouge.', 'Comment faire appeler les secours ?', [['Je crie : « Appelez quelqu’un ! »', 0, 'Dans une foule, chacun pense que l’autre va le faire.'], ['Je désigne une femme : « Vous, appelez le 1515, et revenez me dire »', 1, 'Parfait. Une personne, une mission, un retour.']]],
      ['Vous massez depuis deux minutes. Vos bras tremblent.', 'Et maintenant ?', [['Je m’arrête, j’ai fait ma part', 0, 'Sans massage, le cerveau ne reçoit plus d’oxygène.'], ['Je montre à un jeune et on se relaie toutes les 2 minutes', 1, 'Oui. Un massage efficace est un travail d’équipe.']]]] },
    { id: 'repas', module: 'etouffement', titre: 'Le repas du dimanche', p: 'dos', scenes: [
      ['Autour du thiéboudiène, votre oncle avale de travers. Il tousse très fort, le visage rouge.', 'Que faites-vous ?', [['Je lui tape dans le dos', 0, 'Il tousse encore : la toux est plus efficace que vos claques.'], ['Je l’encourage à tousser et je reste à côté', 1, 'Oui. Tant qu’il tousse, on surveille.']]],
      ['La toux s’arrête. Il ouvre la bouche, aucun son ne sort. Il porte les mains à sa gorge.', 'Que faites-vous ?', [['Je lui donne une boule de riz pour pousser l’arête', 0, 'Cela peut boucher complètement le passage.'], ['Je le penche en avant et je frappe entre les omoplates', 1, 'Oui, jusqu’à 5 claques vigoureuses.'], ['Je cherche avec mes doigts au fond de sa gorge', 0, 'À l’aveugle, vous risquez d’enfoncer le morceau.']]],
      ['Après 5 claques, rien ne sort.', 'Et ensuite ?', [['Jusqu’à 5 compressions au-dessus du nombril, puis je recommence', 1, 'Exact. Et quelqu’un appelle le 1515.'], ['J’attends l’ambulance', 0, 'Sans air, il perd connaissance en quelques minutes.']]],
      ['Le morceau sort. Votre oncle respire et veut finir son repas.', 'C’est terminé ?', [['Oui, tout va bien', 0, 'Un petit morceau peut rester dans les poumons, et les compressions peuvent blesser.'], ['Non, on appelle le 1515 pour un avis', 1, 'Bon réflexe, même quand tout semble réglé.']]]] },
    { id: 'marmite', module: 'brulure', titre: 'La marmite renversée', p: 'eau', scenes: [
      ['Dans la cour, Aïda, 4 ans, renverse de l’eau bouillante sur son bras. Elle hurle.', 'Votre premier geste ?', [['Je fais couler de l’eau tempérée sur son bras', 1, 'Oui, et pendant 10 à 20 minutes.'], ['Je la conduis tout de suite à l’hôpital', 0, 'La brûlure continue de s’étendre en profondeur. L’eau d’abord.'], ['Je mets de la glace', 0, 'Trop froid : cela abîme la peau et peut refroidir tout son corps.']]],
      ['Une voisine arrive avec du dentifrice, une autre avec un œuf.', 'Que répondez-vous ?', [['Merci, mais rien d’autre que de l’eau', 1, 'Bravo. Dire non poliment protège Aïda d’une infection.'], ['Le dentifrice, parce que ça refroidit', 0, 'L’impression de froid trompe. Le produit colle et gêne les soins.']]],
      ['Une cloque couvre la moitié de son avant-bras.', 'Est-ce grave ?', [['Non, c’est une simple cloque', 0, 'Au-delà de la moitié de la paume de la victime, une brûlure avec cloques est grave.'], ['Oui, j’appelle le 1515 en continuant l’eau', 1, 'Oui. Et chez un enfant, on demande toujours un avis médical.']]]] },
    { id: 'jakarta', module: 'route', titre: 'Chute de Jakarta', p: 'securite', scenes: [
      ['Une moto Jakarta glisse à un carrefour. Le conducteur est au sol, casque sur la tête. Les voitures passent tout près.', 'Que faites-vous d’abord ?', [['Je cours le tirer sur le trottoir', 0, 'Vous risquez d’être percuté et d’aggraver ses blessures.'], ['Je fais ralentir les voitures des deux côtés', 1, 'Oui. On protège avant tout.']]],
      ['Il parle et se plaint du cou.', 'Et son casque ?', [['Je le laisse et je lui demande de ne pas bouger la tête', 1, 'Exact. Le moindre mouvement du cou peut être grave.'], ['Je l’enlève pour qu’il respire mieux', 0, 'Il parle, donc il respire. Retirer le casque ferait bouger le cou.']]],
      ['Du sang coule de sa cuisse et trempe son pantalon en quelques secondes.', 'Que faites-vous ?', [['J’appuie fort dessus avec mon tee-shirt', 1, 'Oui, sans relâcher, jusqu’aux secours.'], ['Je pose tout de suite un garrot', 0, 'La pression directe d’abord. Le garrot, seulement si elle ne suffit pas.']]],
      ['Un taxi propose de l’emmener.', 'Vous acceptez ?', [['Oui, c’est plus rapide', 0, 'Le plier dans un taxi peut aggraver une blessure du cou ou du dos.'], ['Non, on attend le 1515 sans le bouger', 1, 'Oui. On le couvre et on lui parle.']]]] },
    { id: 'navetane', module: 'chaleur', titre: 'Match de navétane', p: 'ombre', scenes: [
      ['16 heures, plein soleil. Un joueur titube, puis demande où il est.', 'Que pensez-vous ?', [['Il est fatigué, il va récupérer', 0, 'La confusion change tout : ce n’est plus de la fatigue.'], ['C’est peut-être un coup de chaleur', 1, 'Oui, une urgence vitale.']]],
      ['Vous l’avez amené à l’ombre. Sa peau est brûlante.', 'Que faites-vous ?', [['Je mouille tout son corps et je l’évente', 1, 'Oui, tout de suite, avec tout ce que vous avez.'], ['Je le couvre pour qu’il transpire', 0, 'Il faut faire baisser sa température, pas l’augmenter.']]],
      ['L’entraîneur veut lui faire boire deux litres d’eau. Le joueur répond à peine.', 'Vous le laissez faire ?', [['Oui, il est déshydraté', 0, 'Confus, il peut avaler de travers et s’étouffer.'], ['Non, on continue à le mouiller et on appelle le 1515', 1, 'Exact. Refroidir d’abord, transporter ensuite.']]]] },
  ];

  const IDEES = [
    ['Pendant une crise d’épilepsie, il faut mettre une cuillère dans la bouche.', 0, 'On ne met jamais rien : risque de dents cassées et d’étouffement.', 'ifrc', 'p. 295'],
    ['L’épilepsie est contagieuse.', 0, 'C’est une maladie du cerveau. Toucher la personne est sans danger.', 'ifrc', 'p. 298'],
    ['Le dentifrice soulage une brûlure.', 0, 'Il colle à la plaie et gêne les soins. Seulement de l’eau tempérée, 10 à 20 minutes.', 'psc', 'p. 45 et 46'],
    ['Une personne sans formation peut utiliser un défibrillateur.', 1, 'L’appareil parle et décide seul s’il faut un choc.', 'psc', 'p. 33'],
    ['Quand on saigne du nez, il faut pencher la tête en arrière.', 0, 'Tête en avant, narines pincées pendant 10 minutes.', 'psc', 'p. 16'],
    ['Il vaut mieux masser imparfaitement que ne rien faire.', 1, 'Sans massage, la mort survient en quelques minutes. En cas de doute, on masse.', 'rcuk', 'Adult basic life support'],
    ['Il faut retirer un couteau planté pour pouvoir soigner.', 0, 'Il limite le saignement. On le laisse en place.', 'psc', 'p. 43'],
    ['Un AVC qui passe tout seul n’a pas besoin d’un médecin.', 0, 'Les signes peuvent annoncer une attaque plus grave. On appelle le 1515.', 'ifrc', 'p. 271'],
    ['Au Sénégal, ne pas aider une personne en péril peut être puni.', 1, 'Code pénal, article 49 : on doit agir ou appeler les secours, si c’est sans risque pour soi et pour les autres.', null, 'Code pénal du Sénégal, article 49'],
    ['Après une morsure de serpent, il faut poser un garrot et aspirer le venin.', 0, 'Ni garrot, ni entaille, ni glace. On immobilise le membre et on va vite à l’hôpital.', 'rcuk', 'First aid, Snake bite'],
    ['Il faut appuyer sur le ventre d’un noyé pour vider l’eau.', 0, 'On perd du temps. S’il ne respire pas : 5 insufflations si vous savez faire, puis le massage.', 'rcuk', 'First aid, Drowning'],
    ['On oublie les gestes de secours en quelques mois.', 1, 'Les connaissances baissent vite après une formation. Revoir un module régulièrement aide à les garder.', 'ifrc', 'p. 94'],
  ];

  Object.assign(window.Contenu, { SOURCES, GROUPES, MODULES, SITUATIONS, IDEES });
})();

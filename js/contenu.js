/* VITA · contenus : types d'urgence, gestes, modules, quiz, wolof, icônes et pictogrammes.
   À FAIRE VALIDER avant tout usage réel :
   - les gestes, par un formateur en secourisme (Croix-Rouge sénégalaise) ;
   - les phrases en wolof (champ « wo »), par un locuteur et un secouriste.
   Les modules de la partie Apprendre sont dans modules.js. */
(function () {
  'use strict';

  // --- Icônes (24 × 24, trait) --------------------------------------------
  const I = {
    coeur: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.500 15.400 12 20 12 20z"/>',
    gorge: '<circle cx="12" cy="6.500" r="3.500"/><path d="M5 20c0-4 2.500-7 7-7s7 3 7 7M9.500 16.500l5-2M9.500 14.500l5 2"/>',
    eclair: '<path d="M13 3 5.500 13.500H11L10 21l8-11h-5.600z"/>',
    voiture: '<path d="M4 16v-3.500l2-5.500h12l2 5.500V16zM4 12.500h16M6 16v2.500M18 16v2.500"/>',
    goutte: '<path d="M12 3.500s6 6.700 6 11a6 6 0 0 1-12 0c0-4.300 6-11 6-11z"/>',
    question: '<circle cx="12" cy="12" r="8.500"/><path d="M9.500 9.700a2.600 2.600 0 1 1 3.700 2.400c-.8.4-1.200.9-1.200 1.900M12 17v.1"/>',
    maison: '<path d="M4 11.500 12 4.500l8 7M6 10v9.500h12V10M10 19.500V14h4v5.500"/>',
    livre: '<path d="M12 6.500C10 5 7 4.700 4 5v13c3-.3 6 0 8 1.500 2-1.500 5-1.800 8-1.500V5c-3-.3-6 0-8 1.500zM12 6.500v13"/>',
    etoile: '<path d="m12 3.800 2.500 5.300 5.700.8-4.200 4 1 5.800-5-2.800-5 2.800 1-5.800-4.200-4 5.700-.8z"/>',
    profil: '<circle cx="12" cy="8" r="4"/><path d="M4.500 20c.6-4 3.600-6 7.500-6s6.900 2 7.500 6"/>',
    tel: '<path d="M6.500 4h3l1.500 4-2 1.500a11 11 0 0 0 5.500 5.500l1.500-2 4 1.500v3c0 1.100-.9 2-2 2A14 14 0 0 1 4.500 6c0-1.100.9-2 2-2z"/>',
    retour: '<path d="M14.500 5.500 8 12l6.500 6.500"/>', suite: '<path d="M9.500 5.500 16 12l-6.500 6.500"/>',
    croix: '<path d="M6 6l12 12M18 6 6 18"/>', ok: '<path d="m5 12.500 4.500 4.500L19 7.500"/>',
    repere: '<path d="M12 21s-6.500-6.200-6.500-11a6.500 6.500 0 0 1 13 0c0 4.800-6.500 11-6.500 11z"/><circle cx="12" cy="10" r="2.300"/>',
    viser: '<circle cx="12" cy="12" r="6"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/>',
    son: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',
    cadenas: '<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>',
    bouclier: '<path d="M12 3.500 5 6v5.500c0 4.500 3 7.500 7 9 4-1.500 7-4.500 7-9V6z"/><path d="m9 12 2.200 2.200L15.200 10"/>',
    horloge: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.200 2"/>',
    reseau: '<path d="M4 18v-2M9 18v-5M14 18V9M19 18V5"/>',
    telecharger: '<path d="M12 4v11M7.500 11l4.500 4.500 4.500-4.500M5 20h14"/>',
    cloche: '<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15zM10 20.500h4"/>',
    croixRouge: '<path d="M9.500 4h5v5.500H20v5h-5.500V20h-5v-5.500H4v-5h5.500z"/>',
    lecture: '<path d="M8 5.500v13l10.500-6.500z"/>', pause: '<path d="M8.500 5.500v13M15.500 5.500v13"/>',
    recommencer: '<path d="M5 12a7 7 0 1 0 2.300-5.200M7.500 3v4h4"/>',
    immeuble: '<path d="M5 20.500V4h9v16.500M14 9.500h5v11M3 20.500h18M8 8h3M8 12h3M8 16h3"/>',
  };
  const icone = (n, t = 24) => `<svg class="ic" viewBox="0 0 24 24" width="${t}" height="${t}" aria-hidden="true">${I[n]}</svg>`;

  // --- Pictogrammes des gestes ----------------------------------------------
  const tete = (x, y, c, r = 15) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const mb = (pts, c, l = 13) => `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const V = 'var(--p-victime)', A = 'var(--p-aide)', R = 'var(--rouge-vif)', S = 'var(--p-sol)';
  const sol = `<path d="M14 176H306" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
  const couche = mb('92,156 168,158', V, 24) + mb('168,158 214,162 262,163', V, 14) + mb('100,162 128,166 150,166', V, 11) + tete(66, 152, V);
  const genoux = (bras, x = 0) => `<g transform="translate(${x} 0)">` + mb('154,74 172,118', A, 24) + mb('172,120 156,160 200,166', A, 14) + mb(bras, A, 12) + tete(142, 48, A) + '</g>';
  const bulle = (x, y, t, l = 58) => `<rect x="${x}" y="${y}" width="${l}" height="36" rx="12" fill="var(--papier)" stroke="${A}" stroke-width="3"/><text x="${x + l / 2}" y="${y + 24}" text-anchor="middle" font-size="18" font-weight="700" fill="${A}" font-family="Bricolage Grotesque">${t}</text>`;
  const debout = (x, c, bras, k = '') => `<g transform="translate(${x} 0)" ${k}>` + mb('0,66 0,108', c, 26) + mb('-5,112 -8,170', c, 14) + mb('5,112 8,170', c, 14) + bras.map(b => mb(b, c, 11)).join('') + tete(0, 36, c) + '</g>';
  const PIC = {
    securite: sol + `<path d="M196 160h96v-22l-14-24h-52l-16 24h-14z" fill="${V}"/><path d="M230 122h18v16h-28zM254 122h18l9 16h-27z" fill="var(--papier)"/><circle cx="220" cy="162" r="12" fill="${V}" stroke="var(--papier)" stroke-width="4"/><circle cx="270" cy="162" r="12" fill="${V}" stroke="var(--papier)" stroke-width="4"/>` + debout(70, A, ['-4,72 -30,92 -26,58', '4,72 30,96']) + `<path d="m136 124 26 44h-52z" fill="none" stroke="${R}" stroke-width="7" stroke-linejoin="round"/>`,
    reagit: sol + couche + genoux('148,80 124,112 104,142') + bulle(182, 24, 'Ça va ?', 96),
    respire: sol + couche + `<g transform="translate(-34 34)">` + mb('154,74 180,100', A, 24) + '</g>' + mb('152,136 150,164 192,166', A, 14) + tete(102, 98, A) + mb('124,112 114,136', A, 11) + `<path class="souffle" d="M74 128q8-8 0-16t0-16" stroke="${R}" stroke-width="5" fill="none" stroke-linecap="round"/>` + bulle(206, 40, '10 s'),
    appel: sol + debout(110, A, ['-4,72 -32,96 -22,120', '4,72 34,74 22,46']) + `<rect x="122" y="28" width="13" height="26" rx="4" fill="${R}"/>` + bulle(168, 34, '1515', 92),
    masser: sol + couche + `<g class="appuie">` + mb('146,76 180,112', A, 24) + mb('142,78 126,112 124,140', A, 12) + mb('152,82 134,114 126,140', A, 12) + tete(128, 52, A) + '</g>' + mb('180,116 160,160 204,166', A, 14) + `<path class="fleche" d="M92 88v34m-9-9 9 9 9-9" stroke="${R}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    dae: sol + couche + `<rect x="196" y="82" width="78" height="56" rx="10" fill="${A}"/><path d="m238 90-16 22h12l-4 18 18-24h-12z" fill="var(--papier)"/><path d="M196 112C160 96 130 110 122 146M206 138C190 150 160 130 148 148" stroke="${R}" stroke-width="4" fill="none"/><rect x="112" y="140" width="18" height="11" rx="3" fill="${R}"/><rect x="142" y="143" width="18" height="11" rx="3" fill="${R}"/>`,
    tousser: sol + debout(130, V, ['-4,72 -26,96 -4,62', '4,72 28,98 22,124']) + `<path class="souffle" d="M160 30l24-8M162 42h28M160 54l24 8" stroke="${R}" stroke-width="6" stroke-linecap="round"/>` + bulle(206, 24, 'Toussez', 98),
    dos: sol + `<g transform="rotate(34 150 112)">` + mb('150,62 150,108', V, 26) + tete(150, 32, V) + mb('146,70 132,102', V, 11) + '</g>' + mb('150,116 146,170', V, 14) + mb('156,116 164,170', V, 14) + debout(84, A, ['4,74 40,92 88,94']) + `<g class="tape">` + mb('86,70 104,36 134,58', A, 12) + '</g>' + `<path d="M150 40l10-14M164 50l16-8" stroke="${R}" stroke-width="6" stroke-linecap="round"/>` + bulle(228, 34, '× 5'),
    heimlich: sol + debout(136, A, ['2,72 26,104 50,104']) + debout(166, V, ['4,72 40,92 34,64']) + mb('140,76 158,106 186,106', A, 12) + `<circle cx="184" cy="106" r="9" fill="${R}"/><path class="fleche2" d="M214 124v-34m-9 9 9-9 9 9" stroke="${R}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + bulle(238, 34, '× 5'),
    convulse: sol + `<g class="tremble">${couche}</g>` + `<path d="M40 112l-12-10M52 104l-6-14M276 134l12-10M264 128l6-14" stroke="${R}" stroke-width="5" stroke-linecap="round"/><circle cx="160" cy="68" r="34" fill="var(--papier)" stroke="${A}" stroke-width="7"/><path d="M160 48v20l13 9" stroke="${A}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    ecarter: sol + couche + `<rect x="238" y="92" width="42" height="36" rx="5" fill="${S}"/><path d="M288 110h18m-8-8 8 8-8 8" stroke="${A}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(14 -8)">` + mb('112,72 122,118', A, 24) + mb('122,122 104,158 146,170', A, 14) + tete(106, 46, A) + mb('116,78 140,104 214,112', A, 12) + `</g><rect x="42" y="164" width="50" height="11" rx="5" fill="${A}"/>`,
    pls: sol + tete(72, 146, V) + mb('96,150 166,152', V, 26) + mb('166,152 198,128 226,162', V, 14) + mb('168,160 214,166 262,166', V, 14) + mb('102,146 122,120 88,164', V, 11) + `<path d="M108 84c30-26 78-22 98 6m2-18-1 19-18-3" stroke="${A}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    saigne: sol + couche + genoux('150,80 160,118 200,150', 38) + `<circle cx="238" cy="160" r="9" fill="${R}"/><path class="fleche" d="M262 100v34m-9-9 9 9 9-9" stroke="${R}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    immobile: sol + couche + mb('26,120 34,160 10,168', A, 14) + mb('30,72 26,116', A, 24) + tete(38, 46, A) + mb('32,80 50,116 58,136', A, 12) + `<circle cx="226" cy="84" r="32" fill="none" stroke="${R}" stroke-width="8"/><path d="m204 62 45 45" stroke="${R}" stroke-width="8"/><path d="M212 84h28m-7-7 7 7-7 7" stroke="${V}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    rassurer: sol + couche + genoux('148,80 122,110 112,146') + `<path d="M226 74s-20-12-20-27a11 11 0 0 1 20-6 11 11 0 0 1 20 6c0 15-20 27-20 27z" fill="${R}"/>`,
    lieu: sol + `<path d="M112 30a44 44 0 0 1 44 44c0 34-44 78-44 78S68 108 68 74a44 44 0 0 1 44-44z" fill="${R}"/><circle cx="112" cy="74" r="17" fill="var(--papier)"/><path d="M196 176v-58h18V92l12-18 12 18v26h40v58z" fill="${A}"/><path d="M250 118c0-26 28-26 28 0z" fill="${A}"/><path d="M252 176v-24a10 10 0 0 1 20 0v24z" fill="var(--papier)"/>`,
    heure: `<circle cx="104" cy="98" r="62" fill="var(--papier)" stroke="${A}" stroke-width="11"/><path d="M104 60v40l26 16" stroke="${R}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + bulle(192, 78, '14 h 32', 104),
    guider: sol + debout(74, A, ['-4,72 -30,50 -36,20', '4,72 30,50 36,20']) + `<path d="M118 34q12-10 24 0M112 18q18-16 36 0" stroke="${R}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M168 162v-54a10 10 0 0 1 10-10h78l32 32v32z" fill="${V}"/><path d="M262 108l18 20h-18z" fill="var(--papier)"/><path d="M212 112v30m-15-15h30" stroke="var(--papier)" stroke-width="10"/><circle cx="196" cy="164" r="13" fill="${V}" stroke="var(--papier)" stroke-width="4"/><circle cx="260" cy="164" r="13" fill="${V}" stroke="var(--papier)" stroke-width="4"/>`,
    souffler: sol + couche + `<g transform="translate(-34 34)">` + mb('154,74 180,100', A, 24) + '</g>' + mb('152,136 150,164 192,166', A, 14) + tete(90, 116, A) + mb('124,112 104,146', A, 11) + `<path class="souffle" d="M58 104q-14 10-8 26M44 96q-18 16-12 40" stroke="${R}" stroke-width="5" fill="none" stroke-linecap="round"/>` + bulle(206, 40, 'Soufflez', 98),
    bebe: mb('40,150 120,138 214,128', A, 26) + mb('126,112 186,104', V, 32) + tete(226, 116, V, 19) + mb('124,118 104,104', V, 12) + `<g class="tape">` + mb('92,34 132,54 158,78', A, 14) + '</g>' + `<path d="M176 70l8-14M192 78l14-10" stroke="${R}" stroke-width="6" stroke-linecap="round"/>` + bulle(246, 30, '× 5'),
    plier: sol + tete(66, 152, V) + mb('92,156 168,158', V, 24) + mb('168,160 214,166 262,166', V, 14) + mb('168,154 204,108 226,162', V, 14) + mb('100,150 84,132 72,138', V, 11) + `<g transform="translate(24 0)">` + mb('190,70 210,116', A, 24) + mb('208,120 196,160 240,166', A, 14) + mb('186,78 184,104', A, 12) + tete(180, 46, A) + '</g>' + `<path d="M176 92c-18-14-34-10-44 6m0-18v19h19" stroke="${R}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    garrot: mb('24,126 236,112', V, 40) + tete(262, 110, V, 22) + `<circle cx="196" cy="114" r="12" fill="${R}"/><path d="M98 96l6 52" stroke="${A}" stroke-width="20"/><path d="M76 74l54 20" stroke="${A}" stroke-width="11" stroke-linecap="round"/><path d="M116 164h70m-60-8-10 8 10 8m50-16 10 8-10 8" stroke="${R}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + bulle(150, 34, '5 à 7 cm', 108),
    nez: `<g transform="rotate(16 130 100)"><circle cx="130" cy="84" r="50" fill="${V}"/><path d="M178 78l20 18-20 8z" fill="${V}"/></g>` + mb('92,184 116,132', V, 40) + mb('104,182 214,178 194,126', 'var(--papier)', 24) + mb('104,182 214,178 194,126', V, 15) + `<circle cx="188" cy="114" r="13" fill="${V}" stroke="var(--papier)" stroke-width="4"/><path class="souffle" d="M170 122v28" stroke="${R}" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 12"/>` + bulle(214, 28, '10 min', 88),
    visage: `<circle cx="120" cy="96" r="72" fill="${V}"/><circle cx="96" cy="80" r="8" fill="var(--papier)"/><path d="M134 80q12 8 24 2" stroke="var(--papier)" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M82 118q26 16 42 6 16 0 28 22" stroke="var(--papier)" stroke-width="8" fill="none" stroke-linecap="round"/><path class="fleche" d="M212 104v40m-10-10 10 10 10-10" stroke="${R}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + bulle(208, 34, 'Souriez', 98),
    bras: sol + debout(110, V, ['-4,72 -34,72 -64,70', '4,72 30,86 46,116']) + `<path class="fleche" d="M182 88v36m-10-10 10 10 10-10" stroke="${R}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + bulle(174, 26, 'Les deux bras', 138),
    parole: sol + debout(66, V, ['-4,72 -20,104', '4,72 22,104']) + debout(262, A, ['-4,72 -22,104', '4,72 20,104']) + bulle(92, 14, 'Je… euh…', 104) + `<path d="m98 48-10 10v-14z" fill="${A}"/><path d="M160 74q8 8 0 18m12-24q14 14 0 30" stroke="${R}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    assis: sol + `<path d="M66 34v142" stroke="${S}" stroke-width="10" stroke-linecap="round"/>` + mb('94,86 92,146', V, 26) + mb('98,150 146,126 162,170', V, 14) + tete(98, 52, V) + mb('100,92 128,110 104,112', V, 11) + `<circle cx="106" cy="108" r="7" fill="${R}"/><path class="souffle" d="M130 76l12-8M136 92h14" stroke="${R}" stroke-width="5" stroke-linecap="round"/>` + mb('236,92 244,138', A, 24) + mb('244,140 220,168 258,170', A, 14) + mb('230,98 200,114 172,116', A, 12) + tete(228, 64, A),
    sucre: sol + debout(92, V, ['-4,72 -22,104', '4,72 40,84 14,44']) + `<path d="M94 30h20l-3 24h-14z" fill="${R}"/><path d="M200 128h30v30h-30zM236 128h30v30h-30zM218 94h30v30h-30z" fill="var(--papier)" stroke="${A}" stroke-width="5" stroke-linejoin="round"/>` + bulle(182, 34, 'Si conscient', 124),
    ombre: sol + `<circle cx="278" cy="36" r="17" fill="${R}"/><path d="M278 6v6M308 36h-6M248 36h6M299 15l-4 4M257 57l4-4M299 57l-4-4M257 15l4 4" stroke="${R}" stroke-width="5" stroke-linecap="round"/><path d="M176 172V84" stroke="${A}" stroke-width="12" stroke-linecap="round"/><path d="M96 92a80 66 0 0 1 160 0z" fill="${A}"/>` + tete(70, 154, V) + mb('96,158 150,160', V, 22) + mb('150,160 196,164 236,165', V, 13),
    arroser: sol + couche + mb('214,62 232,112', A, 24) + mb('230,116 216,160 256,168', A, 14) + tete(206, 38, A) + mb('208,72 180,86 160,74', A, 12) + `<path d="M124 58l40 10-10 32-34-10z" fill="${A}"/><path class="souffle" d="M118 98v10M104 104v12M90 100v10M112 122v10M98 128v8" stroke="var(--lagune)" stroke-width="7" stroke-linecap="round"/>`,
    eau: `<path d="M60 26h74a18 18 0 0 1 18 18v18h-24V52H60z" fill="${A}"/><path d="M86 26V10M70 10h32" stroke="${A}" stroke-width="9" stroke-linecap="round"/>` + mb('20,150 110,136 206,140', V, 32) + tete(228, 140, V, 21) + `<ellipse cx="140" cy="126" rx="28" ry="8" fill="${R}"/><path class="souffle" d="M134 72v40M146 72v40" stroke="var(--lagune)" stroke-width="7" stroke-linecap="round" stroke-dasharray="14 11"/><path d="M96 176q12-10 24 0t24 0 24 0 24 0" stroke="var(--lagune)" stroke-width="6" fill="none" stroke-linecap="round"/>` + bulle(184, 50, '10 à 20 min', 126),
    rien: `<g transform="rotate(-18 110 100)"><path d="M52 78h92v46H52z" fill="${A}"/><path d="M144 84l24 8v18l-24 8z" fill="${V}"/><path d="M52 74v54" stroke="${V}" stroke-width="9" stroke-linecap="round"/></g><ellipse cx="232" cy="112" rx="27" ry="34" fill="var(--papier)" stroke="${A}" stroke-width="6"/><circle cx="160" cy="96" r="82" fill="none" stroke="${R}" stroke-width="11"/><path d="m102 38 116 116" stroke="${R}" stroke-width="11"/>`,
    courant: sol + `<rect x="42" y="34" width="78" height="112" rx="10" fill="${V}"/><rect x="66" y="58" width="30" height="62" rx="6" fill="var(--papier)"/><rect x="70" y="92" width="22" height="24" rx="4" fill="${A}"/>` + debout(186, A, ['-4,72 -46,82 -92,100', '4,72 20,104']) + `<path d="m262 40-20 34h16l-8 34 28-42h-16l10-26z" fill="${R}"/><path d="m232 34 60 80" stroke="${A}" stroke-width="7" stroke-linecap="round"/>`,
    bouee: `<path d="M14 150H124v26H14z" fill="${S}"/><path d="M124 150q12-12 24 0t24 0 24 0 24 0 24 0 24 0 24 0" stroke="var(--lagune)" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M136 170q12-12 24 0t24 0 24 0 24 0 24 0 24 0" stroke="var(--lagune)" stroke-width="6" fill="none" stroke-linecap="round" opacity=".55"/><g transform="translate(0 -18)">` + debout(70, A, ['-4,72 -24,100', '4,72 34,70 54,46']) + `</g>` + tete(258, 122, V) + mb('244,140 228,104', V, 11) + mb('272,140 288,104', V, 11) + `<path d="M126 30q40-14 58 34" stroke="${A}" stroke-width="4" fill="none"/><circle cx="190" cy="82" r="17" fill="none" stroke="${R}" stroke-width="11"/><path d="M190 60v11M190 93v11M168 82h11M201 82h11" stroke="var(--papier)" stroke-width="7"/>`,
  };
  const picto = n => `<svg class="picto" viewBox="0 0 320 190" role="img" aria-hidden="true">${PIC[n]}</svg>`;

  // --- Types d'urgence : consignes en attendant le secouriste ----------------
  const APPEL = { t: 'Appelez le 1515', wo: 'Wool 1515', p: 'appel' };
  const TYPES = {
    cardiaque: { nom: 'Arrêt cardiaque', ic: 'coeur', court: 'Ne répond pas, ne respire pas', gestes: [APPEL,
      { t: 'Appuyez fort et vite au centre de la poitrine', wo: 'Bësal ci digg dënn bi, bu dëgër te gaaw', p: 'masser' },
      { t: 'Continuez sans vous arrêter jusqu’au relais', wo: 'Bul taxaw ba ndimbal mi agsi', p: 'masser' }] },
    etouffement: { nom: 'Étouffement', ic: 'gorge', court: 'Ne peut ni parler ni tousser', gestes: [
      { t: 'Donnez jusqu’à 5 claques fortes entre les omoplates', wo: 'Dóor ko ci ginnaawam juróomi yoon', p: 'dos' },
      { t: 'Puis jusqu’à 5 compressions au-dessus du nombril, en alternance', wo: 'Bësal biiram juróomi yoon', p: 'heimlich' }, APPEL] },
    epilepsie: { nom: 'Crise d’épilepsie', ic: 'eclair', court: 'Tombe et convulse', gestes: [
      { t: 'Écartez les objets et protégez sa tête', wo: 'Dindil li ko wër te mën koo gaañ', p: 'ecarter' },
      { t: 'Ne la retenez pas, ne mettez rien dans sa bouche', wo: 'Bul ko téye, bul def dara ci gémmiñam', p: 'convulse' },
      { t: 'Notez l’heure. Appelez le 1515 si la crise dépasse 5 minutes', wo: 'Xoolal waxtu wi. Wool 1515', p: 'appel' }] },
    route: { nom: 'Accident de la route', ic: 'voiture', court: 'Choc, chute de deux-roues', gestes: [
      { t: 'Protégez les lieux avant d’approcher', wo: 'Taxawal auto yi', p: 'securite' }, APPEL,
      { t: 'Ne déplacez pas la personne, sauf danger immédiat', wo: 'Bul ko yëngal', p: 'immobile' }] },
    hemorragie: { nom: 'Saignement grave', ic: 'goutte', court: 'Le sang coule sans s’arrêter', gestes: [
      { t: 'Appuyez fort sur la plaie avec un tissu propre', wo: 'Bësal bu dëgër ci góom bi', p: 'saigne' }, APPEL,
      { t: 'Allongez la personne et gardez la pression', wo: 'Tëral ko, bul bàyyi', p: 'saigne' }] },
    autre: { nom: 'Autre ou je ne sais pas', ic: 'question', court: 'Malaise, inconscience, doute', gestes: [
      { t: 'Regardez si la personne respire', wo: 'Xoolal ndax mu ngi noyyi', p: 'respire' }, APPEL,
      { t: 'Si elle respire mais ne répond pas, mettez-la sur le côté', wo: 'Su noyyee te tontuwul, tëral ko ci wetam', p: 'pls' }] },
  };

  const MESSAGES = {
    temoin: ['Je vous attends devant', 'Elle respire', 'Elle ne respire plus', 'Venez vite'],
    secours: ['J’arrive', 'Continuez le massage', 'Restez avec elle', 'Je vois l’entrée'],
  };
  window.Contenu = { icone, picto, TYPES, MESSAGES };
})();

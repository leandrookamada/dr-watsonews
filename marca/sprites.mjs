// Arte do Dr. Watson em pixels: a única fonte do personagem. SVG, PNG e GIF saem daqui por `node scripts/marca.mjs`.
// Cada letra é um pixel. Camada com `espelho: true` traz só a metade esquerda; a direita é refletida.

export const CORES = {
  K: '#1b1a17', // contorno (tinta). No modo escuro vira X
  H: '#3b362f', h: '#5f574b', // chapéu e brilho do chapéu
  R: '#8c1d18', r: '#b5372e', // fita, gravata e brilho
  S: '#edbf96', s: '#cf9468', // pele e sombra da pele
  N: '#dd9f76', // nariz e bochecha
  M: '#6e4122', m: '#985f34', // bigode, sobrancelha e brilho
  W: '#fbf8f1', // colarinho, branco do olho, reflexo e jornal
  T: '#75664a', t: '#584b34', // casaco de tweed e trama
  O: '#d3a13c', o: '#93691f', // latão da lupa e cabo
  L: '#cfe4e0', // vidro da lupa
  P: '#cfc6b4', // linhas do jornal
  C: '#2c2925', // calça e sapato
};

export const CAMADAS = {
  chapeu: { x: 0, y: 0, espelho: true, px: [
    '............KKKK',
    '..........KKHHHH',
    '.........KHHHHHH',
    '........KHHHHHHH',
    '........KHHHHHHH',
    '.......KHHHHHHHH',
    '.......KHHHHHHHH',
    '.......KRRRRRRRR',
    '.......KRRRRRRRR',
    '..KKKKKKHHHHHHHH',
    '.KHHHHHHHHHHHHHH',
    '..KKKKKKKKKKKKKK',
  ] },
  brilhoChapeu: { x: 10, y: 2, px: ['..hhh.', '.hh...', '.h....', 'h.....', 'h.....', 'rr....'] },
  rosto: { x: 0, y: 12, espelho: true, px: [
    '......Ksssssssss',
    '.....KMsSSSSSSSS',
    '.....KMSSSSSSSSS',
    '....KKMSSSSSSSSS',
    '...KSSMSSSSSSSSS',
    '...KSsSSSSSSSSSN',
    '...KSSSSSSSSSSSN',
    '....KKSNNSSSSSNN',
    '.....KSNNSSSSSss',
    '.....KSSSSSSSSSS',
    '.....KSSSSSSSSSS',
    '......KSSSSSSSSS',
    '......KsSSSSSSSS',
    '.......KKsssssss',
    '.........KKKKKKK',
  ] },
  // Olhos: um quadro por estado. `olhos` é o normal.
  olhos: { x: 10, y: 15, px: ['WK........WK', 'KK........KK', 'KK........KK'] },
  olhosFechados: { x: 10, y: 15, px: ['ss........ss', 'KK........KK', 'ss........ss'] },
  olhosEsq: { x: 9, y: 15, px: ['WK........WK..', 'KK........KK..', 'KK........KK..'] },
  olhosDir: { x: 11, y: 15, px: ['WK........WK', 'KK........KK', 'KK........KK'] },
  olhosSorriso: { x: 9, y: 15, px: ['.KK........KK.', 'K..K......K..K'] },
  olhosMeio: { x: 9, y: 15, px: ['KKKK......KKKK', '.KK........KK.', '.KK........KK.'] },

  sobrancelhas: { x: 8, y: 13, px: ['.MMM........MMM.', 'MM............MM'] },
  sobrancelhaErguida: { x: 8, y: 12, px: ['...........MMMM.', '...............M', 'MMMM............'] },
  sobrancelhasPreocupadas: { x: 8, y: 13, px: ['...MM......MM...', '.MM..........MM.'] },
  sobrancelhasBravas: { x: 8, y: 13, px: ['MM............MM', '.MMM........MMM.', '...M........M...'] },

  bigode: { x: 0, y: 19, espelho: true, px: [
    '........M.......',
    '.......MM..mmmm.',
    '.......MMMmMMMMM',
    '........MMMMMMMM',
    '..........MMMM..',
  ] },
  boca: { x: 14, y: 23, px: ['.KK.'] },
  bocaSorriso: { x: 13, y: 23, px: ['K....K', '.KKKK.'] },
  bocaAberta: { x: 14, y: 23, px: ['KKKK', 'KRRK'] },
  bocaTorta: { x: 14, y: 23, px: ['..KKK', 'KK...'] },
  cabelo: { x: 0, y: 8, espelho: true, px: [
    '..........KKKKKK',
    '........KKmmMMMM',
    '.......KMMMMMMMM',
    '......KMMMMMMMMM',
    '......KMMMMMsSSS',
  ] },

  ombros: { x: 0, y: 26, espelho: true, px: [
    '.......KKTWWWWWW',
    '.....KKTTtTWWWWW',
    '...KKTTTTTtTWWWW',
    '..KTTtTTtTTtTWWW',
    '..KTTTTTTTTTtTWW',
    '.KTTTtTTtTTTTtTW',
    '.KTTTTTTTTTTTTtT',
    '.KTtTTtTTtTTtTTt',
    '.KTTTTTTTTTTTTTT',
    '.KTTtTTtTTtTTtTT',
  ] },
  gravata: { x: 11, y: 26, px: ['KKK....KKK', 'KRRKKKKRRK', 'KRrRrRRrRK', 'KRRKKKKRRK', 'KKK....KKK'] },

  lupa: { x: 15, y: 10, px: [
    '...KKKKKK......',
    '..KOOOOOOK.....',
    '.KOLLLLLLOK....',
    'KOLLLLLLLLOK...',
    'KOLLLLLLLLOK...',
    'KOLLLLLLLLOK...',
    'KOLLLLLLLLOK...',
    'KOLLLLLLLLOK...',
    'KOLLLLLLLLOK...',
    '.KOLLLLLLOK....',
    '..KOOOOOOKKK...',
    '...KKKKKKKooK..',
    '..........KooK.',
    '...........KooK',
    '............KKK',
  ] },
  olhoLupa: { x: 18, y: 13, px: ['WWWWWW', 'WWKKKW', 'WKWKKK', 'WKKKKK', 'WKKKKK', 'WWKKKW'] },
  olhoLupaFechado: { x: 18, y: 13, px: ['SSSSSS', 'SSSSSS', 'KSSSSK', 'SKKKKS', 'SSSSSS', 'SSSSSS'] },
  reflexo: { x: 17, y: 12, px: ['..W', '.W.', 'W..'] },
  maoLupa: { x: 24, y: 23, px: [
    '...KKKK.',
    '..KSSSSK',
    '.KSSsSSK',
    '.KSsSSsK',
    '.KSSSsSK',
    '.KKKKKKK',
    '.KTTtTTK',
    '.KtTTTtK',
    '.KTTTTTK',
    '.KTtTTTK',
    '.KTTTtTK',
    '.KTTTTTK',
  ] },

  jornal: { x: 0, y: 19, espelho: true, px: [
    '..KKKKKKKKKKKKK.',
    '.KWWWWWWWWWWWWWP',
    '.KWKKKKKKKKKKWWP',
    '.KWKKKKKKKKKKWWP',
    '.KWWWWWWWWWWWWWP',
    'KKWPPPPWWPPPPWWP',
    'KSSWWWWWWWWWWWWP',
    'KSSKPPPWWPPPPWWP',
    'KSSKWWWWWWWWWWWP',
    'KSSKPPPWWPPPPWWP',
    '.KKWWWWWWWWWWWWP',
    '.KWPPPPWWPPPPWWP',
    '.KWWWWWWWWWWWWWP',
  ] },
  folhaVirando: { x: 16, y: 18, px: [
    '....KKK...',
    '.KKKWWWK..',
    'PWWWWWWWK.',
    'PWWWPPPWK.',
    'PWPPWWWWWK',
    'PWWWPPPPWK',
    'PWPPWWWWWK',
    'PWWWPPPPWK',
    'PWPPWWWWWK',
    'PWWWPPPPWK',
    'PWPPWWWWWK',
    'PWWWPPPPWK',
    'PWWWWWWWWK',
    'PWWWWWWWWK',
  ] },
  maoAba: { x: 25, y: 9, px: ['.KKKK.', 'KSSSSK', 'KSsSsK', 'KSSSSK', 'KKKKKK', '.KTTtK', '.KtTTK', '.KTTTK', '.KTtTK', 'KTTTTK', 'KTTTK.', 'KTtTK.', 'KTTTK.', 'KTTK..', 'KtTK..', 'KTTK..', 'TTK...', 'TtK...', 'TK....'] },

  // Corpo inteiro (tela 32 × 48). A cabeça é a mesma do busto.
  tronco: { x: 0, y: 26, espelho: true, px: [
    '.........KKWWWWW',
    '.......KKTTWWWWW',
    '.......KTTtTWWWW',
    '.......KTTTTtWWW',
    '.......KTtTTTtTW',
    '.......KTTTTtTTK',
    '.......KTTTTTTTT',
    '.......KTTtTTTtK',
    '.......KTTTTTTTT',
    '.......KTtTTTtTK',
    '.......KTTTTTTTT',
    '........KTTtTTTK',
    '........KKKKKKKK',
  ] },
  pernas: { x: 0, y: 38, espelho: true, px: [
    '.........KCCCCCK',
    '.........KCCCCCK',
    '.........KCCCCK.',
    '.........KCCCCK.',
    '.........KCCCCK.',
    '.........KCCCCK.',
    '........KKhhhhK.',
    '.......KhhHHHHK.',
    '.......KHHHHHHK.',
    '.......KKKKKKKK.',
  ] },
  bracoJornal: { x: 1, y: 28, px: [
    '.....KKK....',
    '....KTTK....',
    '...KTtTK....',
    '...KTTTK....',
    '...KTTtK....',
    'KKKKKKKKKKKK',
    'KWPKSSSKWWPK',
    'KPWKSsSKPPWK',
    'KWPKSSSKWWPK',
    'KPWKKKKKPPWK',
    'KKKKKKKKKKKK',
  ] },
  bracoLupa: { x: 22, y: 23, px: [
    '.....KKKK.',
    '....KSSSSK',
    '....KSsSSK',
    '....KSSsSK',
    '....KKKKKK',
    '....KTtTTK',
    '...KTTTTK.',
    '.KKTTtTK..',
    'KTTTTTK...',
    'KTtTKK....',
    'KTKK......',
  ] },

  // Versão 16 × 16: redesenhada, não reduzida.
  mini: { x: 0, y: 0, espelho: true, px: [
    '.....KKK',
    '...KKHHH',
    '...KHHHH',
    '...KRRRR',
    '.KKKHHHH',
    'KHHHHHHH',
    '.KKKKKKK',
    '..KsSSSS',
    '..KSSKSS',
    '..KSSKSN',
    '..KSSSSN',
    '..KMSMMM',
    '..KMMMMM',
    '..KSMMMS',
    '...KSSSS',
    '....KKKK',
  ] },
};

// ---------- Poses e animações ----------
// Quadro: { ms, camadas }. Camada: nome, ou [nome, dx, dy, invertida].
const CHAPEU = ['chapeu', 'brilhoChapeu'];
const mover = (nomes, dx, dy) => nomes.map(n => Array.isArray(n) ? [n[0], n[1] + dx, n[2] + dy, n[3]] : [n, dx, dy]);
const cabeca = ({ olhos = 'olhos', sobrancelhas = 'sobrancelhas', boca = 'boca', bigode = 0, dy = 0 } = {}) =>
  mover(['rosto', sobrancelhas, olhos, boca, ['bigode', 0, bigode], ...CHAPEU], 0, dy);
const busto = op => ['ombros', 'gravata', ...cabeca(op)];
const comLupa = (dy = 0, { olho = 'olhoLupa', reflexo, ...op } = {}) =>
  [...busto(op), ...mover(['lupa', 'maoLupa'], 0, dy), ...(dy ? [] : [olho]), ...(reflexo == null ? [] : [['reflexo', reflexo, reflexo]])];
const lendo = (olhos, ...extra) => [...busto({ olhos }), 'jornal', ...extra];
const corpo = op => ['pernas', 'tronco', 'gravata', ...cabeca(op), 'bracoJornal', 'bracoLupa', 'lupa', op?.olho || 'olhoLupa', ['reflexo', 0, 0]];
const q = (ms, camadas) => ({ ms, camadas });

export const POSES = {
  simbolo: comLupa(0, { reflexo: 0 }),
  parado: busto(),
  lendo: lendo('olhos'),
  corpo: corpo(),
  // Uma expressão por veredito.
  confirmado: busto({ olhos: 'olhosSorriso', boca: 'bocaSorriso' }),
  provavel: busto({ sobrancelhas: 'sobrancelhasPreocupadas', olhos: 'olhosDir' }),
  exagerado: busto({ sobrancelhas: 'sobrancelhaErguida', olhos: 'olhosMeio', boca: 'bocaTorta' }),
  'nao-verificavel': comLupa(0, { sobrancelhas: 'sobrancelhasPreocupadas', reflexo: 0 }),
  bullshit: busto({ sobrancelhas: 'sobrancelhasBravas', olhos: 'olhosMeio', boca: 'bocaAberta' }),
};

// `repouso` é o quadro mostrado com movimento reduzido. `vezes: 1` toca uma vez e para.
// Volta de `investigando` e `corpo` com menos de 5 s: a capa toca uma vez e para (WCAG 2.2.2).
export const ANIMACOES = {
  investigando: { altura: 32, repouso: 7, quadros: [
    q(500, busto()), q(400, busto({ dy: 1 })), q(120, busto({ olhos: 'olhosFechados' })), q(400, busto()),
    q(80, comLupa(15)), q(80, comLupa(9)), q(80, comLupa(3)),
    q(700, comLupa(0, { reflexo: 0 })), q(70, comLupa(0, { reflexo: 1 })), q(70, comLupa(0, { reflexo: 3 })), q(500, comLupa(0)),
    q(130, comLupa(0, { olho: 'olhoLupaFechado', olhos: 'olhosFechados' })), q(500, comLupa(0, { reflexo: 0 })),
    q(110, comLupa(0, { reflexo: 0, bigode: -1 })), q(110, comLupa(0, { reflexo: 0 })), q(110, comLupa(0, { reflexo: 0, bigode: -1 })), q(600, comLupa(0, { reflexo: 0 })),
    q(80, comLupa(3)), q(80, comLupa(9)), q(80, comLupa(15)),
  ] },
  lendo: { altura: 32, repouso: 1, quadros: [
    q(320, lendo('olhosEsq')), q(260, lendo('olhos')), q(320, lendo('olhosDir')),
    q(320, lendo('olhosEsq')), q(260, lendo('olhos')), q(320, lendo('olhosDir')),
    q(110, lendo('olhosDir', 'folhaVirando')), q(110, lendo('olhos', ['folhaVirando', -10, 0, true])),
  ] },
  cumprimento: { altura: 32, repouso: 0, vezes: 1, quadros: [
    q(300, busto()), q(90, [...busto(), ['maoAba', 0, 8]]), q(120, [...busto(), 'maoAba']),
    q(110, saudacao(2)), q(700, saudacao(5)), q(110, saudacao(2)), q(120, [...busto({ olhos: 'olhosSorriso', boca: 'bocaSorriso' }), 'maoAba']),
    q(90, [...busto({ olhos: 'olhosSorriso', boca: 'bocaSorriso' }), ['maoAba', 0, 8]]), q(900, busto({ olhos: 'olhosSorriso', boca: 'bocaSorriso' })), q(200, busto()),
  ] },
  corpo: { altura: 48, repouso: 0, quadros: [
    q(900, corpo()), q(600, corpo({ bigode: -1 })), q(900, corpo()), q(130, corpo({ olhos: 'olhosFechados', olho: 'olhoLupaFechado' })),
  ] },
};
// Reverência: o corpo desce e o chapéu fica na mão.
function saudacao(dy) {
  return [...mover(['ombros', 'gravata', 'cabelo', 'rosto', 'cabelo', 'sobrancelhas', 'olhosSorriso', 'bocaSorriso', 'bigode'], 0, dy), ...CHAPEU, 'maoAba'];
}

// Contorno de "Dr Watsonews" em Playfair Display Black (OFL), altura da maiúscula = 1000. O ponto do "Dr." é um quadrado, desenhado pelo gerador.
export const PALAVRA = { largura: 9597, pontoX: 1799, d: 'M510 0Q806 0 950 126Q1093 253 1093 489Q1093 643 1023 758Q952 873 819 936Q685 1000 497 1000Q475 1000 437 999Q400 997 359 996Q318 996 285 996Q215 996 148 996Q81 997 40 1000V972Q83 969 105 960Q126 952 133 927Q140 901 140 850V150Q140 97 133 73Q126 48 104 39Q82 30 40 28V0Q81 1 148 4Q215 6 282 4Q335 3 400 1Q466 0 510 0ZM531 25Q466 25 446 49Q427 73 427 147V853Q427 927 447 951Q468 975 532 975Q629 975 686 919Q744 863 770 756Q797 648 797 494Q797 336 769 232Q742 129 683 77Q624 25 531 25ZM1677 247Q1727 247 1756 269Q1784 291 1795 324Q1806 357 1806 390Q1806 453 1770 491Q1734 528 1677 528Q1614 528 1583 500Q1551 472 1551 427Q1551 379 1571 347Q1592 316 1623 295Q1597 295 1578 305Q1561 312 1545 325Q1530 338 1518 354Q1507 370 1501 390Q1494 410 1494 431V855Q1494 922 1523 946Q1551 970 1616 970V1000Q1583 999 1519 996Q1455 994 1387 994Q1323 994 1258 996Q1194 999 1161 1000V970Q1205 970 1222 949Q1240 928 1240 869V421Q1240 357 1223 327Q1206 297 1161 297V267Q1206 271 1249 271Q1319 271 1381 266Q1442 261 1494 251V353Q1513 316 1540 293Q1566 270 1601 258Q1636 247 1677 247ZM3806 0V28Q3774 44 3739 89Q3703 134 3675 226L3438 1000Q3421 999 3402 998Q3383 997 3363 997Q3345 997 3326 998Q3306 999 3290 1000L2993 95Q2982 58 2963 44Q2945 30 2921 28V0Q2969 1 3034 3Q3099 4 3165 4Q3232 4 3290 3Q3349 1 3384 0V28Q3340 30 3316 39Q3292 48 3289 73Q3285 97 3302 147L3496 734L3455 821L3597 364Q3637 239 3636 166Q3634 93 3602 61Q3569 30 3513 28V0Q3566 1 3608 3Q3650 4 3698 4Q3726 4 3756 3Q3785 1 3806 0ZM2785 0V28Q2761 32 2754 53Q2746 73 2749 100Q2753 126 2760 147L2973 747L2934 808L3103 349L3123 390L2907 1000Q2890 999 2871 998Q2852 997 2832 997Q2814 997 2794 998Q2775 999 2758 1000L2431 119Q2412 69 2390 49Q2367 30 2347 28V0Q2398 1 2467 3Q2535 4 2597 4Q2660 4 2708 3Q2756 1 2785 0ZM3888 1010Q3822 1010 3780 984Q3737 959 3718 918Q3699 877 3699 832Q3699 773 3726 735Q3753 698 3796 674Q3839 651 3887 636Q3935 620 3978 605Q4021 590 4048 570Q4075 549 4075 517V391Q4075 369 4067 342Q4059 315 4038 295Q4017 275 3975 275Q3952 275 3931 282Q3911 288 3895 299Q3945 318 3968 351Q3990 384 3990 424Q3990 480 3951 513Q3911 545 3857 545Q3801 545 3770 510Q3739 475 3739 422Q3739 379 3761 348Q3782 318 3826 292Q3869 268 3928 258Q3987 247 4052 247Q4121 247 4181 261Q4240 274 4282 318Q4312 349 4321 395Q4329 442 4329 516V894Q4329 929 4334 942Q4339 955 4352 955Q4363 955 4374 948Q4384 941 4394 934L4408 958Q4377 984 4331 997Q4285 1010 4234 1010Q4174 1010 4141 995Q4107 980 4094 956Q4081 931 4079 903Q4049 949 4005 980Q3960 1010 3888 1010ZM4023 897Q4038 897 4050 892Q4062 887 4075 873V575Q4065 593 4049 611Q4032 629 4016 647Q3999 665 3984 686Q3969 708 3960 735Q3951 763 3951 799Q3951 853 3971 875Q3992 897 4023 897ZM4760 38V267H4898V295H4760V881Q4760 908 4770 920Q4780 932 4802 932Q4818 932 4839 923Q4860 914 4879 891L4900 908Q4870 959 4821 989Q4773 1020 4699 1020Q4653 1020 4615 1008Q4578 996 4554 972Q4523 941 4514 895Q4506 849 4506 775V295H4398V267H4506V100Q4581 100 4642 85Q4703 71 4760 38ZM5210 247Q5273 247 5320 261Q5367 274 5388 285Q5438 315 5449 249H5477Q5475 290 5473 348Q5472 407 5472 503H5444Q5438 451 5419 400Q5400 349 5364 315Q5328 281 5270 281Q5234 281 5210 302Q5186 323 5186 360Q5186 403 5212 436Q5237 469 5277 499Q5316 530 5356 564Q5400 599 5434 633Q5468 667 5488 707Q5508 747 5508 802Q5508 866 5470 915Q5431 965 5367 992Q5302 1020 5223 1020Q5174 1020 5137 1009Q5100 999 5078 984Q5055 973 5039 967Q5023 960 5007 960Q4993 960 4983 975Q4973 990 4968 1010H4939Q4942 965 4944 900Q4945 835 4945 727H4973Q4982 802 5006 860Q5031 918 5070 951Q5109 984 5160 984Q5182 984 5201 976Q5219 968 5230 951Q5242 934 5242 907Q5242 845 5204 802Q5167 760 5110 709Q5068 669 5030 632Q4993 595 4969 550Q4945 506 4945 451Q4945 387 4982 342Q5020 297 5081 272Q5141 247 5210 247ZM5944 247Q6054 247 6135 285Q6216 322 6261 407Q6306 492 6306 634Q6306 777 6261 862Q6216 946 6135 983Q6054 1020 5944 1020Q5835 1020 5753 983Q5671 946 5626 862Q5581 777 5581 634Q5581 492 5626 407Q5671 322 5753 285Q5835 247 5944 247ZM5944 275Q5901 275 5873 360Q5845 445 5845 634Q5845 823 5873 907Q5901 992 5944 992Q5986 992 6014 907Q6042 823 6042 634Q6042 445 6014 360Q5986 275 5944 275ZM6924 247Q6989 247 7026 263Q7064 280 7083 304Q7105 329 7114 371Q7124 414 7124 486V869Q7124 928 7142 949Q7160 970 7203 970V1000Q7175 999 7118 996Q7061 994 7006 994Q6946 994 6890 996Q6833 999 6805 1000V970Q6842 970 6856 949Q6870 928 6870 869V410Q6870 380 6863 360Q6856 340 6841 331Q6826 321 6801 321Q6775 321 6752 333Q6729 346 6714 369Q6699 393 6699 422V869Q6699 928 6714 949Q6729 970 6764 970V1000Q6737 999 6685 996Q6633 994 6578 994Q6518 994 6458 996Q6397 999 6366 1000V970Q6410 970 6427 949Q6445 928 6445 869V421Q6445 357 6428 327Q6411 297 6366 297V267Q6411 271 6453 271Q6524 271 6585 266Q6647 261 6699 251V353Q6733 297 6790 272Q6847 247 6924 247ZM7612 247Q7736 247 7807 320Q7879 393 7879 564H7436L7434 537H7672Q7674 468 7667 409Q7660 350 7644 315Q7629 280 7602 280Q7564 280 7540 340Q7516 400 7508 545L7514 556Q7513 571 7513 585Q7513 599 7513 614Q7513 713 7537 768Q7562 823 7600 845Q7637 866 7675 866Q7695 866 7722 860Q7750 855 7782 834Q7815 814 7846 771L7870 780Q7853 836 7816 892Q7778 948 7719 984Q7660 1020 7575 1020Q7484 1020 7410 983Q7336 946 7292 862Q7249 777 7249 634Q7249 499 7297 413Q7345 328 7427 287Q7510 247 7612 247ZM8301 267V297Q8271 297 8251 300Q8230 304 8223 315Q8216 326 8222 350L8347 770L8323 802L8460 268L8490 284L8302 1000Q8268 997 8234 997Q8199 997 8165 1000L7948 376Q7928 319 7905 308Q7881 297 7866 297V267Q7922 271 7983 273Q8044 275 8117 275Q8161 275 8210 273Q8258 270 8301 267ZM9013 267V297Q8986 306 8960 335Q8935 363 8912 434L8736 1000Q8702 997 8667 997Q8633 997 8599 1000L8419 479L8462 268Q8499 271 8537 270Q8575 270 8612 268L8787 831L8768 799L8833 583Q8863 486 8856 424Q8849 363 8818 332Q8787 301 8742 297V267Q8761 268 8793 270Q8825 271 8856 272Q8887 273 8904 273Q8929 273 8963 271Q8997 270 9013 267ZM9299 247Q9362 247 9409 261Q9456 274 9477 285Q9527 315 9538 249H9566Q9564 290 9562 348Q9561 407 9561 503H9532Q9527 451 9508 400Q9489 349 9453 315Q9417 281 9359 281Q9323 281 9299 302Q9275 323 9275 360Q9275 403 9301 436Q9326 469 9366 499Q9405 530 9445 564Q9489 599 9523 633Q9556 667 9577 707Q9597 747 9597 802Q9597 866 9559 915Q9520 965 9456 992Q9391 1020 9312 1020Q9263 1020 9226 1009Q9189 999 9167 984Q9144 973 9128 967Q9112 960 9096 960Q9082 960 9072 975Q9062 990 9056 1010H9028Q9031 965 9032 900Q9034 835 9034 727H9062Q9071 802 9095 860Q9120 918 9159 951Q9198 984 9249 984Q9271 984 9290 976Q9308 968 9319 951Q9331 934 9331 907Q9331 845 9293 802Q9256 760 9199 709Q9157 669 9119 632Q9082 595 9058 550Q9034 506 9034 451Q9034 387 9071 342Q9109 297 9169 272Q9230 247 9299 247Z' };

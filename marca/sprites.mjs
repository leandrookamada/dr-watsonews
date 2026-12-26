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
  B: '#2b3f5c', b: '#1d2c42', // Lestrade: farda e sombra
  A: '#c9ced1', a: '#8b9297', // Lestrade: prata do distintivo e dos botões
  F: '#43332a', // Lestrade: costeleta
  V: '#553a52', v: '#3a2738', // Mycroft: terno, cartola e sombra
  G: '#a39e95', g: '#7b766e', // Mycroft: cabelo grisalho
  E: '#77806a', e: '#565f4c', // Sherlock: capa e boné
  D: '#35636a', // Hudson: vestido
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
  olhosLestrade: { x: 11, y: 16, px: ['WK......WK', 'KK......KK', 'KK......KK'] },
  olhosLestradeEsq: { x: 10, y: 16, px: ['WK......WK', 'KK......KK', 'KK......KK'] },
  olhosLestradeDir: { x: 12, y: 16, px: ['WK......WK', 'KK......KK', 'KK......KK'] },
  olhosLestradeFechados: { x: 11, y: 17, px: ['KK......KK'] },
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

  // Lestrade: capacete da Scotland Yard, rosto magro, costeletas e bloco de notas.
  capacete: { x: 0, y: 0, espelho: true, px: [
    '..............KK',
    '.............KAA',
    '...........KKKKK',
    '.........KKBBBBB',
    '........KBBBBBBB',
    '.......KBBBBBBBB',
    '.......KBBBBBBBB',
    '......KBBBBBBBBB',
    '......KBBBBBBBBB',
    '......KBBBBBBBBB',
    '.....Kbbbbbbbbbb',
    '....KBBBBBBBBBBB',
    '....KKKKKKKKKKKK',
  ] },
  distintivo: { x: 12, y: 4, px: ['...AA...', '.AAaaAA.', '.AaAAaA.', 'AaAAAAaA', '.AaAAaA.', '.AAaaAA.', '...AA...'] },
  rostoLestrade: { x: 0, y: 13, espelho: true, px: [
    '.......Kssssssss',
    '.......KFSSSSSSS',
    '......KKFSSSSSSS',
    '.....KSSFSSSSSSS',
    '.....KSsFSSSSSSN',
    '.....KSSFFSSSSSN',
    '......KKFFSSSSNN',
    '.......KFFFSSSss',
    '.......KFFFFSSSS',
    '.......KFFFSSSSS',
    '........KFSSSSSS',
    '........KsSSSSSS',
    '.........KKsssss',
    '...........KKKKK',
  ] },
  sobrancelhasLestrade: { x: 10, y: 14, px: ['FFF......FFF', '..F......F..'] },
  bocaLestrade: { x: 13, y: 23, px: ['....KK', 'KKKK..'] },
  farda: { x: 0, y: 26, espelho: true, px: [
    '........KKbbbbbb',
    '.....KKKBbbbbbbb',
    '...KKBBBBBBBBBBb',
    '..KBBBBBBBBBBBBb',
    '..KBBBBBBBBBBBBb',
    '.KBBBBBBBBBBBBBb',
    '.KBBBBBBBBBBBBBb',
  ] },
  botoes: { x: 15, y: 27, px: ['AA', 'aa', '..', 'AA', 'aa'] },
  bloco: { x: 2, y: 23, px: [
    '.KKKKKKKK.',
    'KRRRRRRRRK',
    'KWWWWWWWWK',
    'KWPPPPPWWK',
    'KWWWWWWWWK',
    'KWPPPPWWWK',
    'KSSWWWWWWK',
    'KSSSPPPPWK',
    'KSSSWWWWWK',
    'KKKWWWWWWK',
  ] },
  lapis: { x: 23, y: 12, px: ['.....KK.', '....KRrK', '...KOoK.', '..KOoK..', '.KOoK...', 'KSoK....', '.KK.....'] },

  // Mycroft: cartola, rosto largo, monóculo e lenço vinho.
  cartola: { x: 0, y: 0, espelho: true, px: [
    '........KKKKKKKK',
    '.......KVVVVVVVV',
    '.......KVVVVVVVV',
    '........KVVVVVVV',
    '........KVVVVVVV',
    '........KVVVVVVV',
    '........KVVVVVVV',
    '........KRRRRRRR',
    '...KKKKKKRRRRRRR',
    '..KVVVVVVVVVVVVV',
    '...KKKKKKKKKKKKK',
  ] },
  sombraCartola: { x: 19, y: 1, px: ['....v', '...vv', '..vv.', '..vv.', '..vv.', '..vv.'] },
  rostoMycroft: { x: 0, y: 11, espelho: true, px: [
    '.....KGsssssssss',
    '....KGGsSSSSSSSS',
    '....KGgSSSSSSSSS',
    '....KGgSSSSSSSSS',
    '..KKKGSSSSSSSSSS',
    '.KSSKgSSSSSSSSSN',
    '.KSsSSSSSSSSSSSN',
    '..KKSSSSSSSSSSNN',
    '...KSSNNSSSSSNNN',
    '...KSSNNSSSSSSss',
    '...KSSSSSSSSSSSS',
    '...KSSSSSSSSSSSS',
    '...KsSSSSSSSSSSS',
    '...KssSSSSSSSSSS',
    '....KssSSSSSSSSS',
    '....KKssssssssss',
    '......KKKKKKKKKK',
  ] },
  sobrancelhasMycroft: { x: 8, y: 11, px: ['..........GGGGG.', '..............GG', '................', 'GGGGG...........'] },
  sobrancelhasMycroftBaixas: { x: 8, y: 13, px: ['..........GGGGG.', 'GGGGG...........'] },
  monoculo: { x: 17, y: 13, px: ['..KKKK..', '.KOOOOK.', 'KO....OK', 'KO....OK', 'KO....OK', 'KO....OK', '.KOOOOK.', '..KKKKO.', '.......O', '.......O', '.......O', '......O.', '......O.'] },
  bocaMycroft: { x: 13, y: 22, px: ['.KKKK.', 'K....K'] },
  papada: { x: 12, y: 25, px: ['.ssssss.'] },
  terno: { x: 0, y: 27, espelho: true, px: [
    '.....KKvvKRRRRRR',
    '..KKKVVVvvKRRrRR',
    '.KVVVVVVVvvKRRRR',
    'KVVVVVVVVVvvKRRr',
    'KVVVVVVVVVVvKWRR',
  ] },

  // ---------- Cena da rua ----------
  // Corpo inteiro andando para a direita, tela de 32 × 48. Quem anda para a esquerda é espelhado na página.
  // Pernas, em calça `C`; `tingir` faz as outras cores. Aberta: pés a 12 pixels um do outro, que é o passo da cena.
  pernasAberta: { x: 6, y: 38, px: [
    '.....KCCCCCCCK......',
    '.....KCCCCCCCCK.....',
    '....KCCCCKCCCCK.....',
    '....KCCCK.KCCCCK....',
    '...KCCCK...KCCCK....',
    '...KCCCK...KCCCCK...',
    '.KKCCCK.....KCCCKK..',
    'KhHHCK......KhhHHHK.',
    'KHHHK.......KHHHHHHK',
    '.KKK........KKKKKKKK',
  ] },
  pernasFechada: { x: 6, y: 38, px: [
    '.....KCCCCCCCK......',
    '.....KCCCCCCCK......',
    '.....KCCCKCCCK......',
    '....KCCCKKCCCK......',
    '...KCCCK.KCCCK......',
    '..KKCCK..KCCCK......',
    '..KhHHK..KCCCKK.....',
    '..KHHHK..KhhHHHK....',
    '...KHHK..KHHHHHHK...',
    '....KK...KKKKKKKK...',
  ] },
  bracoFrente: { x: 9, y: 28, px: [
    '.KKKK......',
    'KTTTTK.....',
    'KTtTTTK....',
    '.KTTtTTK...',
    '..KTTTTTK..',
    '...KTtTKKK.',
    '....KTKSSSK',
    '.....KKSSSK',
    '.......KKK.',
  ] },
  bracoMeio: { x: 7, y: 28, px: ['.KKKK.', 'KTTTTK', 'KTtTTK', 'KTTTTK', 'KTTtTK', 'KTTTTK', 'KKKKKK', 'KSSSSK', '.KSSK.', '..KK..'] },

  troncoLestrade: { x: 0, y: 26, espelho: true, px: [
    '.........KKbbbbb',
    '.......KKBbbbbbb',
    '.......KBBBBBBBB',
    '.......KBBBBBBBB',
    '.......KBBBBBBBB',
    '.......KBBBBBBBB',
    '.......KBBBBBBBB',
    '.......KKKKKKKKK',
    '.......KCCCCCKOO',
    '.......KKKKKKKKK',
    '.......KBBBBBBBB',
    '.......KBBBBBBBB',
    '.......KKKKKKKKK',
  ] },
  troncoMycroft: { x: 0, y: 27, espelho: true, px: [
    '......KKvKRRRRRR',
    '....KKVVvvKRRrRR',
    '...KVVVVVvvKRRRR',
    '...KVVVVVVvvKRRr',
    '..KVVVVVVVVvvKRR',
    '..KVVVVVVVVVvKGG',
    '..KVVVVVVVVVvKGO',
    '..KVVVVVVVVVvKGG',
    '..KVVVVVVVVVvKGO',
    '...KVVVVVVVVvvKG',
    '...KVVVVVVVVVvvK',
    '....KKKKKKKKKKKK',
  ] },

  // Hudson: touca, coque grisalho, avental e cesta. Embaixo da saia só aparecem os sapatos.
  cabecaHudson: { x: 0, y: 1, espelho: true, px: [
    '............KKKK',
    '...........KGGGG',
    '...........KGgGG',
    '..........KKKKKK',
    '.......KKKWWWWWW',
    '......KWWWWPWWWW',
    '.....KWWPWWWWWPW',
    '.....KWWWWWWWWWW',
    '....KRRRRRRRRRRR',
    '....KWPWWPWWPWWP',
    '.....KKKKKKKKKKK',
    '.....KGGgGGGGGGG',
    '....KGGgGGGssSSS',
    '....KGgGGsSSSSSS',
    '....KGGsSSSSSSSS',
    '...KKGgSSSSSSSSS',
    '...KSSsSSSSSSSSS',
    '...KSsSSSSSSSSSN',
    '...KSSSSSSSSSSSN',
    '....KKSNNNSSSSNN',
    '.....KSNNNSSSSss',
    '.....KSSNSSSSSSS',
    '.....KsSSSSSSSSS',
    '......KsSSSSSSSS',
    '.......KKsssssss',
    '.........KKKKKKK',
  ] },
  olhosHudson: { x: 11, y: 16, px: ['KK......KK', 'KK......KK', 'KK......KK'] },
  sobrancelhasHudson: { x: 10, y: 14, px: ['.gg......gg.', 'g..........g'] },
  vestido: { x: 0, y: 26, espelho: true, px: [
    '.........KKWWWWW',
    '.......KKDDKWWWW',
    '.......KDDDDKKRR',
    '.......KDDDDWWWW',
    '.......KDDDDWWWW',
    '.......KDDDDWWWW',
    '.......KKKKKKKKK',
    '......KDDDDWWWWW',
    '......KDDDWWWWWW',
    '.....KDDDDWWWWWW',
    '.....KDDDDWWWPPP',
    '....KDDDDDWWWWWW',
    '....KDDDDDWWWWWW',
    '...KDDDDDDWWWWWW',
    '...KDDDDDDPPPPPP',
    '...KDDDDDDDDDDDD',
    '..KDDDDDDDDDDDDD',
    '..KDDbDDDbDDDbDD',
    '..KKKKKKKKKKKKKK',
  ] },
  sapatoFrente: { x: 18, y: 44, px: ['KKKK..', 'KHHHK.', 'KHHHHK', 'KKKKKK'] },
  sapatoTras: { x: 7, y: 44, px: ['KKKK..', 'KHHHK.', 'KHHHHK', 'KKKKKK'] },
  cesta: { x: 19, y: 30, px: [
    '...KKKKK...',
    '..Ko...oK..',
    '.Ko.....oK.',
    '.KRR.WW.oK.',
    'KKKKKKKKKKK',
    'KOoOoOoOoOK',
    'KoOoOoOoOoK',
    'KOoOoOoOoOK',
    '.KKKKKKKKK.',
  ] },

  // Moriarty: testa alta, calvo, olhos fundos e sobretudo preto.
  cabecaMoriarty: { x: 0, y: 2, espelho: true, px: [
    '............KKKK',
    '..........KKSSSS',
    '.........KSSSSSS',
    '........KSSSSSSS',
    '.......KsSSSSSSS',
    '.......KsSSSSSSS',
    '......KsSSSSSSSS',
    '......KsSSSSssss',
    '......KsSSSSSSSS',
    '.....KGgSSSSSSSS',
    '.....KGgSSSSSSSS',
    '....KGGgSSSSSSSS',
    '....KGGgSSSSSSSS',
    '....KGgsSSSSSSSS',
    '...KSSgSSSSSSSSN',
    '...KSsSSSSSSSSSN',
    '...KSSSSSSSSSSSN',
    '....KKsSSSSSSSNN',
    '.....KsSSSSSSSss',
    '.....KssSSSSSSSS',
    '......KssSSSSSSS',
    '......KsssSSSSSS',
    '.......KssSSSSSS',
    '........KKssssss',
    '..........KKKKKK',
  ] },
  brilhoCalva: { x: 11, y: 4, px: ['..WW', '.W..', 'W...'] },
  olhosMoriarty: { x: 9, y: 15, px: ['sKKK......KKKs', 'ssWK......WKss', 'ssKK......KKss', '.sss......sss.'] },
  olhosMoriartySusto: { x: 9, y: 14, px: ['KKK........KKK', '..............', '.WWW......WWW.', '.WKW......WKW.', '.WKW......WKW.', '.WWW......WWW.'] },
  sobrancelhasMoriarty: { x: 9, y: 12, px: ['KK..........KK', '.KKK......KKK.', '...K......K...'] },
  bocaMoriarty: { x: 13, y: 22, px: ['.....K', 'KKKKK.'] },
  bocaSusto: { x: 14, y: 21, px: ['KKKK', 'KRRK', 'KKKK'] },
  sobretudo: { x: 0, y: 25, espelho: true, px: [
    '........KKK.....',
    '.......KHHKKKKKK',
    '......KKHHHKWWWW',
    '.....KCCKHHHKWWR',
    '.....KCCCKHHHKWR',
    '.....KCCCCKHHHKR',
    '......KCCCCKHHHK',
    '......KCCCCCKHHK',
    '......KCCCCCCKHK',
    '......KCCCCCCCKK',
    '......KCCCCCCCOK',
    '......KCCCCCCCKK',
    '......KCCCCCCCKK',
    '......KCCCCCCCOK',
    '.....KCCCCCCCCKK',
    '.....KCCCCCCCCKK',
    '.....KKKKKKKKKKK',
  ] },

  // Sherlock: só na cena da rua. Boné de caçador, cachimbo e capa de viagem; olha sempre para um lado.
  bone: { x: 0, y: 0, px: [
    '............KKK..KKK............',
    '...........KRrRKKRrRK...........',
    '..........KKKRRRRRRKKK..........',
    '........KKEeEEKKKKEEeEKK........',
    '.......KEEEeEEEKKEEEeEEEK.......',
    '......KeEEEeEEEKKEEEeEEEeK......',
    '......KeeeeeeeeKKeeeeeeeeK......',
    '.....KEKKKKKEEEKKEEEKKKKKEK.....',
    '.....KKEEeEEKEEKKEEKEEeEEKK.....',
    '.....KEEEeEEEKeKKeKEEEeEEEK.....',
    '....KKeEEeEEeKKKKKKeEEeEEeKK....',
    '..KKeeKKEeEKKEEEEEEKKEeEKKeeKK..',
    '.KeeeeeeKKKeeeeeeeeeeKKKeeeeeeK.',
    '.KKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.',
  ] },
  rostoSherlock: { x: 0, y: 13, espelho: true, px: [
    '.......Kssssssss',
    '.......KHsSSSSSS',
    '......KKHSSSSSSS',
    '.....KSSHSSSSSSS',
    '.....KSsHSSSSSSN',
    '.....KSSHSSSSSSN',
    '......KKHSSSSSSN',
    '.......KHSSSSSNN',
    '.......KSSSSSSNN',
    '.......KsSSSSSss',
    '........KsSSSSSS',
    '........KssSSSSS',
    '.........KKsssss',
    '...........KKKKK',
  ] },
  olhosSherlock: { x: 10, y: 16, px: ['KKK......KKK', '.WK......WK.', '.KK......KK.'] },
  sobrancelhasSherlock: { x: 10, y: 14, px: ['HHH......HHH', '...H....H...'] },
  cachimbo: { x: 17, y: 21, px: [
    '........KKKKK',
    'KK......KoooK',
    'KMKKK...KMmMK',
    '.KMMMKKKKMMMK',
    '..KKKMMMMMMMK',
    '.....KKKKKKK.',
  ] },
  fumaca1: { x: 26, y: 17, px: ['.aa.', 'aWWa', '.aa.'] },
  fumaca2: { x: 27, y: 14, px: ['.aaa.', 'aWWWa', 'aWWWa', '.aaa.'] },
  capa: { x: 0, y: 26, espelho: true, px: [
    '.........KKEEKWW',
    '.......KKEeEEEKR',
    '.....KKEEEEeEEEK',
    '....KEEeEEEEEeEK',
    '....KEEEEEeEEEEK',
    '...KEeEEEEEEEeEK',
    '...KEEEEeEEEEEEK',
    '...KeeeeeeeeeeeK',
    '...KKKKKKKKKKKKK',
    '......KEEeEEEEEK',
    '......KEEEEEeEEK',
    '......KEeEEEEEOK',
    '......KEEEEeEEEK',
    '.....KEEEeEEEEEK',
    '.....KEEEEEEEeEK',
    '.....KeeeeeeeeeK',
    '.....KKKKKKKKKKK',
  ] },
  // Ele vem do fundo da casa: longe (cabe no vão da porta), no degrau e na calçada. Redesenhado, não reduzido.
  sherlockLonge: { x: 9, y: 22, px: [
    '.....KKK......',
    '...KKEEEKK....',
    '..KEEeEEEEK...',
    '..KEEEEeEEK...',
    '.KKKKKKKKKKK..',
    'KeeeeeeeeeeeK.',
    '.KKKKKKKKKKK..',
    '..KSKSSSKSK...',
    '..KSSSSNSSK...',
    '..KSSSSSKMKKK.',
    '...KSSSSKMMMK.',
    '....KKKKKKKK..',
    '..KKEEKEEKK...',
    '.KEEEEKEEEEK..',
    '.KEeEEKEEeEK..',
    '.KeeeeKeeeeK..',
    '.KKKKKKKKKKK..',
    '...KEEKEEK....',
    '...KEeKEeK....',
    '...KEEKEEK....',
    '...KeeKeeK....',
    '...KKKKKKK....',
    '...KCCKCCK....',
    '...KCCKCCK....',
    '...KHHKHHK....',
    '...KKKKKKK....',
  ] },
  sherlockDegrau: { x: 5, y: 12, px: [
    '.........KKKK.........',
    '........KRKKRK........',
    '......KKKKRRKKKK......',
    '....KKEEeEKKEeEEKK....',
    '...KEEeEEEKEEEEeEEK...',
    '...KEeEKKKKKKKKEEEK...',
    '...KEEKEEeEEeEEKEeK...',
    '..KKKKKEEEEEEEEKKKKKK.',
    '.KeeeeKKKKKKKKKKeeeeeK',
    '.KKKKKKKKKKKKKKKKKKKKK',
    '.....KHsSSSSSSSHK.....',
    '.....KHSKKSSSKKSK.....',
    '....KSSSWKSSSWKSSK....',
    '....KSSSKKSSSKKSSK....',
    '.....KSSSSSSNNSSK.....',
    '.....KHSSSSSNNSSKKKKK.',
    '.....KSSSSSSSssSKKooK.',
    '......KsSSSSKKKKKMMMK.',
    '......KssSSSSKMMMMMMK.',
    '.......KKssssKKKKKKK..',
    '......KKKKWWKKKK......',
    '....KKEEEKRRKEEEKK....',
    '...KEEeEEEKKEEEeEEK...',
    '...KEEEEEeKKEEEEEeK...',
    '..KEEeEEEEKKEeEEEEEK..',
    '..KeeeeeeeKKeeeeeeeK..',
    '..KKKKKKKKKKKKKKKKKK..',
    '.....KEEeEKKEEEEK.....',
    '.....KEEEEKKEEeEK.....',
    '....KEEeEEKKEEEEEK....',
    '....KeeeeeKKeeeeeK....',
    '....KKKKKKKKKKKKKK....',
    '......KCCK..KCCK......',
    '......KCCK..KCCK......',
    '.....KhHHK..KHHhK.....',
    '.....KKKKK..KKKKK.....',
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

// Os outros dois do elenco. Só busto.
const lestrade = ({ olhos = 'olhosLestrade', dy = 0 } = {}) =>
  ['farda', 'botoes', 'rostoLestrade', 'sobrancelhasLestrade', olhos, 'bocaLestrade', 'lapis', 'capacete', 'distintivo', ['bloco', 0, dy]];
const mycroft = ({ olhos = 'olhosMeio', sobrancelhas = 'sobrancelhasMycroft', reflexo } = {}) =>
  ['terno', 'rostoMycroft', 'papada', sobrancelhas, olhos, 'bocaMycroft', 'monoculo', ...(reflexo == null ? [] : [['reflexo', 2 + reflexo, 3 + reflexo]]), 'cartola', 'sombraCartola'];

export const POSES = {
  lestrade: lestrade(),
  mycroft: mycroft({ reflexo: 0 }),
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
  lestrade: { altura: 32, repouso: 0, quadros: [
    q(700, lestrade()), q(120, lestrade({ olhos: 'olhosLestradeFechados' })), q(400, lestrade()), q(450, lestrade({ olhos: 'olhosLestradeDir' })), q(100, lestrade({ dy: -1 })),
    q(600, lestrade({ olhos: 'olhosLestradeEsq', dy: -2 })), q(120, lestrade({ olhos: 'olhosLestradeFechados', dy: -2 })), q(600, lestrade({ olhos: 'olhosLestradeEsq', dy: -2 })), q(100, lestrade({ dy: -1 })),
  ] },
  mycroft: { altura: 32, repouso: 0, quadros: [
    q(900, mycroft({ reflexo: 0 })), q(130, mycroft({ olhos: 'olhosFechados', sobrancelhas: 'sobrancelhasMycroftBaixas' })), q(700, mycroft({ sobrancelhas: 'sobrancelhasMycroftBaixas' })),
    q(90, mycroft()), q(90, mycroft({ reflexo: 0 })), q(90, mycroft({ reflexo: 1 })), q(90, mycroft({ reflexo: 2 })), q(900, mycroft({ reflexo: 0 })),
  ] },
  corpo: { altura: 48, repouso: 0, quadros: [
    q(900, corpo()), q(600, corpo({ bigode: -1 })), q(900, corpo()), q(130, corpo({ olhos: 'olhosFechados', olho: 'olhoLupaFechado' })),
  ] },
};
// Reverência: o corpo desce e o chapéu fica na mão.
function saudacao(dy) {
  return [...mover(['ombros', 'gravata', 'cabelo', 'rosto', 'cabelo', 'sobrancelhas', 'olhosSorriso', 'bocaSorriso', 'bigode'], 0, dy), ...CHAPEU, 'maoAba'];
}

// ---------- Cena da rua ----------
// Outra cor para uma peça já desenhada.
const tingir = (nome, novo, cores) => { CAMADAS[novo] = { ...CAMADAS[nome], px: CAMADAS[nome].px.map(l => [...l].map(p => cores[p] || p).join('')) }; };
for (const p of ['pernasAberta', 'pernasFechada']) { tingir(p, p + 'Lestrade', { C: 'b' }); tingir(p, p + 'Mycroft', { C: 'v' }); }
for (const p of ['bracoFrente', 'bracoMeio']) { tingir(p, p + 'Lestrade', { T: 'B', t: 'B' }); tingir(p, p + 'Mycroft', { T: 'V', t: 'V' }); tingir(p, p + 'Hudson', { T: 'D', t: 'D' }); tingir(p, p + 'Moriarty', { T: 'C', t: 'C' }); }
// O rosto vira para a direita: o nariz sai do meio e anda junto com olhos, boca e bigode.
for (const r of ['rosto', 'rostoLestrade', 'rostoMycroft', 'cabecaHudson', 'cabecaMoriarty', 'rostoSherlock']) {
  const c = CAMADAS[r], inicio = c.px.findIndex(l => l[15] === 'N'), nariz = c.px.slice(inicio).findIndex(l => l[15] !== 'N') + inicio;
  CAMADAS[r + 'Nariz'] = { x: 13, y: c.y + inicio, espelho: true, px: c.px.slice(inicio, nariz + 1).map(l => l.slice(13).replace(/S/g, '.')) };
  CAMADAS[r + 'Liso'] = { ...c, px: c.px.map((l, i) => i < inicio || i > nariz ? l : l.slice(0, 13) + 'SSS') };
}
const vira = (rosto, tracos, dy, dx = 2) => mover([[rosto + 'Liso', 0, 0], ...mover([rosto + 'Nariz', ...tracos], dx, 0)], 0, dy);
const cabecas = {
  watson: dy => [...vira('rosto', ['sobrancelhas', 'olhos', 'boca', 'bigode'], dy), ...mover(CHAPEU, 0, dy)],
  lestrade: dy => [...vira('rostoLestrade', ['sobrancelhasLestrade', 'olhosLestrade', 'bocaLestrade'], dy), ...mover(['lapis', 'capacete', ['distintivo', 1, 0]], 0, dy)],
  mycroft: dy => [...vira('rostoMycroft', ['papada', 'sobrancelhasMycroft', 'olhosMeio', 'bocaMycroft', 'monoculo'], dy), ...mover(['cartola', 'sombraCartola'], 0, dy)],
  hudson: dy => vira('cabecaHudson', ['sobrancelhasHudson', 'olhosHudson', 'bocaSorriso'], dy),
  moriarty: (dy, susto) => [...vira('cabecaMoriarty', susto ? [['olhosMoriartySusto', 0, -2], 'bocaSusto'] : ['sobrancelhasMoriarty', 'olhosMoriarty', 'bocaMoriarty'], dy), ['brilhoCalva', 0, dy]],
  sherlock: dy => [...vira('rostoSherlock', ['sobrancelhasSherlock', 'olhosSherlock'], dy), ...mover(['cachimbo', 'bone'], 0, dy)],
};
// Quatro quadros por volta: abre, fecha, abre, fecha. O corpo desce um pixel quando as pernas abrem.
const passo = (i, pernas, tronco, cabeca, braco, lado = 0) => {
  const aberta = i % 2 === 0, dy = aberta ? 1 : 0;
  return [...pernas(aberta, i), ...mover(tronco, 0, dy), ...(braco ? [aberta ? [braco.replace('*', 'Frente'), lado - (i ? 6 : 0), dy, i > 0] : [braco.replace('*', 'Meio'), lado, dy]] : []), ...cabeca(dy)];
};
const calca = quem => (aberta, i) => [[(aberta ? 'pernasAberta' : 'pernasFechada') + quem, 0, 0]];
const saia = (aberta, i) => aberta ? ['sapatoTras', 'sapatoFrente'] : [['sapatoTras', 3, 0], ['sapatoFrente', -3, 0]];
const andar = (...op) => [0, 1, 2, 3].map(i => passo(i, ...op));
const deFrente = ['pernas'];

// Uma tira por pessoa. Os quatro primeiros quadros são o passo e o quinto é a pessoa parada; o resto é de cada um.
export const CENA = {
  watson: [...andar(calca(''), ['tronco', 'gravata'], cabecas.watson, 'braco*'), corpo(), corpo({ olhos: 'olhosFechados', olho: 'olhoLupaFechado' })],
  lestrade: andar(calca('Lestrade'), ['troncoLestrade', 'botoes'], cabecas.lestrade, 'braco*Lestrade'),
  mycroft: andar(calca('Mycroft'), ['troncoMycroft'], cabecas.mycroft, 'braco*Mycroft', -2),
  hudson: andar(saia, ['vestido', 'cesta', ['bracoMeioHudson', 11, -1]], cabecas.hudson),
  moriarty: [...andar(calca(''), ['sobretudo'], cabecas.moriarty, 'braco*Moriarty', -1),
    [...deFrente, 'sobretudo', ...cabecas.moriarty(0)], [...deFrente, 'sobretudo', ...cabecas.moriarty(0, true)]],
  sherlock: [...andar(calca(''), ['capa'], cabecas.sherlock), ...[[], ['fumaca1'], ['fumaca2']].map(f => [...deFrente, 'capa', ...cabecas.sherlock(0), ...f]), ['sherlockLonge'], ['sherlockDegrau']],
};

// Contorno de "Dr Watsonews" em Playfair Display Black (OFL), altura da maiúscula = 1000. O ponto do "Dr." é um quadrado, desenhado pelo gerador.
export const PALAVRA = { largura: 9597, pontoX: 1799, d: 'M510 0Q806 0 950 126Q1093 253 1093 489Q1093 643 1023 758Q952 873 819 936Q685 1000 497 1000Q475 1000 437 999Q400 997 359 996Q318 996 285 996Q215 996 148 996Q81 997 40 1000V972Q83 969 105 960Q126 952 133 927Q140 901 140 850V150Q140 97 133 73Q126 48 104 39Q82 30 40 28V0Q81 1 148 4Q215 6 282 4Q335 3 400 1Q466 0 510 0ZM531 25Q466 25 446 49Q427 73 427 147V853Q427 927 447 951Q468 975 532 975Q629 975 686 919Q744 863 770 756Q797 648 797 494Q797 336 769 232Q742 129 683 77Q624 25 531 25ZM1677 247Q1727 247 1756 269Q1784 291 1795 324Q1806 357 1806 390Q1806 453 1770 491Q1734 528 1677 528Q1614 528 1583 500Q1551 472 1551 427Q1551 379 1571 347Q1592 316 1623 295Q1597 295 1578 305Q1561 312 1545 325Q1530 338 1518 354Q1507 370 1501 390Q1494 410 1494 431V855Q1494 922 1523 946Q1551 970 1616 970V1000Q1583 999 1519 996Q1455 994 1387 994Q1323 994 1258 996Q1194 999 1161 1000V970Q1205 970 1222 949Q1240 928 1240 869V421Q1240 357 1223 327Q1206 297 1161 297V267Q1206 271 1249 271Q1319 271 1381 266Q1442 261 1494 251V353Q1513 316 1540 293Q1566 270 1601 258Q1636 247 1677 247ZM3806 0V28Q3774 44 3739 89Q3703 134 3675 226L3438 1000Q3421 999 3402 998Q3383 997 3363 997Q3345 997 3326 998Q3306 999 3290 1000L2993 95Q2982 58 2963 44Q2945 30 2921 28V0Q2969 1 3034 3Q3099 4 3165 4Q3232 4 3290 3Q3349 1 3384 0V28Q3340 30 3316 39Q3292 48 3289 73Q3285 97 3302 147L3496 734L3455 821L3597 364Q3637 239 3636 166Q3634 93 3602 61Q3569 30 3513 28V0Q3566 1 3608 3Q3650 4 3698 4Q3726 4 3756 3Q3785 1 3806 0ZM2785 0V28Q2761 32 2754 53Q2746 73 2749 100Q2753 126 2760 147L2973 747L2934 808L3103 349L3123 390L2907 1000Q2890 999 2871 998Q2852 997 2832 997Q2814 997 2794 998Q2775 999 2758 1000L2431 119Q2412 69 2390 49Q2367 30 2347 28V0Q2398 1 2467 3Q2535 4 2597 4Q2660 4 2708 3Q2756 1 2785 0ZM3888 1010Q3822 1010 3780 984Q3737 959 3718 918Q3699 877 3699 832Q3699 773 3726 735Q3753 698 3796 674Q3839 651 3887 636Q3935 620 3978 605Q4021 590 4048 570Q4075 549 4075 517V391Q4075 369 4067 342Q4059 315 4038 295Q4017 275 3975 275Q3952 275 3931 282Q3911 288 3895 299Q3945 318 3968 351Q3990 384 3990 424Q3990 480 3951 513Q3911 545 3857 545Q3801 545 3770 510Q3739 475 3739 422Q3739 379 3761 348Q3782 318 3826 292Q3869 268 3928 258Q3987 247 4052 247Q4121 247 4181 261Q4240 274 4282 318Q4312 349 4321 395Q4329 442 4329 516V894Q4329 929 4334 942Q4339 955 4352 955Q4363 955 4374 948Q4384 941 4394 934L4408 958Q4377 984 4331 997Q4285 1010 4234 1010Q4174 1010 4141 995Q4107 980 4094 956Q4081 931 4079 903Q4049 949 4005 980Q3960 1010 3888 1010ZM4023 897Q4038 897 4050 892Q4062 887 4075 873V575Q4065 593 4049 611Q4032 629 4016 647Q3999 665 3984 686Q3969 708 3960 735Q3951 763 3951 799Q3951 853 3971 875Q3992 897 4023 897ZM4760 38V267H4898V295H4760V881Q4760 908 4770 920Q4780 932 4802 932Q4818 932 4839 923Q4860 914 4879 891L4900 908Q4870 959 4821 989Q4773 1020 4699 1020Q4653 1020 4615 1008Q4578 996 4554 972Q4523 941 4514 895Q4506 849 4506 775V295H4398V267H4506V100Q4581 100 4642 85Q4703 71 4760 38ZM5210 247Q5273 247 5320 261Q5367 274 5388 285Q5438 315 5449 249H5477Q5475 290 5473 348Q5472 407 5472 503H5444Q5438 451 5419 400Q5400 349 5364 315Q5328 281 5270 281Q5234 281 5210 302Q5186 323 5186 360Q5186 403 5212 436Q5237 469 5277 499Q5316 530 5356 564Q5400 599 5434 633Q5468 667 5488 707Q5508 747 5508 802Q5508 866 5470 915Q5431 965 5367 992Q5302 1020 5223 1020Q5174 1020 5137 1009Q5100 999 5078 984Q5055 973 5039 967Q5023 960 5007 960Q4993 960 4983 975Q4973 990 4968 1010H4939Q4942 965 4944 900Q4945 835 4945 727H4973Q4982 802 5006 860Q5031 918 5070 951Q5109 984 5160 984Q5182 984 5201 976Q5219 968 5230 951Q5242 934 5242 907Q5242 845 5204 802Q5167 760 5110 709Q5068 669 5030 632Q4993 595 4969 550Q4945 506 4945 451Q4945 387 4982 342Q5020 297 5081 272Q5141 247 5210 247ZM5944 247Q6054 247 6135 285Q6216 322 6261 407Q6306 492 6306 634Q6306 777 6261 862Q6216 946 6135 983Q6054 1020 5944 1020Q5835 1020 5753 983Q5671 946 5626 862Q5581 777 5581 634Q5581 492 5626 407Q5671 322 5753 285Q5835 247 5944 247ZM5944 275Q5901 275 5873 360Q5845 445 5845 634Q5845 823 5873 907Q5901 992 5944 992Q5986 992 6014 907Q6042 823 6042 634Q6042 445 6014 360Q5986 275 5944 275ZM6924 247Q6989 247 7026 263Q7064 280 7083 304Q7105 329 7114 371Q7124 414 7124 486V869Q7124 928 7142 949Q7160 970 7203 970V1000Q7175 999 7118 996Q7061 994 7006 994Q6946 994 6890 996Q6833 999 6805 1000V970Q6842 970 6856 949Q6870 928 6870 869V410Q6870 380 6863 360Q6856 340 6841 331Q6826 321 6801 321Q6775 321 6752 333Q6729 346 6714 369Q6699 393 6699 422V869Q6699 928 6714 949Q6729 970 6764 970V1000Q6737 999 6685 996Q6633 994 6578 994Q6518 994 6458 996Q6397 999 6366 1000V970Q6410 970 6427 949Q6445 928 6445 869V421Q6445 357 6428 327Q6411 297 6366 297V267Q6411 271 6453 271Q6524 271 6585 266Q6647 261 6699 251V353Q6733 297 6790 272Q6847 247 6924 247ZM7612 247Q7736 247 7807 320Q7879 393 7879 564H7436L7434 537H7672Q7674 468 7667 409Q7660 350 7644 315Q7629 280 7602 280Q7564 280 7540 340Q7516 400 7508 545L7514 556Q7513 571 7513 585Q7513 599 7513 614Q7513 713 7537 768Q7562 823 7600 845Q7637 866 7675 866Q7695 866 7722 860Q7750 855 7782 834Q7815 814 7846 771L7870 780Q7853 836 7816 892Q7778 948 7719 984Q7660 1020 7575 1020Q7484 1020 7410 983Q7336 946 7292 862Q7249 777 7249 634Q7249 499 7297 413Q7345 328 7427 287Q7510 247 7612 247ZM8301 267V297Q8271 297 8251 300Q8230 304 8223 315Q8216 326 8222 350L8347 770L8323 802L8460 268L8490 284L8302 1000Q8268 997 8234 997Q8199 997 8165 1000L7948 376Q7928 319 7905 308Q7881 297 7866 297V267Q7922 271 7983 273Q8044 275 8117 275Q8161 275 8210 273Q8258 270 8301 267ZM9013 267V297Q8986 306 8960 335Q8935 363 8912 434L8736 1000Q8702 997 8667 997Q8633 997 8599 1000L8419 479L8462 268Q8499 271 8537 270Q8575 270 8612 268L8787 831L8768 799L8833 583Q8863 486 8856 424Q8849 363 8818 332Q8787 301 8742 297V267Q8761 268 8793 270Q8825 271 8856 272Q8887 273 8904 273Q8929 273 8963 271Q8997 270 9013 267ZM9299 247Q9362 247 9409 261Q9456 274 9477 285Q9527 315 9538 249H9566Q9564 290 9562 348Q9561 407 9561 503H9532Q9527 451 9508 400Q9489 349 9453 315Q9417 281 9359 281Q9323 281 9299 302Q9275 323 9275 360Q9275 403 9301 436Q9326 469 9366 499Q9405 530 9445 564Q9489 599 9523 633Q9556 667 9577 707Q9597 747 9597 802Q9597 866 9559 915Q9520 965 9456 992Q9391 1020 9312 1020Q9263 1020 9226 1009Q9189 999 9167 984Q9144 973 9128 967Q9112 960 9096 960Q9082 960 9072 975Q9062 990 9056 1010H9028Q9031 965 9032 900Q9034 835 9034 727H9062Q9071 802 9095 860Q9120 918 9159 951Q9198 984 9249 984Q9271 984 9290 976Q9308 968 9319 951Q9331 934 9331 907Q9331 845 9293 802Q9256 760 9199 709Q9157 669 9119 632Q9082 595 9058 550Q9034 506 9034 451Q9034 387 9071 342Q9109 297 9169 272Q9230 247 9299 247Z' };

// Contorno do lema em Source Serif 4 itálico (OFL), corpo = 1000, linha de base em y = 0. Só para a imagem de compartilhamento.
export const LEMA = { largura: 26028, d: 'M7 0 16 -50 130 -58H141L136 0ZM93 0 159 -360Q173 -438 187 -516Q201 -593 214 -670H307L241 -311Q227 -234 213 -156Q199 -78 186 0ZM112 -620 121 -670H248L243 -612H229ZM150 0 155 -55H493L429 -8L499 -183H554L515 0ZM201 -317 206 -368H430L426 -317ZM257 -615 262 -670H597L571 -492H514V-652L546 -615ZM384 -224 386 -333 389 -355 427 -461H476L433 -224ZM732 12Q700 12 681 -6Q662 -25 662 -61Q662 -77 664 -94Q667 -110 672 -138L742 -481Q753 -533 762 -582Q772 -631 781 -683L802 -648L673 -660L680 -698L848 -740L873 -731L756 -151Q751 -126 748 -110Q746 -94 746 -84Q746 -71 754 -64Q761 -56 773 -56Q791 -56 812 -74Q832 -92 862 -136L893 -115Q873 -78 849 -49Q825 -20 796 -4Q768 12 732 12ZM1107 12Q1060 12 1022 -9Q985 -30 964 -72Q943 -115 943 -179Q943 -243 966 -302Q989 -361 1028 -406Q1067 -452 1116 -478Q1166 -504 1219 -504Q1272 -504 1300 -478Q1328 -453 1328 -408Q1328 -380 1312 -350Q1297 -320 1259 -290Q1221 -261 1156 -232Q1092 -204 994 -179L993 -218Q1088 -241 1145 -272Q1202 -304 1228 -338Q1253 -371 1253 -401Q1253 -427 1240 -442Q1226 -457 1200 -457Q1173 -457 1142 -436Q1111 -414 1084 -378Q1056 -341 1038 -294Q1021 -248 1021 -197Q1021 -124 1052 -91Q1083 -58 1131 -58Q1164 -58 1189 -70Q1214 -81 1233 -99Q1252 -117 1268 -137L1297 -114Q1281 -88 1262 -65Q1242 -42 1218 -24Q1193 -7 1166 2Q1139 12 1107 12ZM1423 8 1402 0 1496 -438 1511 -409 1389 -412 1396 -451 1557 -503 1579 -493 1558 -360 1562 -359 1533 -223Q1521 -168 1510 -112Q1500 -56 1489 0ZM1705 8 1684 0 1750 -312Q1754 -332 1758 -352Q1762 -371 1762 -387Q1762 -411 1752 -422Q1742 -433 1722 -433Q1700 -433 1675 -421Q1650 -409 1619 -384Q1588 -358 1548 -320V-366H1564Q1595 -406 1628 -437Q1662 -468 1697 -486Q1732 -504 1768 -504Q1807 -504 1828 -483Q1848 -462 1848 -422Q1848 -403 1844 -381Q1841 -359 1838 -343L1841 -339L1814 -215Q1802 -162 1791 -108Q1780 -54 1769 0ZM2036 12Q2003 12 1985 -4Q1967 -21 1967 -47Q1967 -66 1972 -86Q1976 -106 1983 -134L2022 -298Q2028 -323 2033 -346Q2038 -370 2038 -388Q2038 -411 2028 -422Q2018 -433 1998 -433Q1976 -433 1952 -420Q1928 -408 1898 -382Q1867 -356 1825 -316V-367H1845Q1876 -406 1908 -437Q1941 -468 1976 -486Q2010 -504 2046 -504Q2087 -504 2108 -483Q2129 -462 2129 -424Q2129 -403 2124 -377Q2118 -351 2112 -327L2070 -150Q2064 -127 2060 -110Q2055 -92 2055 -81Q2055 -70 2062 -63Q2068 -56 2079 -56Q2098 -56 2118 -73Q2138 -90 2168 -132L2200 -111Q2179 -78 2154 -50Q2130 -22 2100 -5Q2071 12 2036 12ZM2418 12Q2371 12 2334 -9Q2296 -30 2275 -72Q2254 -115 2254 -179Q2254 -243 2277 -302Q2300 -361 2339 -406Q2378 -452 2428 -478Q2477 -504 2530 -504Q2583 -504 2611 -478Q2639 -453 2639 -408Q2639 -380 2624 -350Q2608 -320 2570 -290Q2532 -261 2468 -232Q2403 -204 2305 -179L2304 -218Q2399 -241 2456 -272Q2513 -304 2538 -338Q2564 -371 2564 -401Q2564 -427 2550 -442Q2537 -457 2511 -457Q2484 -457 2453 -436Q2422 -414 2394 -378Q2367 -341 2350 -294Q2332 -248 2332 -197Q2332 -124 2363 -91Q2394 -58 2442 -58Q2475 -58 2500 -70Q2525 -81 2544 -99Q2563 -117 2579 -137L2608 -114Q2592 -88 2572 -65Q2553 -42 2528 -24Q2504 -7 2477 2Q2450 12 2418 12ZM2734 8 2713 0 2807 -438 2822 -409 2700 -412 2707 -451 2868 -503 2890 -493 2869 -359 2872 -354 2844 -223Q2832 -168 2822 -112Q2811 -56 2800 0ZM3073 12Q3041 12 3022 -4Q3004 -21 3004 -47Q3004 -66 3009 -86Q3014 -106 3020 -134L3060 -298Q3066 -323 3071 -346Q3076 -370 3076 -388Q3076 -411 3066 -422Q3055 -433 3034 -433Q3012 -433 2986 -421Q2961 -409 2930 -384Q2899 -358 2859 -320V-366H2875Q2906 -406 2940 -437Q2973 -468 3009 -486Q3045 -504 3082 -504Q3123 -504 3144 -483Q3166 -462 3166 -424Q3166 -403 3160 -377Q3155 -351 3149 -327L3107 -150Q3101 -127 3097 -110Q3093 -92 3093 -81Q3093 -70 3098 -63Q3104 -56 3116 -56Q3135 -56 3156 -74Q3177 -91 3206 -132L3238 -111Q3218 -78 3193 -50Q3168 -22 3138 -5Q3108 12 3073 12ZM3298 -438 3307 -483 3442 -497V-492H3619L3608 -435L3437 -441L3435 -442ZM3391 12Q3360 12 3342 -4Q3325 -19 3325 -53Q3325 -72 3328 -90Q3330 -109 3336 -138L3405 -460L3470 -629H3523L3421 -151Q3416 -127 3414 -112Q3411 -97 3411 -87Q3411 -73 3419 -66Q3427 -58 3440 -58Q3454 -58 3468 -66Q3482 -74 3499 -92Q3516 -111 3540 -142L3572 -121Q3547 -83 3520 -53Q3492 -23 3460 -6Q3429 12 3391 12ZM3741 12Q3713 12 3689 0Q3665 -12 3650 -40Q3636 -67 3636 -113Q3636 -169 3656 -225Q3676 -281 3709 -331Q3742 -381 3784 -420Q3825 -459 3870 -482Q3915 -504 3957 -504Q3981 -504 3997 -494Q4013 -485 4026 -468Q4040 -450 4055 -425L4022 -397Q4003 -418 3980 -430Q3957 -443 3929 -443Q3905 -443 3882 -432Q3859 -421 3838 -402Q3816 -384 3797 -359Q3776 -333 3760 -300Q3743 -266 3734 -228Q3724 -190 3724 -151Q3724 -104 3738 -81Q3752 -58 3780 -58Q3801 -58 3825 -70Q3849 -82 3882 -113Q3915 -144 3962 -200L3964 -141H3943Q3911 -94 3878 -60Q3844 -25 3810 -6Q3776 12 3741 12ZM3988 12Q3956 12 3938 -4Q3921 -21 3921 -59Q3921 -74 3923 -88Q3925 -102 3928 -115Q3931 -128 3933 -140L3926 -143L3997 -458L4008 -461L4063 -519L4094 -515L4011 -152Q4005 -127 4002 -111Q3999 -95 3999 -84Q3999 -71 4006 -64Q4013 -56 4025 -56Q4045 -56 4066 -74Q4088 -93 4117 -136L4148 -115Q4128 -78 4102 -50Q4077 -21 4048 -4Q4020 12 3988 12ZM4347 -243 4343 -320H4364Q4386 -370 4410 -412Q4435 -454 4464 -479Q4494 -504 4529 -504Q4557 -504 4574 -494Q4591 -485 4599 -465Q4597 -440 4582 -424Q4568 -408 4544 -408Q4525 -408 4510 -416Q4495 -425 4478 -441L4462 -457L4516 -451L4486 -448Q4464 -428 4442 -399Q4421 -370 4398 -332Q4374 -293 4347 -243ZM4215 0 4309 -438 4324 -409 4202 -412 4209 -451 4372 -503 4393 -493 4361 -329 4367 -319 4346 -223Q4334 -168 4324 -112Q4313 -56 4302 0L4236 8ZM4497 179 4480 141Q4520 122 4546 103Q4571 84 4588 60Q4605 36 4617 2L4625 29L4594 11Q4568 5 4555 -10Q4542 -26 4542 -51Q4542 -80 4560 -101Q4579 -122 4610 -122Q4628 -122 4640 -118Q4653 -113 4662 -104Q4666 -95 4669 -84Q4672 -73 4672 -57Q4672 -3 4652 42Q4631 86 4592 120Q4552 155 4497 179ZM5104 8 5083 0 5177 -438 5192 -409 5070 -412 5077 -451 5238 -503 5260 -493 5239 -360 5243 -359 5214 -223Q5202 -168 5192 -112Q5181 -56 5170 0ZM5386 8 5365 0 5431 -312Q5435 -332 5439 -352Q5443 -371 5443 -387Q5443 -411 5433 -422Q5423 -433 5403 -433Q5381 -433 5356 -421Q5331 -409 5300 -384Q5269 -358 5229 -320V-366H5245Q5276 -406 5310 -437Q5343 -468 5378 -486Q5413 -504 5449 -504Q5488 -504 5508 -483Q5529 -462 5529 -422Q5529 -403 5526 -381Q5522 -359 5519 -343L5522 -339L5495 -215Q5483 -162 5472 -108Q5461 -54 5450 0ZM5717 12Q5684 12 5666 -4Q5648 -21 5648 -47Q5648 -66 5652 -86Q5657 -106 5664 -134L5703 -298Q5709 -323 5714 -346Q5719 -370 5719 -388Q5719 -411 5709 -422Q5699 -433 5679 -433Q5657 -433 5633 -420Q5609 -408 5578 -382Q5548 -356 5506 -316V-367H5526Q5557 -406 5590 -437Q5622 -468 5656 -486Q5691 -504 5727 -504Q5768 -504 5789 -483Q5810 -462 5810 -424Q5810 -403 5804 -377Q5799 -351 5793 -327L5751 -150Q5745 -127 5740 -110Q5736 -92 5736 -81Q5736 -70 5742 -63Q5749 -56 5760 -56Q5779 -56 5799 -73Q5819 -90 5849 -132L5881 -111Q5860 -78 5836 -50Q5811 -22 5782 -5Q5752 12 5717 12ZM6099 12Q6052 12 6014 -9Q5977 -30 5956 -72Q5935 -115 5935 -179Q5935 -243 5958 -302Q5981 -361 6020 -406Q6059 -452 6108 -478Q6158 -504 6211 -504Q6264 -504 6292 -478Q6320 -453 6320 -408Q6320 -380 6304 -350Q6289 -320 6251 -290Q6213 -261 6148 -232Q6084 -204 5986 -179L5985 -218Q6080 -241 6137 -272Q6194 -304 6220 -338Q6245 -371 6245 -401Q6245 -427 6232 -442Q6218 -457 6192 -457Q6165 -457 6134 -436Q6103 -414 6076 -378Q6048 -341 6030 -294Q6013 -248 6013 -197Q6013 -124 6044 -91Q6075 -58 6123 -58Q6156 -58 6181 -70Q6206 -81 6225 -99Q6244 -117 6260 -137L6289 -114Q6273 -88 6254 -65Q6234 -42 6210 -24Q6185 -7 6158 2Q6131 12 6099 12ZM6494 12Q6468 12 6449 2Q6430 -7 6420 -26Q6409 -44 6409 -70Q6409 -93 6416 -124Q6422 -155 6428 -181L6487 -442L6505 -411L6383 -414L6390 -452L6563 -503L6584 -493L6515 -197Q6511 -179 6508 -162Q6504 -146 6502 -131Q6500 -116 6500 -104Q6500 -82 6511 -71Q6522 -60 6543 -60Q6568 -60 6593 -73Q6618 -86 6650 -113Q6682 -140 6726 -182L6730 -135H6710Q6672 -89 6637 -56Q6602 -23 6568 -6Q6533 12 6494 12ZM6760 12Q6727 12 6709 -4Q6691 -20 6691 -52Q6691 -69 6694 -88Q6698 -108 6704 -132H6699L6733 -291Q6744 -340 6754 -390Q6763 -439 6772 -488L6836 -502L6859 -493L6787 -156Q6782 -133 6778 -113Q6775 -93 6775 -81Q6775 -70 6782 -63Q6788 -56 6800 -56Q6819 -56 6839 -73Q6859 -90 6889 -132L6922 -111Q6900 -77 6876 -49Q6851 -21 6822 -4Q6794 12 6760 12ZM7363 12Q7316 12 7279 -10Q7242 -31 7222 -74Q7201 -116 7201 -179Q7201 -245 7224 -304Q7248 -363 7286 -408Q7325 -453 7373 -478Q7421 -504 7469 -504Q7506 -504 7530 -494Q7555 -485 7570 -470Q7584 -455 7589 -436Q7586 -417 7573 -404Q7560 -392 7539 -392Q7521 -392 7506 -404Q7490 -415 7474 -434L7434 -484H7486V-467H7455Q7426 -459 7396 -434Q7365 -410 7340 -372Q7315 -334 7300 -288Q7284 -242 7284 -193Q7284 -124 7315 -91Q7346 -58 7394 -58Q7424 -58 7447 -70Q7470 -81 7489 -99Q7508 -117 7524 -137L7553 -114Q7538 -87 7518 -64Q7497 -41 7472 -24Q7448 -7 7420 2Q7393 12 7363 12ZM7732 12Q7704 12 7680 0Q7656 -12 7642 -40Q7627 -67 7627 -113Q7627 -169 7647 -225Q7667 -281 7700 -331Q7733 -381 7774 -420Q7816 -459 7861 -482Q7906 -504 7948 -504Q7972 -504 7988 -494Q8004 -485 8018 -468Q8031 -450 8046 -425L8013 -397Q7994 -418 7971 -430Q7948 -443 7920 -443Q7896 -443 7873 -432Q7850 -421 7828 -402Q7807 -384 7788 -359Q7767 -333 7750 -300Q7734 -266 7724 -228Q7715 -190 7715 -151Q7715 -104 7729 -81Q7743 -58 7771 -58Q7792 -58 7816 -70Q7840 -82 7873 -113Q7906 -144 7953 -200L7955 -141H7934Q7902 -94 7868 -60Q7835 -25 7801 -6Q7767 12 7732 12ZM7979 12Q7947 12 7930 -4Q7912 -21 7912 -59Q7912 -74 7914 -88Q7916 -102 7919 -115Q7922 -128 7924 -140L7917 -143L7988 -458L7999 -461L8054 -519L8085 -515L8002 -152Q7996 -127 7993 -111Q7990 -95 7990 -84Q7990 -71 7997 -64Q8004 -56 8016 -56Q8036 -56 8058 -74Q8079 -93 8108 -136L8139 -115Q8119 -78 8094 -50Q8068 -21 8040 -4Q8011 12 7979 12ZM8338 -243 8334 -320H8355Q8377 -370 8402 -412Q8426 -454 8456 -479Q8485 -504 8520 -504Q8548 -504 8565 -494Q8582 -485 8590 -465Q8588 -440 8574 -424Q8559 -408 8535 -408Q8516 -408 8501 -416Q8486 -425 8469 -441L8453 -457L8507 -451L8477 -448Q8455 -428 8434 -399Q8412 -370 8388 -332Q8365 -293 8338 -243ZM8206 0 8300 -438 8315 -409 8193 -412 8200 -451 8363 -503 8384 -493 8352 -329 8358 -319 8337 -223Q8325 -168 8314 -112Q8304 -56 8293 0L8227 8ZM8761 12Q8709 12 8670 -10Q8630 -31 8607 -72Q8584 -114 8584 -174Q8584 -242 8605 -302Q8626 -361 8663 -406Q8700 -452 8749 -478Q8798 -504 8855 -504Q8907 -504 8946 -482Q8986 -461 9008 -420Q9030 -378 9030 -319Q9030 -253 9010 -193Q8989 -133 8952 -87Q8915 -41 8866 -14Q8818 12 8761 12ZM8771 -34Q8801 -34 8828 -49Q8854 -64 8875 -90Q8896 -117 8910 -152Q8925 -188 8933 -228Q8941 -269 8941 -311Q8941 -389 8914 -424Q8888 -458 8845 -458Q8816 -458 8790 -444Q8763 -429 8742 -403Q8720 -377 8705 -342Q8690 -307 8682 -266Q8673 -224 8673 -180Q8673 -103 8700 -68Q8728 -34 8771 -34ZM9423 12Q9391 12 9372 -6Q9353 -25 9353 -61Q9353 -77 9356 -94Q9358 -110 9363 -138L9433 -481Q9444 -533 9454 -582Q9463 -631 9472 -683L9493 -648L9364 -660L9371 -698L9539 -740L9564 -731L9447 -151Q9442 -126 9440 -110Q9437 -94 9437 -84Q9437 -71 9444 -64Q9452 -56 9464 -56Q9482 -56 9502 -74Q9523 -92 9553 -136L9584 -115Q9564 -78 9540 -49Q9516 -20 9488 -4Q9459 12 9423 12ZM9798 12Q9751 12 9714 -9Q9676 -30 9655 -72Q9634 -115 9634 -179Q9634 -243 9657 -302Q9680 -361 9719 -406Q9758 -452 9808 -478Q9857 -504 9910 -504Q9963 -504 9991 -478Q10019 -453 10019 -408Q10019 -380 10004 -350Q9988 -320 9950 -290Q9912 -261 9848 -232Q9783 -204 9685 -179L9684 -218Q9779 -241 9836 -272Q9893 -304 9918 -338Q9944 -371 9944 -401Q9944 -427 9930 -442Q9917 -457 9891 -457Q9864 -457 9833 -436Q9802 -414 9774 -378Q9747 -341 9730 -294Q9712 -248 9712 -197Q9712 -124 9743 -91Q9774 -58 9822 -58Q9855 -58 9880 -70Q9905 -81 9924 -99Q9943 -117 9959 -137L9988 -114Q9972 -88 9952 -65Q9933 -42 9908 -24Q9884 -7 9857 2Q9830 12 9798 12ZM10108 -58Q10108 -75 10111 -95Q10114 -115 10121 -146L10185 -440L10202 -409L10078 -412L10085 -451L10256 -503L10278 -493L10208 -160Q10202 -134 10198 -114Q10195 -95 10195 -84Q10195 -71 10202 -64Q10210 -56 10221 -56Q10240 -56 10260 -74Q10280 -91 10310 -136L10343 -115Q10322 -80 10298 -51Q10273 -22 10244 -5Q10215 12 10180 12Q10148 12 10128 -6Q10108 -24 10108 -58ZM10271 -621Q10247 -621 10232 -636Q10216 -652 10216 -676Q10216 -702 10234 -722Q10252 -743 10279 -743Q10303 -743 10318 -728Q10334 -712 10334 -688Q10334 -662 10316 -642Q10298 -621 10271 -621ZM10404 -438 10413 -483 10548 -497V-492H10725L10714 -435L10543 -441L10541 -442ZM10497 12Q10466 12 10448 -4Q10431 -19 10431 -53Q10431 -72 10434 -90Q10436 -109 10442 -138L10511 -460L10576 -629H10629L10527 -151Q10522 -127 10520 -112Q10517 -97 10517 -87Q10517 -73 10525 -66Q10533 -58 10546 -58Q10560 -58 10574 -66Q10588 -74 10605 -92Q10622 -111 10646 -142L10678 -121Q10653 -83 10626 -53Q10598 -23 10566 -6Q10535 12 10497 12ZM10928 12Q10876 12 10836 -10Q10797 -31 10774 -72Q10751 -114 10751 -174Q10751 -242 10772 -302Q10793 -361 10830 -406Q10867 -452 10916 -478Q10965 -504 11022 -504Q11074 -504 11114 -482Q11153 -461 11175 -420Q11197 -378 11197 -319Q11197 -253 11176 -193Q11156 -133 11119 -87Q11082 -41 11034 -14Q10985 12 10928 12ZM10938 -34Q10968 -34 10994 -49Q11021 -64 11042 -90Q11063 -117 11078 -152Q11092 -188 11100 -228Q11108 -269 11108 -311Q11108 -389 11082 -424Q11055 -458 11012 -458Q10983 -458 10956 -444Q10930 -429 10908 -403Q10887 -377 10872 -342Q10857 -307 10848 -266Q10840 -224 10840 -180Q10840 -103 10868 -68Q10895 -34 10938 -34ZM11425 -243 11421 -320H11442Q11464 -370 11488 -412Q11513 -454 11542 -479Q11572 -504 11607 -504Q11635 -504 11652 -494Q11669 -485 11677 -465Q11675 -440 11660 -424Q11646 -408 11622 -408Q11603 -408 11588 -416Q11573 -425 11556 -441L11540 -457L11594 -451L11564 -448Q11542 -428 11520 -399Q11499 -370 11476 -332Q11452 -293 11425 -243ZM11293 0 11387 -438 11402 -409 11280 -412 11287 -451 11450 -503 11471 -493 11439 -329 11445 -319 11424 -223Q11412 -168 11402 -112Q11391 -56 11380 0L11314 8ZM11763 11Q11735 11 11718 -6Q11702 -22 11702 -47Q11702 -68 11712 -85Q11722 -102 11738 -112Q11755 -122 11777 -122Q11805 -122 11821 -105Q11837 -88 11837 -65Q11837 -44 11828 -27Q11818 -10 11801 0Q11784 11 11763 11ZM11828 -354Q11800 -354 11784 -370Q11767 -387 11767 -412Q11767 -433 11777 -450Q11787 -467 11804 -477Q11820 -487 11842 -487Q11870 -487 11886 -470Q11902 -453 11902 -430Q11902 -409 11892 -392Q11883 -375 11866 -364Q11849 -354 11828 -354ZM12339 12Q12297 12 12268 0Q12239 -12 12223 -35Q12207 -58 12203 -91Q12208 -105 12218 -113Q12229 -121 12244 -121Q12270 -121 12282 -106Q12295 -92 12300 -69L12314 -9L12267 -33Q12286 -30 12302 -29Q12317 -28 12334 -28Q12368 -30 12391 -41Q12414 -52 12426 -70Q12439 -88 12439 -113Q12439 -144 12424 -166Q12409 -188 12368 -217Q12340 -238 12318 -259Q12297 -280 12286 -305Q12274 -330 12274 -363Q12274 -404 12295 -436Q12316 -468 12354 -486Q12391 -504 12441 -504Q12476 -504 12502 -494Q12528 -483 12546 -464Q12563 -444 12569 -415Q12566 -398 12556 -389Q12546 -380 12530 -380Q12511 -380 12498 -393Q12484 -406 12476 -432L12459 -486L12500 -463Q12488 -464 12474 -465Q12461 -466 12446 -466Q12399 -463 12376 -440Q12353 -418 12353 -384Q12353 -350 12370 -329Q12386 -308 12427 -278Q12459 -256 12480 -235Q12500 -214 12510 -190Q12520 -166 12520 -134Q12520 -91 12497 -58Q12474 -25 12434 -6Q12393 12 12339 12ZM12790 12Q12738 12 12698 -10Q12659 -31 12636 -72Q12613 -114 12613 -174Q12613 -242 12634 -302Q12655 -361 12692 -406Q12729 -452 12778 -478Q12827 -504 12884 -504Q12936 -504 12976 -482Q13015 -461 13037 -420Q13059 -378 13059 -319Q13059 -253 13038 -193Q13018 -133 12981 -87Q12944 -41 12896 -14Q12847 12 12790 12ZM12800 -34Q12830 -34 12856 -49Q12883 -64 12904 -90Q12925 -117 12940 -152Q12954 -188 12962 -228Q12970 -269 12970 -311Q12970 -389 12944 -424Q12917 -458 12874 -458Q12845 -458 12818 -444Q12792 -429 12770 -403Q12749 -377 12734 -342Q12719 -307 12710 -266Q12702 -224 12702 -180Q12702 -103 12730 -68Q12757 -34 12800 -34ZM12875 -565Q12887 -591 12899 -617Q12911 -643 12923 -669Q12935 -695 12947 -721Q12954 -737 12962 -748Q12971 -759 12980 -764Q12990 -770 13001 -770Q13018 -770 13030 -760Q13042 -751 13042 -734Q13042 -722 13036 -710Q13031 -697 13017 -679Q12998 -656 12980 -634Q12962 -612 12944 -590Q12926 -568 12908 -545ZM13543 12Q13491 12 13452 -10Q13412 -31 13389 -72Q13366 -114 13366 -174Q13366 -242 13387 -302Q13408 -361 13445 -406Q13482 -452 13531 -478Q13580 -504 13637 -504Q13689 -504 13728 -482Q13768 -461 13790 -420Q13812 -378 13812 -319Q13812 -253 13792 -193Q13771 -133 13734 -87Q13697 -41 13648 -14Q13600 12 13543 12ZM13553 -34Q13583 -34 13610 -49Q13636 -64 13657 -90Q13678 -117 13692 -152Q13707 -188 13715 -228Q13723 -269 13723 -311Q13723 -389 13696 -424Q13670 -458 13627 -458Q13598 -458 13572 -444Q13545 -429 13524 -403Q13502 -377 13487 -342Q13472 -307 13464 -266Q13455 -224 13455 -180Q13455 -103 13482 -68Q13510 -34 13553 -34ZM14213 12Q14185 12 14162 0Q14139 -12 14125 -40Q14111 -69 14111 -117Q14111 -172 14130 -228Q14150 -283 14183 -332Q14216 -382 14258 -421Q14299 -460 14344 -482Q14390 -504 14434 -504Q14457 -504 14472 -497Q14488 -490 14502 -476Q14516 -461 14533 -437L14498 -398Q14476 -423 14454 -433Q14432 -443 14407 -443Q14381 -443 14356 -432Q14332 -421 14310 -402Q14289 -383 14270 -359Q14249 -332 14232 -298Q14216 -265 14207 -228Q14198 -190 14198 -151Q14198 -107 14212 -82Q14225 -58 14256 -58Q14276 -58 14302 -70Q14327 -82 14362 -113Q14397 -144 14443 -200L14449 -141H14423Q14393 -94 14358 -60Q14322 -25 14285 -6Q14248 12 14213 12ZM14243 232 14252 189 14360 180H14405L14512 189L14503 232ZM14333 232 14411 -133 14408 -141 14475 -458 14482 -459 14532 -515 14565 -510 14456 19Q14446 71 14436 126Q14425 180 14415 232ZM14755 12Q14729 12 14710 2Q14691 -7 14680 -26Q14670 -44 14670 -70Q14670 -93 14676 -124Q14683 -155 14689 -181L14748 -442L14766 -411L14644 -414L14651 -452L14824 -503L14845 -493L14776 -197Q14772 -179 14768 -162Q14765 -146 14763 -131Q14761 -116 14761 -104Q14761 -82 14772 -71Q14783 -60 14804 -60Q14829 -60 14854 -73Q14879 -86 14911 -113Q14943 -140 14987 -182L14991 -135H14971Q14933 -89 14898 -56Q14863 -23 14828 -6Q14794 12 14755 12ZM15021 12Q14988 12 14970 -4Q14952 -20 14952 -52Q14952 -69 14956 -88Q14959 -108 14965 -132H14960L14994 -291Q15005 -340 15014 -390Q15024 -439 15033 -488L15097 -502L15120 -493L15048 -156Q15043 -133 15040 -113Q15036 -93 15036 -81Q15036 -70 15042 -63Q15049 -56 15061 -56Q15080 -56 15100 -73Q15120 -90 15150 -132L15183 -111Q15161 -77 15136 -49Q15112 -21 15084 -4Q15055 12 15021 12ZM15399 12Q15352 12 15314 -9Q15277 -30 15256 -72Q15235 -115 15235 -179Q15235 -243 15258 -302Q15281 -361 15320 -406Q15359 -452 15408 -478Q15458 -504 15511 -504Q15564 -504 15592 -478Q15620 -453 15620 -408Q15620 -380 15604 -350Q15589 -320 15551 -290Q15513 -261 15448 -232Q15384 -204 15286 -179L15285 -218Q15380 -241 15437 -272Q15494 -304 15520 -338Q15545 -371 15545 -401Q15545 -427 15532 -442Q15518 -457 15492 -457Q15465 -457 15434 -436Q15403 -414 15376 -378Q15348 -341 15330 -294Q15313 -248 15313 -197Q15313 -124 15344 -91Q15375 -58 15423 -58Q15456 -58 15481 -70Q15506 -81 15525 -99Q15544 -117 15560 -137L15589 -114Q15573 -88 15554 -65Q15534 -42 15510 -24Q15485 -7 15458 2Q15431 12 15399 12ZM16014 12Q15972 12 15943 0Q15914 -12 15898 -35Q15882 -58 15878 -91Q15883 -105 15894 -113Q15904 -121 15919 -121Q15945 -121 15958 -106Q15970 -92 15975 -69L15989 -9L15942 -33Q15961 -30 15976 -29Q15992 -28 16009 -28Q16043 -30 16066 -41Q16089 -52 16102 -70Q16114 -88 16114 -113Q16114 -144 16099 -166Q16084 -188 16043 -217Q16015 -238 15994 -259Q15972 -280 15960 -305Q15949 -330 15949 -363Q15949 -404 15970 -436Q15991 -468 16028 -486Q16066 -504 16116 -504Q16151 -504 16177 -494Q16203 -483 16220 -464Q16238 -444 16244 -415Q16241 -398 16231 -389Q16221 -380 16205 -380Q16186 -380 16172 -393Q16159 -406 16151 -432L16134 -486L16175 -463Q16163 -464 16150 -465Q16136 -466 16121 -466Q16074 -463 16051 -440Q16028 -418 16028 -384Q16028 -350 16044 -329Q16061 -308 16102 -278Q16134 -256 16154 -235Q16175 -214 16185 -190Q16195 -166 16195 -134Q16195 -91 16172 -58Q16149 -25 16108 -6Q16068 12 16014 12ZM16465 12Q16413 12 16374 -10Q16334 -31 16311 -72Q16288 -114 16288 -174Q16288 -242 16309 -302Q16330 -361 16367 -406Q16404 -452 16453 -478Q16502 -504 16559 -504Q16611 -504 16650 -482Q16690 -461 16712 -420Q16734 -378 16734 -319Q16734 -253 16714 -193Q16693 -133 16656 -87Q16619 -41 16570 -14Q16522 12 16465 12ZM16475 -34Q16505 -34 16532 -49Q16558 -64 16579 -90Q16600 -117 16614 -152Q16629 -188 16637 -228Q16645 -269 16645 -311Q16645 -389 16618 -424Q16592 -458 16549 -458Q16520 -458 16494 -444Q16467 -429 16446 -403Q16424 -377 16409 -342Q16394 -307 16386 -266Q16377 -224 16377 -180Q16377 -103 16404 -68Q16432 -34 16475 -34ZM16928 12Q16905 12 16886 6Q16866 -1 16852 -14Q16839 -27 16832 -46Q16825 -64 16825 -87Q16825 -118 16832 -156Q16839 -194 16849 -240L16938 -676L16959 -648L16830 -660L16838 -698L17006 -740L17031 -731L16942 -333L16949 -325L16930 -232Q16924 -203 16920 -182Q16916 -161 16914 -144Q16912 -127 16912 -108Q16912 -81 16927 -65Q16942 -49 16970 -49Q17007 -49 17036 -69Q17066 -89 17093 -120Q17115 -145 17133 -180Q17151 -214 17162 -254Q17173 -295 17173 -338Q17173 -387 17160 -411Q17146 -435 17117 -435Q17093 -435 17064 -418Q17034 -402 17000 -364Q16965 -327 16925 -266L16917 -324H16938Q16968 -384 17006 -424Q17044 -464 17084 -484Q17123 -504 17158 -504Q17188 -504 17210 -490Q17233 -477 17246 -448Q17259 -420 17259 -373Q17259 -315 17240 -259Q17221 -203 17188 -154Q17154 -105 17112 -68Q17069 -30 17022 -9Q16975 12 16928 12ZM17474 -243 17470 -320H17491Q17513 -370 17538 -412Q17562 -454 17592 -479Q17621 -504 17656 -504Q17684 -504 17701 -494Q17718 -485 17726 -465Q17724 -440 17710 -424Q17695 -408 17671 -408Q17652 -408 17637 -416Q17622 -425 17605 -441L17589 -457L17643 -451L17613 -448Q17591 -428 17570 -399Q17548 -370 17524 -332Q17501 -293 17474 -243ZM17342 0 17436 -438 17451 -409 17329 -412 17336 -451 17499 -503 17520 -493 17488 -329 17494 -319 17473 -223Q17461 -168 17450 -112Q17440 -56 17429 0L17363 8ZM17883 12Q17836 12 17798 -9Q17761 -30 17740 -72Q17719 -115 17719 -179Q17719 -243 17742 -302Q17765 -361 17804 -406Q17843 -452 17892 -478Q17942 -504 17995 -504Q18048 -504 18076 -478Q18104 -453 18104 -408Q18104 -380 18088 -350Q18073 -320 18035 -290Q17997 -261 17932 -232Q17868 -204 17770 -179L17769 -218Q17864 -241 17921 -272Q17978 -304 18004 -338Q18029 -371 18029 -401Q18029 -427 18016 -442Q18002 -457 17976 -457Q17949 -457 17918 -436Q17887 -414 17860 -378Q17832 -341 17814 -294Q17797 -248 17797 -197Q17797 -124 17828 -91Q17859 -58 17907 -58Q17940 -58 17965 -70Q17990 -81 18009 -99Q18028 -117 18044 -137L18073 -114Q18057 -88 18038 -65Q18018 -42 17994 -24Q17969 -7 17942 2Q17915 12 17883 12ZM18296 1Q18295 -76 18291 -145Q18287 -214 18282 -274Q18276 -334 18270 -380Q18266 -412 18260 -423Q18253 -434 18240 -434Q18226 -434 18212 -418Q18197 -401 18172 -361L18140 -381Q18171 -443 18202 -474Q18233 -504 18272 -504Q18308 -504 18326 -482Q18345 -460 18352 -413Q18358 -373 18362 -316Q18365 -259 18366 -192Q18368 -126 18366 -58L18369 -59L18393 -106Q18412 -129 18430 -154Q18447 -179 18464 -206Q18481 -232 18498 -260Q18514 -288 18530 -319Q18538 -335 18544 -352Q18550 -368 18555 -385L18551 -328L18541 -369Q18534 -383 18530 -398Q18525 -414 18525 -431Q18525 -468 18542 -486Q18559 -504 18587 -504Q18602 -504 18612 -501Q18622 -498 18627 -494Q18629 -489 18630 -482Q18631 -474 18631 -462Q18631 -443 18626 -421Q18621 -399 18608 -370Q18596 -340 18574 -300Q18557 -268 18534 -231Q18510 -194 18481 -154Q18452 -115 18419 -75Q18386 -35 18351 4L18305 9ZM18714 -58Q18714 -75 18717 -95Q18720 -115 18727 -146L18791 -440L18808 -409L18684 -412L18691 -451L18862 -503L18884 -493L18814 -160Q18808 -134 18804 -114Q18801 -95 18801 -84Q18801 -71 18808 -64Q18816 -56 18827 -56Q18846 -56 18866 -74Q18886 -91 18916 -136L18949 -115Q18928 -80 18904 -51Q18879 -22 18850 -5Q18821 12 18786 12Q18754 12 18734 -6Q18714 -24 18714 -58ZM18877 -621Q18853 -621 18838 -636Q18822 -652 18822 -676Q18822 -702 18840 -722Q18858 -743 18885 -743Q18909 -743 18924 -728Q18940 -712 18940 -688Q18940 -662 18922 -642Q18904 -621 18877 -621ZM19122 1Q19121 -76 19117 -145Q19113 -214 19108 -274Q19102 -334 19096 -380Q19092 -412 19086 -423Q19079 -434 19066 -434Q19052 -434 19038 -418Q19023 -401 18998 -361L18966 -381Q18997 -443 19028 -474Q19059 -504 19098 -504Q19134 -504 19152 -482Q19171 -460 19178 -413Q19184 -373 19188 -316Q19191 -259 19192 -192Q19194 -126 19192 -58L19195 -59L19219 -106Q19238 -129 19256 -154Q19273 -179 19290 -206Q19307 -232 19324 -260Q19340 -288 19356 -319Q19364 -335 19370 -352Q19376 -368 19381 -385L19377 -328L19367 -369Q19360 -383 19356 -398Q19351 -414 19351 -431Q19351 -468 19368 -486Q19385 -504 19413 -504Q19428 -504 19438 -501Q19448 -498 19453 -494Q19455 -489 19456 -482Q19457 -474 19457 -462Q19457 -443 19452 -421Q19447 -399 19434 -370Q19422 -340 19400 -300Q19383 -268 19360 -231Q19336 -194 19307 -154Q19278 -115 19245 -75Q19212 -35 19177 4L19131 9ZM19662 12Q19615 12 19578 -9Q19540 -30 19519 -72Q19498 -115 19498 -179Q19498 -243 19521 -302Q19544 -361 19583 -406Q19622 -452 19672 -478Q19721 -504 19774 -504Q19827 -504 19855 -478Q19883 -453 19883 -408Q19883 -380 19868 -350Q19852 -320 19814 -290Q19776 -261 19712 -232Q19647 -204 19549 -179L19548 -218Q19643 -241 19700 -272Q19757 -304 19782 -338Q19808 -371 19808 -401Q19808 -427 19794 -442Q19781 -457 19755 -457Q19728 -457 19697 -436Q19666 -414 19638 -378Q19611 -341 19594 -294Q19576 -248 19576 -197Q19576 -124 19607 -91Q19638 -58 19686 -58Q19719 -58 19744 -70Q19769 -81 19788 -99Q19807 -117 19823 -137L19852 -114Q19836 -88 19816 -65Q19797 -42 19772 -24Q19748 -7 19721 2Q19694 12 19662 12ZM20057 12Q20031 12 20012 2Q19993 -7 19982 -26Q19972 -44 19972 -70Q19972 -93 19978 -124Q19985 -155 19991 -181L20050 -442L20068 -411L19946 -414L19953 -452L20126 -503L20147 -493L20078 -197Q20074 -179 20070 -162Q20067 -146 20065 -131Q20063 -116 20063 -104Q20063 -82 20074 -71Q20085 -60 20106 -60Q20131 -60 20156 -73Q20181 -86 20213 -113Q20245 -140 20289 -182L20293 -135H20273Q20235 -89 20200 -56Q20165 -23 20130 -6Q20096 12 20057 12ZM20323 12Q20290 12 20272 -4Q20254 -20 20254 -52Q20254 -69 20258 -88Q20261 -108 20267 -132H20262L20296 -291Q20307 -340 20316 -390Q20326 -439 20335 -488L20399 -502L20422 -493L20350 -156Q20345 -133 20342 -113Q20338 -93 20338 -81Q20338 -70 20344 -63Q20351 -56 20363 -56Q20382 -56 20402 -73Q20422 -90 20452 -132L20485 -111Q20463 -77 20438 -49Q20414 -21 20386 -4Q20357 12 20323 12ZM20861 12Q20833 12 20809 0Q20785 -12 20770 -40Q20756 -67 20756 -113Q20756 -169 20776 -225Q20796 -281 20829 -331Q20862 -381 20904 -420Q20945 -459 20990 -482Q21035 -504 21077 -504Q21101 -504 21117 -494Q21133 -485 21146 -468Q21160 -450 21175 -425L21142 -397Q21123 -418 21100 -430Q21077 -443 21049 -443Q21025 -443 21002 -432Q20979 -421 20958 -402Q20936 -384 20917 -359Q20896 -333 20880 -300Q20863 -266 20854 -228Q20844 -190 20844 -151Q20844 -104 20858 -81Q20872 -58 20900 -58Q20921 -58 20945 -70Q20969 -82 21002 -113Q21035 -144 21082 -200L21084 -141H21063Q21031 -94 20998 -60Q20964 -25 20930 -6Q20896 12 20861 12ZM21108 12Q21076 12 21058 -4Q21041 -21 21041 -59Q21041 -74 21043 -88Q21045 -102 21048 -115Q21051 -128 21053 -140L21046 -143L21117 -458L21128 -461L21183 -519L21214 -515L21131 -152Q21125 -127 21122 -111Q21119 -95 21119 -84Q21119 -71 21126 -64Q21133 -56 21145 -56Q21165 -56 21186 -74Q21208 -93 21237 -136L21268 -115Q21248 -78 21222 -50Q21197 -21 21168 -4Q21140 12 21108 12ZM21103 -565 21068 -546Q21052 -570 21036 -591Q21021 -612 21006 -633Q20991 -654 20975 -677Q20962 -696 20956 -706Q20950 -717 20950 -731Q20950 -748 20962 -759Q20973 -770 20991 -770Q21013 -770 21025 -757Q21037 -744 21046 -720Q21057 -693 21066 -668Q21075 -643 21084 -618Q21093 -592 21103 -565ZM21707 12Q21660 12 21623 -10Q21586 -31 21566 -74Q21545 -116 21545 -179Q21545 -245 21568 -304Q21592 -363 21630 -408Q21669 -453 21717 -478Q21765 -504 21813 -504Q21850 -504 21874 -494Q21899 -485 21914 -470Q21928 -455 21933 -436Q21930 -417 21917 -404Q21904 -392 21883 -392Q21865 -392 21850 -404Q21834 -415 21818 -434L21778 -484H21830V-467H21799Q21770 -459 21740 -434Q21709 -410 21684 -372Q21659 -334 21644 -288Q21628 -242 21628 -193Q21628 -124 21659 -91Q21690 -58 21738 -58Q21768 -58 21791 -70Q21814 -81 21833 -99Q21852 -117 21868 -137L21897 -114Q21882 -87 21862 -64Q21841 -41 21816 -24Q21792 -7 21764 2Q21737 12 21707 12ZM21994 8 21973 0 22072 -479Q22083 -532 22092 -582Q22102 -631 22111 -683L22134 -648L22005 -660L22012 -698L22180 -740L22205 -731L22125 -353L22127 -344L22102 -221Q22095 -185 22088 -148Q22080 -111 22074 -74Q22067 -37 22060 0ZM22331 12Q22298 12 22280 -4Q22262 -21 22262 -47Q22262 -66 22266 -86Q22271 -106 22278 -134L22317 -298Q22323 -323 22328 -346Q22333 -370 22333 -388Q22333 -411 22322 -422Q22312 -433 22292 -433Q22269 -433 22244 -420Q22219 -408 22187 -382Q22155 -356 22113 -316V-366H22135Q22166 -406 22199 -437Q22232 -468 22268 -486Q22303 -504 22339 -504Q22381 -504 22402 -483Q22424 -462 22424 -424Q22424 -403 22418 -377Q22413 -351 22407 -327L22365 -150Q22359 -127 22354 -110Q22350 -92 22350 -81Q22350 -70 22356 -63Q22362 -56 22374 -56Q22392 -56 22414 -74Q22435 -91 22463 -132L22495 -111Q22476 -78 22450 -50Q22425 -22 22395 -5Q22365 12 22331 12ZM22713 12Q22666 12 22628 -9Q22591 -30 22570 -72Q22549 -115 22549 -179Q22549 -243 22572 -302Q22595 -361 22634 -406Q22673 -452 22722 -478Q22772 -504 22825 -504Q22878 -504 22906 -478Q22934 -453 22934 -408Q22934 -380 22918 -350Q22903 -320 22865 -290Q22827 -261 22762 -232Q22698 -204 22600 -179L22599 -218Q22694 -241 22751 -272Q22808 -304 22834 -338Q22859 -371 22859 -401Q22859 -427 22846 -442Q22832 -457 22806 -457Q22779 -457 22748 -436Q22717 -414 22690 -378Q22662 -341 22644 -294Q22627 -248 22627 -197Q22627 -124 22658 -91Q22689 -58 22737 -58Q22770 -58 22795 -70Q22820 -81 22839 -99Q22858 -117 22874 -137L22903 -114Q22887 -88 22868 -65Q22848 -42 22824 -24Q22799 -7 22772 2Q22745 12 22713 12ZM23153 12Q23106 12 23069 -10Q23032 -31 23012 -74Q22991 -116 22991 -179Q22991 -245 23014 -304Q23038 -363 23076 -408Q23115 -453 23163 -478Q23211 -504 23259 -504Q23296 -504 23320 -494Q23345 -485 23360 -470Q23374 -455 23379 -436Q23376 -417 23363 -404Q23350 -392 23329 -392Q23311 -392 23296 -404Q23280 -415 23264 -434L23224 -484H23276V-467H23245Q23216 -459 23186 -434Q23155 -410 23130 -372Q23105 -334 23090 -288Q23074 -242 23074 -193Q23074 -124 23105 -91Q23136 -58 23184 -58Q23214 -58 23237 -70Q23260 -81 23279 -99Q23298 -117 23314 -137L23343 -114Q23328 -87 23308 -64Q23287 -41 23262 -24Q23238 -7 23210 2Q23183 12 23153 12ZM23522 12Q23494 12 23470 0Q23446 -12 23432 -40Q23417 -67 23417 -113Q23417 -169 23437 -225Q23457 -281 23490 -331Q23523 -381 23564 -420Q23606 -459 23651 -482Q23696 -504 23738 -504Q23762 -504 23778 -494Q23794 -485 23808 -468Q23821 -450 23836 -425L23803 -397Q23784 -418 23761 -430Q23738 -443 23710 -443Q23686 -443 23663 -432Q23640 -421 23618 -402Q23597 -384 23578 -359Q23557 -333 23540 -300Q23524 -266 23514 -228Q23505 -190 23505 -151Q23505 -104 23519 -81Q23533 -58 23561 -58Q23582 -58 23606 -70Q23630 -82 23663 -113Q23696 -144 23743 -200L23745 -141H23724Q23692 -94 23658 -60Q23625 -25 23591 -6Q23557 12 23522 12ZM23769 12Q23737 12 23720 -4Q23702 -21 23702 -59Q23702 -74 23704 -88Q23706 -102 23709 -115Q23712 -128 23714 -140L23707 -143L23778 -458L23789 -461L23844 -519L23875 -515L23792 -152Q23786 -127 23783 -111Q23780 -95 23780 -84Q23780 -71 23787 -64Q23794 -56 23806 -56Q23826 -56 23848 -74Q23869 -93 23898 -136L23929 -115Q23909 -78 23884 -50Q23858 -21 23830 -4Q23801 12 23769 12ZM24079 239Q24024 239 23983 224Q23942 210 23919 184Q23896 158 23896 123Q23896 90 23917 61Q23938 32 23978 10Q24018 -13 24072 -28L24086 -18Q24029 12 24003 38Q23977 63 23977 99Q23977 139 24014 164Q24050 189 24113 189Q24162 189 24202 176Q24241 163 24264 138Q24286 112 24286 78Q24286 59 24276 44Q24267 29 24243 18Q24219 7 24175 2L24075 -9Q24069 -10 24062 -11Q24056 -12 24048 -13V-28Q24012 -37 23996 -55Q23980 -73 23980 -94Q23980 -124 24004 -146Q24029 -168 24071 -184V-209L24102 -198Q24075 -173 24068 -157Q24061 -141 24061 -125Q24061 -111 24072 -98Q24083 -85 24113 -81L24219 -67Q24266 -61 24296 -46Q24327 -31 24342 -8Q24357 14 24357 45Q24357 88 24334 124Q24312 160 24272 186Q24233 211 24184 225Q24134 239 24079 239ZM24154 -168Q24109 -168 24076 -184Q24042 -201 24024 -232Q24006 -262 24006 -306Q24006 -347 24020 -382Q24035 -418 24061 -446Q24087 -473 24122 -488Q24157 -504 24197 -504Q24235 -504 24263 -490Q24291 -476 24308 -450Q24324 -425 24326 -390H24336Q24342 -437 24355 -464Q24368 -491 24386 -502Q24404 -514 24426 -514Q24435 -514 24443 -512Q24451 -511 24455 -509Q24458 -504 24460 -496Q24463 -488 24463 -479Q24463 -446 24438 -428Q24412 -410 24353 -399L24374 -439Q24370 -421 24366 -404Q24361 -388 24356 -372Q24351 -355 24345 -336Q24336 -301 24320 -270Q24303 -240 24280 -217Q24256 -194 24224 -181Q24193 -168 24154 -168ZM24168 -206Q24190 -206 24208 -216Q24227 -227 24240 -248Q24253 -269 24260 -299Q24266 -329 24266 -368Q24266 -414 24244 -440Q24223 -466 24192 -466Q24167 -466 24148 -454Q24129 -443 24116 -422Q24104 -401 24098 -373Q24091 -345 24091 -311Q24091 -277 24100 -254Q24109 -230 24126 -218Q24143 -206 24168 -206ZM24627 12Q24580 12 24542 -9Q24505 -30 24484 -72Q24463 -115 24463 -179Q24463 -243 24486 -302Q24509 -361 24548 -406Q24587 -452 24636 -478Q24686 -504 24739 -504Q24792 -504 24820 -478Q24848 -453 24848 -408Q24848 -380 24832 -350Q24817 -320 24779 -290Q24741 -261 24676 -232Q24612 -204 24514 -179L24513 -218Q24608 -241 24665 -272Q24722 -304 24748 -338Q24773 -371 24773 -401Q24773 -427 24760 -442Q24746 -457 24720 -457Q24693 -457 24662 -436Q24631 -414 24604 -378Q24576 -341 24558 -294Q24541 -248 24541 -197Q24541 -124 24572 -91Q24603 -58 24651 -58Q24684 -58 24709 -70Q24734 -81 24753 -99Q24772 -117 24788 -137L24817 -114Q24801 -88 24782 -65Q24762 -42 24738 -24Q24713 -7 24686 2Q24659 12 24627 12ZM24943 8 24922 0 25016 -438 25031 -409 24909 -412 24916 -451 25077 -503 25099 -493 25078 -360 25082 -359 25053 -223Q25041 -168 25030 -112Q25020 -56 25009 0ZM25225 8 25204 0 25270 -312Q25274 -332 25278 -352Q25282 -371 25282 -387Q25282 -411 25272 -422Q25262 -433 25242 -433Q25220 -433 25195 -421Q25170 -409 25139 -384Q25108 -358 25068 -320V-366H25084Q25115 -406 25148 -437Q25182 -468 25217 -486Q25252 -504 25288 -504Q25327 -504 25348 -483Q25368 -462 25368 -422Q25368 -403 25364 -381Q25361 -359 25358 -343L25361 -339L25334 -215Q25322 -162 25311 -108Q25300 -54 25289 0ZM25556 12Q25523 12 25505 -4Q25487 -21 25487 -47Q25487 -66 25492 -86Q25496 -106 25503 -134L25542 -298Q25548 -323 25553 -346Q25558 -370 25558 -388Q25558 -411 25548 -422Q25538 -433 25518 -433Q25496 -433 25472 -420Q25448 -408 25418 -382Q25387 -356 25345 -316V-367H25365Q25396 -406 25428 -437Q25461 -468 25496 -486Q25530 -504 25566 -504Q25607 -504 25628 -483Q25649 -462 25649 -424Q25649 -403 25644 -377Q25638 -351 25632 -327L25590 -150Q25584 -127 25580 -110Q25575 -92 25575 -81Q25575 -70 25582 -63Q25588 -56 25599 -56Q25618 -56 25638 -73Q25658 -90 25688 -132L25720 -111Q25699 -78 25674 -50Q25650 -22 25620 -5Q25591 12 25556 12ZM25835 11Q25807 11 25790 -6Q25774 -22 25774 -47Q25774 -68 25784 -85Q25794 -102 25810 -112Q25827 -122 25849 -122Q25877 -122 25893 -105Q25909 -88 25909 -65Q25909 -44 25900 -27Q25890 -10 25873 0Q25856 11 25835 11Z' };

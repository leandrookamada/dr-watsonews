// Arte da Baker Street em pixels: a rua, a casa 221B e as portas. SVG sai daqui por `node scripts/marca.mjs`.
// Cada letra é uma cor com dois valores, [dia, noite]. À noite as janelas `J` e os lampiões acendem; as `j` ficam apagadas.

export const CORES_RUA = {
  K: ['#1b1a17', '#0b0a09'], // ferro e contorno
  T: ['#b07a63', '#3d2b27'], t: ['#9c6853', '#33231f'], // tijolo e junta
  E: ['#e9e0cc', '#59534a'], e: ['#cfc6b4', '#454039'], // pedra e sombra da pedra
  F: ['#fbf8f1', '#8d8677'], // caixilho
  J: ['#7f979d', '#eebb55'], i: ['#a8bcbf', '#ffdc8a'], // vidro que acende e brilho
  j: ['#7f979d', '#20242a'], l: ['#a8bcbf', '#2c3138'], // vidro que fica apagado e brilho
  C: ['#b9b0a0', '#2c2926'], c: ['#a0978a', '#211f1c'], // calçada e junta
  Z: ['#fbf8f1', '#ffe9ad'], // chama do lampião
  O: ['#d3a13c', '#d3a13c'], // latão: aldrava, número e maçaneta
  A: ['#eebb55', '#eebb55'], a: ['#ffdc8a', '#ffdc8a'], p: ['#c08a35', '#c08a35'], // porta aberta: luz, brilho e piso
};
// Cor da porta: [folha, almofada]. Uma por categoria de guia.
export const PORTAS = { vinho: ['#8c1d18', '#6b1512'], petroleo: ['#24545a', '#193d42'], latao: ['#a8791f', '#835d15'], grafite: ['#3b362f', '#28241f'] };

const CASA = 48, ANDAR = 40, TERREO = 48, CALCADA = 12;
export const ALTURA_RUA = ANDAR + 4 + TERREO + CALCADA;
export const LARGURA_CASA = CASA, LARGURA_PORTA = 24, ALTURA_PORTA = 48;

const tela = (w, h) => Array.from({ length: h }, () => Array(w).fill('.'));
const ret = (g, x, y, w, h, c) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (g[j]?.[i] !== undefined) g[j][i] = c; };
const colar = (g, px, x, y) => px.forEach((l, j) => [...l].forEach((p, i) => { if (p !== '.' && g[y + j]?.[x + i] !== undefined) g[y + j][x + i] = p; }));

const N221B = ['OO.OO..O.OO.', '.O..O.OO.O.O', 'OO.OO..O.OO.', 'O..O...O.O.O', 'OO.OO..O.OO.'];

// 24 × 48: moldura de pedra, bandeira em leque, folha de 14 px e degrau. D e d são a folha e a almofada.
export function porta({ aberta = false, numero = false } = {}) {
  const g = tela(LARGURA_PORTA, ALTURA_PORTA);
  ret(g, 1, 0, 22, 2, 'E'); ret(g, 1, 2, 22, 1, 'e'); // cornija
  ret(g, 2, 3, 20, 43, 'E'); ret(g, 2, 3, 1, 43, 'e'); ret(g, 21, 3, 1, 43, 'e');
  ret(g, 4, 5, 16, 41, 'K');
  if (numero) { ret(g, 5, 6, 14, 7, 'K'); colar(g, N221B, 6, 7); }
  else {
    ret(g, 5, 6, 14, 7, 'J'); // bandeira em leque
    colar(g, ['KK..........KK', 'K............K'], 5, 6);
    colar(g, ['......FF......', '.F....FF....F.', '..F...FF...F..', '...F..FF..F...', '....F.FF.F....', '.....FFFF.....', '....FFFFFF....'], 5, 6);
  }
  if (aberta) {
    ret(g, 5, 14, 14, 32, 'A'); ret(g, 11, 14, 7, 26, 'a'); ret(g, 5, 40, 14, 6, 'p');
    ret(g, 5, 14, 4, 32, 'D'); ret(g, 6, 17, 2, 11, 'd'); ret(g, 6, 31, 2, 11, 'd'); ret(g, 9, 14, 1, 32, 'K');
  } else {
    ret(g, 5, 14, 14, 32, 'D');
    for (const x of [6, 13]) { ret(g, x, 16, 5, 11, 'd'); ret(g, x, 32, 5, 11, 'd'); }
    ret(g, 11, 20, 2, 2, 'O'); ret(g, 11, 23, 2, 1, 'O'); ret(g, 9, 29, 6, 1, 'K'); ret(g, 17, 30, 1, 2, 'O');
  }
  ret(g, 1, 46, 22, 1, 'E'); ret(g, 0, 47, 24, 1, 'e'); // degrau
  return g;
}

function janela(g, x, y, h, acesa) {
  const [v, b] = acesa ? ['J', 'i'] : ['j', 'l'];
  ret(g, x - 2, y - 4, 18, 3, 'E'); ret(g, x - 2, y - 1, 18, 1, 'e');
  ret(g, x, y, 14, h, 'K'); ret(g, x + 1, y + 1, 12, h - 2, 'F'); ret(g, x + 2, y + 2, 10, h - 4, v);
  ret(g, x + 2, y + 2, 4, 3, b);
  ret(g, x + 6, y + 1, 2, h - 2, 'F'); ret(g, x + 1, y + Math.floor(h / 2), 12, 1, 'F');
  ret(g, x - 2, y + h, 18, 2, 'E'); ret(g, x - 2, y + h + 1, 18, 1, 'e');
}

function casa(g, x0, { folha, luzes = [1, 0, 1], espelhada = false, numero = false }) {
  ret(g, x0, 0, CASA, ANDAR, 'T');
  for (let y = 3; y < ANDAR; y += 4) for (let x = (y % 8 === 3 ? 1 : 5); x < CASA; x += 8) ret(g, x0 + x, y, 4, 1, 't'); // tijolos
  janela(g, x0 + 7, 8, 24, luzes[0]); janela(g, x0 + 27, 8, 24, luzes[1]);
  ret(g, x0, ANDAR, CASA, 3, 'E'); ret(g, x0, ANDAR + 3, CASA, 1, 'e');
  const y = ANDAR + 4;
  ret(g, x0, y, CASA, TERREO, 'E');
  for (let j = 5; j < TERREO; j += 6) ret(g, x0, y + j, CASA, 1, 'e');
  const [xp, xj] = espelhada ? [21, 4] : [3, 30];
  janela(g, x0 + xj, y + 10, 24, luzes[2]);
  const px = porta({ numero }).map(l => l.map(p => p === 'D' ? folha[0] : p === 'd' ? folha[1] : p));
  colar(g, px, x0 + xp, y);
  for (let i = 0; i < 6; i++) ret(g, x0 + xj - 1 + i * 3, y + 35, 1, 13, 'K'); // grade
  ret(g, x0 + xj - 2, y + 37, 18, 1, 'K'); ret(g, x0 + xj - 2, y + 45, 18, 1, 'K');
  ret(g, x0 + CASA - 1, 0, 1, y + TERREO, 'e');
}
function calcada(g) {
  const y = ALTURA_RUA - CALCADA;
  ret(g, 0, y, g[0].length, CALCADA, 'C'); ret(g, 0, y, g[0].length, 1, 'c'); ret(g, 0, ALTURA_RUA - 2, g[0].length, 2, 'c');
  for (let x = 10; x < g[0].length; x += 24) ret(g, x, y, 1, CALCADA - 2, 'c');
}
const LAMPIAO = ['...K...', '..KKK..', '.KKKKK.', 'KZZZZZK', 'KZZZZZK', 'KZZZZZK', '.KZZZK.', '.KZZZK.', '..KKK..', '...K...', '.KKKKK.'];
function lampiao(g, x) {
  colar(g, LAMPIAO, x, 46);
  ret(g, x + 3, 57, 1, 38, 'K'); ret(g, x + 2, 78, 3, 17, 'K'); ret(g, x + 1, 95, 5, 2, 'K');
}

// Quatro casas que se repetem para os lados. As letras 1 a 8 são as folhas das portas.
export function rua() {
  const g = tela(CASA * 4, ALTURA_RUA);
  casa(g, 0, { folha: ['1', '2'], luzes: [1, 0, 1] });
  casa(g, CASA, { folha: ['3', '4'], luzes: [0, 1, 0] });
  casa(g, CASA * 2, { folha: ['5', '6'], luzes: [1, 1, 0] });
  casa(g, CASA * 3, { folha: ['7', '8'], luzes: [0, 0, 1] });
  calcada(g);
  lampiao(g, CASA * 2 - 4);
  return g;
}
export function casa221b() {
  const g = tela(CASA, ALTURA_RUA);
  casa(g, 0, { folha: ['7', '8'], luzes: [1, 1, 1], espelhada: true, numero: true });
  calcada(g);
  return g;
}
export const corRua = (noite, folha) => {
  const m = Object.fromEntries(Object.entries(CORES_RUA).map(([p, c]) => [p, c[+noite]]));
  Object.values(PORTAS).forEach(([a, b], i) => { m[i * 2 + 1] = a; m[i * 2 + 2] = b; });
  if (folha) [m.D, m.d] = PORTAS[folha];
  return p => m[p];
};

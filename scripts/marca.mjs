// Gera os arquivos da marca (SVG, PNG, GIF, ICO e o guia) a partir de marca/sprites.mjs, marca/rua.mjs, marca/tokens.css e marca/guia.template.html.
// Uso: node scripts/marca.mjs   |   node scripts/marca.mjs --check (só valida os sprites e o contraste dos tokens)
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateSync } from 'node:zlib';
import assert from 'node:assert/strict';
import { ALTURA_PORTA, ALTURA_RUA, LARGURA_CASA, LARGURA_PORTA, PORTAS, casa221b, corRua, porta, rua } from '../marca/rua.mjs';
import { ANIMACOES, CAMADAS, CENA, CORES, LEMA, PALAVRA, POSES } from '../marca/sprites.mjs';

const MARCA = fileURLToPath(new URL('../marca', import.meta.url));
const TINTA = CORES.K, PAPEL = '#f6f1e7', TINTA_ESCURO = '#ece6d9', PAPEL_ESCURO = '#171614', VINHO = '#8c1d18', VINHO_ESCURO = '#e0645c';
const L = 32;

// ---------- Composição ----------
export function compor(camadas, altura = 32, largura = L) {
  const g = Array.from({ length: altura }, () => Array(largura).fill('.'));
  for (const c of camadas) {
    const [nome, dx = 0, dy = 0, invertida] = Array.isArray(c) ? c : [c];
    const { x, y, espelho, px } = CAMADAS[nome];
    px.forEach((linha, j) => {
      let s = espelho ? linha + [...linha].reverse().join('') : linha;
      if (invertida) s = [...s].reverse().join('');
      [...s].forEach((p, i) => { if (p !== '.' && g[y + dy + j]?.[x + dx + i]) g[y + dy + j][x + dx + i] = p; });
    });
  }
  return g;
}

// No modo escuro o contorno que toca o fundo vira claro (X); o traço de dentro (olhos, boca) continua escuro.
function contornoClaro(g) {
  const A = g.length, La = g[0].length, fora = g.map(l => l.map(() => false)), fila = [];
  const entrar = (i, j) => { if (i >= 0 && j >= 0 && i < La && j < A && g[j][i] === '.' && !fora[j][i]) { fora[j][i] = true; fila.push([i, j]); } };
  for (let i = 0; i < La; i++) { entrar(i, 0); entrar(i, A - 1); }
  for (let j = 0; j < A; j++) { entrar(0, j); entrar(La - 1, j); }
  while (fila.length) { const [i, j] = fila.pop(); entrar(i + 1, j); entrar(i - 1, j); entrar(i, j + 1); entrar(i, j - 1); }
  const borda = (i, j) => i < 0 || j < 0 || i >= La || fora[j]?.[i];
  return g.map((l, j) => l.map((p, i) => p === 'K' && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => borda(i + a, j + b)) ? 'X' : p));
}
// Uma cor: escuro vira tinta, claro vira vazio. A fita do chapéu abre um vão para não sumir.
const mono = g => g.map((l, j) => l.map(p => 'KHhMmtC'.includes(p) || (p === 'R' && j > 20) ? 'K' : '.'));
const TEMA = { claro: g => g, escuro: contornoClaro, mono };
const cor = p => p === 'X' ? TINTA_ESCURO : CORES[p];

// ---------- SVG ----------
// Junta os pixels de cada cor em retângulos, para um caminho por cor.
function caminhos(g, x0 = 0, y0 = 0, k = 1, cores = cor) {
  const porCor = {}, feito = g.map(l => l.map(() => false)), n = v => +(v).toFixed(3);
  g.forEach((l, j) => l.forEach((p, i) => {
    if (p === '.' || feito[j][i]) return;
    let w = 1, h = 1;
    while (l[i + w] === p && !feito[j][i + w]) w++;
    while (g[j + h] && g[j + h].slice(i, i + w).every((q, a) => q === p && !feito[j + h][i + a])) h++;
    for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) feito[j + b][i + a] = true;
    (porCor[p] ||= []).push(`M${n(x0 + i * k)} ${n(y0 + j * k)}h${n(w * k)}v${n(h * k)}h${n(-w * k)}z`);
  }));
  return Object.entries(porCor).map(([p, d]) => `<path fill="${cores(p)}" d="${d.join('')}"/>`).join('');
}
const svg = (w, h, titulo, dentro) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * 4}" height="${h * 4}" role="img" aria-label="${titulo}"><title>${titulo}</title>${dentro}</svg>\n`;
const pixels = d => `<g shape-rendering="crispEdges">${d}</g>`;

function svgAnimado(id, tema, titulo) {
  const { altura, quadros, repouso, vezes } = ANIMACOES[id];
  const total = quadros.reduce((s, f) => s + f.ms, 0);
  const unicos = new Map(); let t = 0;
  quadros.forEach((f, i) => {
    const g = TEMA[tema](compor(f.camadas, altura)), chave = g.map(l => l.join('')).join('\n');
    if (!unicos.has(chave)) unicos.set(chave, { g, tempos: [], repouso: false });
    const u = unicos.get(chave); u.tempos.push([t, t += f.ms]); if (i === repouso) u.repouso = true;
  });
  // Pixel igual em todos os quadros sai uma vez só, na base.
  const gs = [...unicos.values()], ref = gs[0].g;
  const fixo = ref.map((l, j) => l.map((p, i) => gs.every(u => u.g[j][i] === p)));
  const parte = (g, f) => g.map((l, j) => l.map((p, i) => fixo[j][i] === f ? p : '.'));
  const pc = ms => +(ms / total * 100).toFixed(3) + '%';
  let css = 'g g{visibility:hidden}';
  const grupos = gs.map((u, i) => {
    const kf = [];
    for (const [a, b] of u.tempos) kf.push(`${pc(a)}{visibility:visible}`, `${pc(b)}{visibility:${b === total && vezes ? 'visible' : 'hidden'}}`);
    if (u.tempos[0][0] > 0) kf.unshift('0%{visibility:hidden}');
    css += `@keyframes q${i}{${kf.join('')}}.q${i}{animation:q${i} ${total}ms step-end ${vezes ? '1 both' : 'infinite'}}`;
    return `<g class="q${i}${u.repouso ? ' r' : ''}">${caminhos(parte(u.g, false))}</g>`;
  });
  css += '@media(prefers-reduced-motion:reduce){g g[class]{animation:none}g .r{visibility:visible}}';
  return svg(L, altura, titulo, `<style>${css}</style>${pixels(caminhos(parte(ref, true)) + grupos.join(''))}`);
}

// Logotipo: 1u = 1 pixel do personagem. Maiúscula de 12u; o ponto do "Dr." é um quadrado de 3u.
const MAI = 12, k = MAI / 1000, LARG = PALAVRA.largura * k;
function palavra(x, base, tinta, destaque) {
  return `<path fill="${tinta}" transform="translate(${+x.toFixed(2)} ${base - MAI}) scale(${k})" d="${PALAVRA.d}"/><path fill="${destaque}" shape-rendering="crispEdges" d="M${+(x + PALAVRA.pontoX * k).toFixed(2)} ${base - 3}h3v3h-3z"/>`;
}
const tintas = { claro: [TINTA, VINHO], escuro: [TINTA_ESCURO, VINHO_ESCURO], mono: [TINTA, TINTA], negativo: [PAPEL, PAPEL] };
function logotipo(forma, tema) {
  const [t, d] = tintas[tema], w = Math.ceil(LARG);
  if (forma === 'palavra') return svg(w, 14, 'Dr. Watsonews', palavra(0, 13, t, d));
  const simb = pixels(caminhos(TEMA[tema](compor(POSES.simbolo))));
  if (forma === 'horizontal') return svg(w + 38, 32, 'Dr. Watsonews', simb + palavra(38, 22, t, d));
  return svg(w, 50, 'Dr. Watsonews', `<g transform="translate(${(w - 32) / 2} 0)">${simb}</g>` + palavra(0, 49, t, d));
}

// Imagem de compartilhamento, 1200 × 630: nome, lema e o elenco a 11 px por pixel, sobre uma faixa vinho.
function compartilhar() {
  const maiuscula = 84, e = maiuscula / 1000, corpo = 31 / 1000, busto = 11 * L, x0 = (1200 - busto * 3) / 2;
  const nx = (1200 - PALAVRA.largura * e) / 2, elenco = ['lestrade', 'simbolo', 'mycroft'];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" role="img" aria-label="Dr. Watsonews"><title>Dr. Watsonews</title><rect width="1200" height="630" fill="${PAPEL}"/><rect y="500" width="1200" height="130" fill="${VINHO}"/>`
    + `<path fill="${TINTA}" transform="translate(${nx.toFixed(1)} 62) scale(${e})" d="${PALAVRA.d}"/><path fill="${VINHO}" d="M${(nx + PALAVRA.pontoX * e).toFixed(1)} 124h22v22h-22z"/>`
    + `<path fill="#55514a" transform="translate(${((1200 - LEMA.largura * corpo) / 2).toFixed(1)} 206) scale(${corpo})" d="${LEMA.d}"/>`
    + pixels(elenco.map((p, i) => caminhos(compor(POSES[p]), x0 + i * busto, 630 - busto, 11)).join('')) + '</svg>\n';
}

// ---------- PNG, ICO e GIF ----------
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const CRC = Int32Array.from({ length: 256 }, (_, n) => { for (let i = 0; i < 8; i++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n; });
const crc = b => { let c = -1; for (const x of b) c = CRC[(c ^ x) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
// Com margem, o busto encosta na borda de baixo: o corte dos ombros não pode flutuar.
function png(g, escala, fundo, margem = 0) {
  const w = g[0].length * escala + margem * 2, h = g.length * escala + margem * 2, topo = margem * 2, raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const p = g[Math.floor((y - topo) / escala)]?.[Math.floor((x - margem) / escala)] ?? '.';
    const c = p !== '.' ? cor(p) : fundo;
    if (c) raw.set([...rgb(c), 255], y * (w * 4 + 1) + 1 + x * 4);
  }
  const bloco = (tipo, d) => { const c = Buffer.concat([Buffer.from(tipo), d]), o = Buffer.alloc(d.length + 12); o.writeUInt32BE(d.length); c.copy(o, 4); o.writeUInt32BE(crc(c), d.length + 8); return o; };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w); ihdr.writeUInt32BE(h, 4); ihdr.set([8, 6, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), bloco('IHDR', ihdr), bloco('IDAT', deflateSync(raw, { level: 9 })), bloco('IEND', Buffer.alloc(0))]);
}
function ico(imagens) {
  const cab = Buffer.alloc(6 + imagens.length * 16); cab.writeUInt16LE(1, 2); cab.writeUInt16LE(imagens.length, 4);
  let pos = cab.length;
  imagens.forEach(([tam, b], i) => { const o = 6 + i * 16; cab.set([tam, tam, 0, 0, 1, 0, 32, 0], o); cab.writeUInt32LE(b.length, o + 8); cab.writeUInt32LE(pos, o + 12); pos += b.length; });
  return Buffer.concat([cab, ...imagens.map(x => x[1])]);
}
function lzw(indices, bits) {
  const limpar = 1 << bits, fim = limpar + 1, saida = []; let acc = 0, n = 0, tam, dic, prox;
  const emitir = c => { acc |= c << n; n += tam; while (n >= 8) { saida.push(acc & 255); acc >>>= 8; n -= 8; } };
  const zerar = () => { dic = new Map(); prox = fim + 1; tam = bits + 1; };
  zerar(); emitir(limpar);
  let pre = indices[0];
  for (let i = 1; i < indices.length; i++) {
    const ch = pre * 256 + indices[i];
    if (dic.has(ch)) { pre = dic.get(ch); continue; }
    emitir(pre);
    if (prox === 4096) { emitir(limpar); zerar(); }
    else { if (prox === 1 << tam) tam++; dic.set(ch, prox++); }
    pre = indices[i];
  }
  emitir(pre); emitir(fim); if (n) saida.push(acc & 255);
  return saida;
}
function gif(id, tema, escala) {
  const { altura, quadros, vezes } = ANIMACOES[id], w = L * escala, h = altura * escala, u16 = v => [v & 255, v >> 8];
  const letras = ['.', 'X', ...Object.keys(CORES)], tabela = Array(32 * 3).fill(0);
  letras.forEach((p, i) => tabela.splice(i * 3, 3, ...rgb(p === '.' ? PAPEL : cor(p))));
  const o = [...Buffer.from('GIF89a'), ...u16(w), ...u16(h), 0xf4, 0, 0, ...tabela];
  if (!vezes) o.push(0x21, 0xff, 11, ...Buffer.from('NETSCAPE2.0'), 3, 1, 0, 0, 0);
  for (const f of quadros) {
    const g = TEMA[tema](compor(f.camadas, altura)), idx = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) idx.push(letras.indexOf(g[Math.floor(y / escala)][Math.floor(x / escala)]));
    o.push(0x21, 0xf9, 4, 0b1001, ...u16(Math.round(f.ms / 10)), 0, 0, 0x2c, 0, 0, 0, 0, ...u16(w), ...u16(h), 0, 5);
    const d = lzw(idx, 5);
    for (let i = 0; i < d.length; i += 255) { const b = d.slice(i, i + 255); o.push(b.length, ...b); }
    o.push(0);
  }
  return Buffer.from([...o, 0x3b]);
}

// ---------- Tokens ----------
export function lerTokens(css) {
  const bloco = sel => { const i = css.indexOf(sel + ' {'); assert.ok(i >= 0, `tokens.css sem ${sel}`); return Object.fromEntries([...css.slice(i, css.indexOf('}', i)).matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map(m => [m[1], m[2].toLowerCase()])); };
  const claro = bloco(':root');
  assert.deepEqual(bloco(':root:not([data-theme="light"])'), bloco(':root[data-theme="dark"]'), 'o escuro automático e o escolhido têm de ser iguais');
  return { claro, escuro: { ...claro, ...bloco(':root[data-theme="dark"]') }, noturno: { ...claro, ...bloco(':root[data-lab]:not([data-theme="light"])') } };
}
const lum = h => rgb(h).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
export const contraste = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
const TEXTO = ['tinta', 'tinta-2', 'destaque', 'v-confirmado', 'v-provavel', 'v-exagerado', 'v-nao-verificavel', 'v-bullshit'];
const FUNDOS = ['papel', 'cartao', 'realce'];

function conferir(tokens) {
  const erros = [], avisos = [];
  for (const [n, c] of Object.entries(CAMADAS)) {
    const lar = c.px[0].length;
    c.px.forEach((l, i) => { if (l.length !== lar) erros.push(`${n}, linha ${i}: ${l.length} em vez de ${lar}`); for (const p of l) if (p !== '.' && !CORES[p]) erros.push(`${n}: cor "${p}"`); });
  }
  for (const [m, t] of Object.entries(tokens)) for (const c of TEXTO) for (const f of FUNDOS) {
    const r = contraste(t[c], t[f]);
    if (r < 4.5) avisos.push(`contraste ${m}: --${c} sobre --${f} = ${r.toFixed(2)} (mínimo 4,5)`);
  }
  for (const [m, t] of Object.entries(tokens)) if (contraste(t['borda-controle'], t.papel) < 3) avisos.push(`contraste ${m}: --borda-controle sobre --papel (mínimo 3)`);
  return { erros, avisos };
}

// O jornal e os tokens têm de dizer a mesma coisa.
function divergencias(tokens) {
  const jornal = lerTokens(readFileSync(join(MARCA, '../jornal/template.html'), 'utf8'));
  return Object.entries(jornal).flatMap(([m, t]) => Object.entries(t).filter(([c, v]) => tokens[m][c] !== v).map(([c, v]) => `${m}: --${c} é ${v} no jornal e ${tokens[m][c]} em tokens.css`));
}

const tokens = lerTokens(readFileSync(join(MARCA, 'tokens.css'), 'utf8'));
const { erros: errosArte, avisos } = conferir(tokens), erros = [...errosArte, ...divergencias(tokens)];
avisos.forEach(a => console.warn('AVISO ' + a));
if (erros.length) { console.error(erros.join('\n')); process.exit(1); }
if (process.argv.includes('--check')) { console.log('marca ok'); process.exit(0); }

const arquivos = {};
const gravar = (nome, dado) => { const f = join(MARCA, nome); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, dado); arquivos[nome] = dado; };
for (const p of ['logo', 'personagem', 'icones', 'rua']) rmSync(join(MARCA, p), { recursive: true, force: true });
const suf = t => t === 'claro' ? '' : '-' + t;

for (const t of ['claro', 'escuro', 'mono']) {
  gravar(`logo/simbolo${suf(t)}.svg`, svg(L, 32, 'Dr. Watsonews', pixels(caminhos(TEMA[t](compor(POSES.simbolo))))));
  for (const f of ['horizontal', 'empilhado', 'palavra']) gravar(`logo/${f}${suf(t)}.svg`, logotipo(f, t));
}
gravar('logo/palavra-negativo.svg', logotipo('palavra', 'negativo'));
const NOMES = { investigando: 'Dr. Watson examina com a lupa', lendo: 'Dr. Watson lê o jornal', cumprimento: 'Dr. Watson tira o chapéu', corpo: 'Dr. Watson de corpo inteiro', lestrade: 'Lestrade consulta o bloco de notas', mycroft: 'Mycroft duvida' };
gravar('logo/compartilhar.svg', compartilhar());
for (const t of ['claro', 'escuro']) {
  for (const id of Object.keys(ANIMACOES)) {
    gravar(`personagem/${id}${suf(t)}.svg`, svgAnimado(id, t, NOMES[id]));
    gravar(`personagem/${id}${suf(t)}.gif`, gif(id, t, 8));
  }
  for (const p of Object.keys(POSES).filter(p => p !== 'simbolo')) {
    const alt = p === 'corpo' ? 48 : 32;
    gravar(`personagem/pose-${p}${suf(t)}.svg`, svg(L, alt, { lestrade: 'Lestrade', mycroft: 'Mycroft' }[p] || 'Dr. Watson', pixels(caminhos(TEMA[t](compor(POSES[p], alt))))));
  }
}
// Baker Street: cada arquivo traz o dia em cima e a noite embaixo; a porta traz a fechada à esquerda e a aberta à direita.
const diaENoite = (w, h, titulo, quadro) => svg(w, h * 2, titulo, pixels(quadro(false, 0) + quadro(true, h)));
// A lupa solta das pontas do menu, com o mesmo desenho da que o Watson segura.
const lupa = compor([['lupa', -15, -10]], 16, 16);
gravar('personagem/lupa.svg', diaENoite(16, 16, 'Lupa', (n, y) => caminhos(n ? contornoClaro(lupa) : lupa, 0, y)));
gravar('rua/rua.svg', diaENoite(LARGURA_CASA * 4, ALTURA_RUA, 'Casas da Baker Street', (n, y) => caminhos(rua(), 0, y, 1, corRua(n))));
gravar('rua/221b.svg', diaENoite(LARGURA_CASA, ALTURA_RUA, 'Casa 221B', (n, y) => caminhos(casa221b(), 0, y, 1, corRua(n))));
// Fachada pronta, com o Dr. Watson na porta do 221B: para README e apresentação.
for (const t of ['claro', 'escuro']) {
  const n = t === 'escuro', w = LARGURA_CASA * 4, casas = rua(), direita = casas.map(l => l.slice(0, LARGURA_CASA));
  gravar(`rua/fachada${suf(t)}.svg`, svg(w + LARGURA_CASA * 2, ALTURA_RUA, 'Baker Street, com o Dr. Watson na porta do 221B', pixels(
    caminhos(casas, 0, 0, 1, corRua(n)) + caminhos(casa221b(), w, 0, 1, corRua(n)) + caminhos(direita, w + LARGURA_CASA, 0, 1, corRua(n))
    + caminhos(TEMA[t](compor(POSES.corpo, 48)), w - 13, ALTURA_RUA - 51))));
}
for (const c of Object.keys(PORTAS)) gravar(`rua/porta-${c}.svg`, diaENoite(LARGURA_PORTA * 2, ALTURA_PORTA, 'Porta fechada e aberta', (n, y) => caminhos(porta(), 0, y, 1, corRua(n, c)) + caminhos(porta({ aberta: true }), LARGURA_PORTA, y, 1, corRua(n, c))));
gravar('rua/porta-221b.svg', diaENoite(LARGURA_PORTA * 2, ALTURA_PORTA, 'Porta do 221B, fechada e aberta', (n, y) => [false, true].map((aberta, i) => caminhos(porta({ aberta, numero: true }), i * LARGURA_PORTA, y, 1, corRua(n, 'grafite'))).join('')));
// O elenco da cena: uma tira por pessoa, com um quadro ao lado do outro.
// Em PNG: com tantos quadros, o SVG ficaria mais de dez vezes maior dentro do jornal.
for (const [nome, quadros] of Object.entries(CENA)) {
  const tira = tema => { const gs = quadros.map(c => TEMA[tema](compor(c, 48))); return gs[0].map((_, j) => gs.flatMap(g => g[j])); };
  gravar(`rua/elenco-${nome}.png`, png([...tira('claro'), ...tira('escuro')], 1));
}
const mini = compor(['mini'], 16, 16), simb = compor(POSES.simbolo);
// O ícone da aba troca de contorno sozinho quando o sistema está escuro.
gravar('icones/favicon.svg', svg(16, 16, 'Dr. Watsonews', `<style>.e{display:none}@media(prefers-color-scheme:dark){.c{display:none}.e{display:inline}}</style><g class="c">${pixels(caminhos(mini))}</g><g class="e">${pixels(caminhos(contornoClaro(mini)))}</g>`));
gravar('icones/favicon.ico', ico([[16, png(mini, 1)], [32, png(mini, 2)], [48, png(mini, 3)]]));
gravar('icones/apple-touch-180.png', png(simb, 5, PAPEL, 10));
gravar('icones/icone-192.png', png(simb, 5, PAPEL, 16));
gravar('icones/icone-512.png', png(simb, 14, PAPEL, 32));
gravar('icones/avatar-1024.png', png(simb, 24, PAPEL, 128));
gravar('logo/simbolo-1024.png', png(simb, 32));
gravar('logo/simbolo-escuro-1024.png', png(contornoClaro(simb), 32));

// Guia: {{img:caminho}} embute o arquivo; {{par:nome|largura|alt}} embute as versões clara e escura; o resto são tabelas medidas.
const template = readFileSync(join(MARCA, 'guia.template.html'), 'utf8');
const num = r => r.toFixed(1).replace('.', ',');
const uri = n => { assert.ok(arquivos[n], `guia cita ${n}, que não existe`); return `data:image/svg+xml;base64,${Buffer.from(arquivos[n]).toString('base64')}`; };
// Navegador não repassa prefers-reduced-motion para SVG dentro de <img>: animação vai em <picture>, com o quadro parado no <source>.
const PARADA = { investigando: 'logo/simbolo', lendo: 'personagem/pose-lendo', cumprimento: 'personagem/pose-parado', corpo: 'personagem/pose-corpo', lestrade: 'personagem/pose-lestrade', mycroft: 'personagem/pose-mycroft' };
const imagem = (n, s, w, alt) => {
  const img = `<img class="px so-${s ? 'escuro' : 'claro'}" src="${uri(n + s + '.svg')}" width="${w}" alt="${alt}">`, p = PARADA[n.replace('personagem/', '')];
  return p ? `<picture><source media="(prefers-reduced-motion: reduce)" srcset="${uri(p + s + '.svg')}">${img}</picture>` : img;
};
const seg = id => (ANIMACOES[id].quadros.reduce((s, f) => s + f.ms, 0) / 1000).toFixed(1).replace('.', ',') + ' s';
const guia = template
  .replace(/\{\{par:([^|}]+)\|(\d+)\|([^}]*)\}\}/g, (_, n, w, alt) => imagem(n, '', w, alt) + imagem(n, '-escuro', w, alt))
  .replace(/\{\{duracao:([^}]+)\}\}/g, (_, id) => `${seg(id)}, ${ANIMACOES[id].quadros.length} quadros`)
  .replace('{{paleta}}', () => Object.entries(CORES).map(([p, c]) => `<li><i style="background:${c}"></i><code>${p}</code> <code>${c}</code></li>`).join(''))
  .replace('{{tokens}}', () => readFileSync(join(MARCA, 'tokens.css'), 'utf8'))
  .replace(/\{\{img:([^}]+)\}\}/g, (_, n) => uri(n))
  .replace('{{contraste}}', () => TEXTO.map(c => `<tr><th scope="row"><code>--${c}</code></th>${Object.values(tokens).map(t => `<td><i style="background:${t.papel}"><b style="background:${t[c]}"></b></i>${num(Math.min(...FUNDOS.map(f => contraste(t[c], t[f]))))}</td>`).join('')}</tr>`).join('\n'))
  .replace('{{tabela-cores}}', () => Object.keys(tokens.claro).filter(c => tokens.claro[c] !== tokens.escuro[c]).map(c => `<tr><th scope="row"><code>--${c}</code></th>${Object.values(tokens).map(t => `<td><i style="background:${t[c]}"></i><code>${t[c]}</code></td>`).join('')}</tr>`).join('\n'));
const sobra = guia.match(/\{\{[^}]+\}\}/);
assert.ok(!sobra, `marcador sem valor no guia: ${sobra}`);
writeFileSync(join(MARCA, 'guia-ux-ui.html'), guia);
console.log(`${Object.keys(arquivos).length} arquivos em marca/ e marca/guia-ux-ui.html (${Math.round(guia.length / 1024)} KB)`);

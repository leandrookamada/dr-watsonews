// Transforma um roteiro de texto em desenho SVG, pronto para colar na nota.
// Uso: node .claude/skills/explicar-simples/scripts/desenhar.mjs <roteiro.txt>   (ou o roteiro pela entrada padrão)
//      node .claude/skills/explicar-simples/scripts/desenhar.mjs --check
// O formato dos roteiros está em referencias/desenhos.md.
import { readFileSync } from 'node:fs';
import assert from 'node:assert';

// Largura pensada para o celular: em 380 de largura, letra 16 continua legível sem zoom.
const L = 380;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// Quem faz o quê: a cor e o ícone são sempre os mesmos, em todos os desenhos.
const QUEM = {
  pessoa: { nome: 'Você', cor: '#c0761a' },
  ia: { nome: 'IA', cor: '#3f86c9' },
  maquina: { nome: 'Automático', cor: '#4a9a66' },
  pergunta: { nome: 'Pergunta', cor: '#8a6fc0' },
  fim: { nome: 'Pronto', cor: '#4a9a66' },
};
// Ícones de traço em uma caixa de 28 x 28.
const ICONES = {
  pessoa: '<circle cx="14" cy="9" r="5"/><path d="M4 26c0-6 4-10 10-10s10 4 10 10"/>',
  ia: '<rect x="4" y="9" width="20" height="15" rx="4"/><path d="M14 9V4M10 15v3M18 15v3"/><circle cx="14" cy="3" r="1.5"/>',
  maquina: '<circle cx="14" cy="14" r="5"/><path d="M14 3v5M14 20v5M3 14h5M20 14h5M6.200 6.200l3.600 3.600M18.200 18.200l3.600 3.600M6.200 21.800l3.600-3.600M18.200 9.800l3.600-3.600"/>',
  pergunta: '<path d="M9 10c0-3 2-5 5-5s5 2 5 4.500c0 3.500-5 4-5 8"/><circle cx="14" cy="23" r="1"/>',
  fim: '<circle cx="14" cy="14" r="11"/><path d="M8.500 14.500l4 4 7-8.500"/>',
  doc: '<path d="M7 3h10l5 5v17H7zM17 3v5h5M11 14h7M11 19h7"/>',
  copia: '<rect x="4" y="8" width="14" height="17" rx="1.500"/><path d="M10 8V3h14v17h-6"/>',
  pasta: '<path d="M3 23V6h8l3 3h11v14z"/>',
  cadeado: '<rect x="6" y="13" width="16" height="12" rx="2"/><path d="M9.500 13V9a4.500 4.500 0 0 1 9 0v4"/>',
  balao: '<path d="M4 5h20v14H13l-5 5v-5H4z"/>',
  lupa: '<circle cx="12" cy="12" r="7.500"/><path d="M17.500 17.500L25 25"/>',
  lista: '<path d="M11 7h13M11 14h13M11 21h13M4 7l1.500 1.500L8 5.500M4 14l1.500 1.500L8 12.500M4 21l1.500 1.500L8 19.500"/>',
};
const icone = (nome, x, y, cor) => `<g transform="translate(${x} ${y})" fill="none" stroke="${cor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONES[nome]}</g>`;

// Largura média de um caractere em relação ao tamanho da letra; folgada, porque a fonte muda de leitor para leitor.
const LARGURA = 0.54;
function quebrar(texto, largura, tamanho) {
  const max = Math.floor(largura / (tamanho * LARGURA));
  const linhas = [];
  for (const p of texto.split(/\s+/)) {
    if (p.length > max) throw new Error(`palavra longa demais para a caixa: "${p}"`);
    const ult = linhas.at(-1);
    if (ult !== undefined && (ult + ' ' + p).length <= max) linhas[linhas.length - 1] = ult + ' ' + p;
    else linhas.push(p);
  }
  return linhas;
}
const linhasSvg = (linhas, x, y, tam, extra = '') => linhas.map((l, i) => `<text x="${x}" y="${y + i * (tam + 5)}" font-size="${tam}" fill="currentColor"${extra}>${esc(l)}</text>`).join('\n');

export function lerRoteiro(texto) {
  const r = { itens: [] };
  texto.replace(/\r\n/g, '\n').split('\n').forEach((bruta, i) => {
    const linha = bruta.trim();
    if (!linha || linha.startsWith('#')) return;
    const m = linha.match(/^([a-zà-ú]+)(?:\(([^)]+)\))?:\s*(.+)$/i);
    if (!m) throw new Error(`linha ${i + 1}: esperava "chave: texto"`);
    const [, , nome, valor] = m;
    const chave = m[1].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (['tipo', 'titulo', 'legenda', 'esquerda', 'direita'].includes(chave)) r[chave] = valor;
    else r.itens.push({ chave, nome, valor, linha: i + 1 });
  });
  for (const k of ['titulo', 'legenda']) if (!r[k]) throw new Error(`falta "${k}:"`);
  if (!r.itens.length) throw new Error('o roteiro não tem nenhum item');
  return r;
}

const seta = (x, y1, y2) => `<path d="M${x} ${y1}V${y2 - 7}" stroke="currentColor" stroke-width="2" fill="none"/><path d="M${x - 5} ${y2 - 8}h10l-5 8z" fill="currentColor"/>`;

// O que volta é vermelho e grosso; o que segue é verde; o desvio para a frente é neutro e tracejado.
const LOOP = '#d0503a', SEGUE = '#2f7d4f', DESVIO = '#6b6559';
const etiqueta = (x, y, t, cor) => `<rect x="${x - 21}" y="${y - 12}" width="42" height="24" rx="12" fill="${cor}"/><text x="${x}" y="${y + 5}" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">${t}</text>`;

function fluxo(r) {
  if (r.itens.length > 8) throw new Error(`${r.itens.length} passos é demais para um desenho só; divida em dois (máximo 8)`);
  const passos = r.itens.map((it, i) => {
    const quem = QUEM[it.chave];
    if (!quem) throw new Error(`linha ${it.linha}: "${it.chave}" não existe; use ${Object.keys(QUEM).join(', ')}`);
    let texto = it.valor, volta = null;
    if (it.chave === 'pergunta') {
      const m = texto.match(/^(.+?)\s*\|\s*(sim|nao|não) vai (\d+)$/i);
      if (!m) throw new Error(`linha ${it.linha}: a pergunta precisa dizer para onde vai uma das respostas, como "Passou? | nao vai 2"`);
      texto = m[1];
      volta = { para: Number(m[3]) - 1, sim: /^sim$/i.test(m[2]) };
      if (!r.itens[volta.para]) throw new Error(`linha ${it.linha}: não existe o passo ${m[3]}`);
      if (volta.para === i || volta.para === i + 1) throw new Error(`linha ${it.linha}: a resposta precisa ir para outro passo; o seguinte já é o caminho normal`);
      if (i === r.itens.length - 1) throw new Error(`linha ${it.linha}: a pergunta não pode ser o último passo`);
    }
    return { ...it, quem, texto, volta, nome: it.nome || quem.nome };
  });
  // Depois de um fim, só se chega por um desvio.
  passos.forEach((p, i) => {
    if (p.chave === 'fim' && i < passos.length - 1 && !passos.some(q => q.volta?.para === i + 1)) throw new Error(`linha ${passos[i + 1].linha}: nada leva a este passo, porque o anterior é um fim`);
  });
  if (passos.filter(p => p.volta).length > 2) throw new Error('no máximo duas perguntas por desenho; divida em dois');
  // Um trilho por destino: duas respostas que voltam ao mesmo passo usam a mesma linha. O mais curto fica por dentro.
  const trilhos = [];
  passos.forEach((p, i) => {
    if (!p.volta) return;
    const loop = p.volta.para < i;
    const t = trilhos.find(t => t.para === p.volta.para && t.loop === loop);
    if (t) t.de.push(i); else trilhos.push({ para: p.volta.para, loop, de: [i] });
    if (loop) passos[p.volta.para].recebeLoop = true;
  });
  const vaoDe = t => Math.max(...t.de.map(i => Math.abs(i - t.para)));
  trilhos.sort((a, b) => vaoDe(a) - vaoDe(b));
  const calha = trilhos.length ? 34 + 28 * trilhos.length : 6;
  const w = L - 6 - calha, vao = 38;
  let y = 6;
  for (const p of passos) {
    p.linhas = quebrar(p.texto, w - 72, 16);
    if (p.nome.length * 13 * 0.6 > w - 90) throw new Error(`linha ${p.linha}: nome longo demais: "${p.nome}"`);
    p.y = y; p.h = 44 + p.linhas.length * 21 + (p.recebeLoop ? 24 : 0);
    y += p.h + (p.volta ? vao + 18 : vao);
  }
  const A = y - vao + 6, cx = 6 + w / 2, partes = [];
  let faixa = 0;
  passos.forEach((p, i) => {
    const { cor } = p.quem;
    partes.push(p.chave === 'pergunta'
      ? `<path d="M20 ${p.y}H${w - 8}L${w + 6} ${p.y + p.h / 2}L${w - 8} ${p.y + p.h}H20L6 ${p.y + p.h / 2}z" fill="${cor}" fill-opacity=".13" stroke="${cor}" stroke-width="2"/>`
      : `<rect x="6" y="${p.y}" width="${w}" height="${p.h}" rx="8" fill="${cor}" fill-opacity=".13" stroke="${cor}" stroke-width="2"/>`);
    partes.push(icone(p.chave, 24, p.y + p.h / 2 - 14, cor));
    partes.push(`<text x="66" y="${p.y + 24}" font-size="13" font-weight="700" fill="${cor}">${i + 1}. ${esc(p.nome)}</text>`);
    partes.push(linhasSvg(p.linhas, 66, p.y + 45, 16));
    if (i < passos.length - 1 && p.chave !== 'fim') partes.push(seta(cx, p.y + p.h, passos[i + 1].y));
    if (p.recebeLoop) {
      const yt = p.y + p.h - 12;
      partes.push(`<path d="M76 ${yt - 9}a5.500 5.500 0 1 0 1.500 4M77.500 ${yt - 12}v4h-4" fill="none" stroke="${LOOP}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`);
      partes.push(`<text x="86" y="${yt}" font-size="14" font-weight="700" fill="${LOOP}">Volta para cá</text>`);
    }
    if (p.volta) partes.push(etiqueta(cx, p.y + p.h + 22, p.volta.sim ? 'Não' : 'Sim', SEGUE));
  });
  trilhos.forEach((t, k) => {
    const x = w + 6 + 36 + 28 * k, alvo = passos[t.para], y2 = alvo.y + alvo.h / 2, cor = t.loop ? LOOP : 'currentColor';
    const ys = t.de.map(i => passos[i].y + passos[i].h / 2), longe = t.loop ? Math.max(...ys) : Math.min(...ys), s = t.loop ? 1 : -1;
    const traco = `fill="none" stroke="${cor}" stroke-width="${t.loop ? 4 : 2}"${t.loop ? '' : ' stroke-dasharray="5 4"'}`;
    partes.push(`<path d="M${x} ${longe}V${y2 + 12 * s}Q${x} ${y2} ${x - 12} ${y2}H${w + 18}" ${traco}/>`);
    for (const y of ys) partes.push(`<path d="M${w + 6} ${y}H${x}" ${traco}/>`);
    partes.push(`<path d="M${w + 20} ${y2 - 9}v18l-14-9z" fill="${cor}"/>`);
    // Setas no meio do caminho, para o sentido ficar claro sem procurar a ponta.
    if (t.loop) [y2, ...ys].sort((a, b) => a - b).forEach((y, n, v) => { if (n && y - v[n - 1] > 70) { const m = (y + v[n - 1]) / 2; partes.push(`<path d="M${x - 9} ${m + 6}l9-12 9 12z" fill="${cor}"/>`); } });
    t.de.forEach((i, n) => partes.push(etiqueta(x, ys[n], passos[i].volta.sim ? 'Sim' : 'Não', t.loop ? LOOP : DESVIO)));
  });
  const fala = passos.map((p, i) => `${i + 1}. ${p.nome}: ${p.texto}${p.volta ? ` ${p.volta.sim ? 'Se sim' : 'Se não'}, vai para o passo ${p.volta.para + 1}.` : ''}`).join(' ');
  return { A, partes, fala };
}

// Cores próprias: aqui não se trata de quem age.
const CONHECIDO = '#8d8577', NOVO = '#b8587c';
function comparacao(r) {
  if (!r.esquerda || !r.direita) throw new Error('a comparação precisa de "esquerda:" e "direita:"');
  if (r.itens.length > 6) throw new Error('no máximo 6 linhas por comparação');
  const w = 166, xd = L - 6 - w, partes = [];
  for (const t of [r.esquerda, r.direita]) if (t.length > 20) throw new Error(`cabeçalho com mais de 20 letras: "${t}"`);
  for (const [x, t] of [[6, r.esquerda], [xd, r.direita]]) partes.push(`<text x="${x + w / 2}" y="20" font-size="14" font-weight="700" fill="currentColor" text-anchor="middle">${esc(t)}</text>`);
  let y = 34;
  const fala = [];
  for (const it of r.itens) {
    if (!ICONES[it.chave]) throw new Error(`linha ${it.linha}: ícone "${it.chave}" não existe; use ${Object.keys(ICONES).join(', ')}`);
    const lados = it.valor.split('|').map(s => s.trim());
    if (lados.length !== 2 || lados.some(l => !l)) throw new Error(`linha ${it.linha}: esperava "lado esquerdo | lado direito"`);
    const [a, b] = lados.map(t => quebrar(t, w - 24, 15));
    const h = Math.max(48 + a.length * 20, 48 + b.length * 20);
    [[6, a, CONHECIDO], [xd, b, NOVO]].forEach(([x, ls, cor]) => {
      partes.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${cor}" fill-opacity=".13" stroke="${cor}" stroke-width="2"/>`);
      partes.push(icone(it.chave, x + w / 2 - 14, y + 8, cor));
      partes.push(linhasSvg(ls, x + w / 2, y + 55, 15, ' text-anchor="middle"' + (x === xd ? ' font-weight="700"' : '')));
    });
    partes.push(`<path d="M${L / 2 - 7} ${y + h / 2 - 4}h14M${L / 2 - 7} ${y + h / 2 + 4}h14" stroke="currentColor" stroke-width="2.500"/>`);
    fala.push(`${lados[0]} é como ${lados[1]}.`);
    y += h + 12;
  }
  return { A: y - 6, partes, fala: fala.join(' ') };
}

export function desenhar(texto) {
  const r = lerRoteiro(texto);
  const tipo = { fluxo, comparacao }[r.tipo];
  if (!tipo) throw new Error('falta "tipo: fluxo" ou "tipo: comparacao"');
  const { A, partes, fala } = tipo(r);
  // Sem linha em branco: no Markdown, ela encerraria o bloco HTML no meio do desenho.
  return `<figure class="desenho">\n<svg viewBox="0 0 ${L} ${Math.ceil(A)}" width="100%" style="max-width:460px" role="img" aria-label="${esc(r.titulo + '. ' + fala)}">\n${partes.join('\n')}\n</svg>\n<figcaption>${esc(r.legenda)}</figcaption>\n</figure>`;
}

if (process.argv.includes('--check')) {
  const base = 'tipo: fluxo\ntitulo: T\nlegenda: L\n';
  const s = desenhar(base + 'pessoa: Escreve <o> pedido\nia(Robô): Faz\npergunta: Passou? | nao vai 2\nfim: Fim');
  assert.ok(!/\n\s*\n/.test(s), 'linha em branco no SVG');
  assert.ok(s.includes('&lt;o&gt;') && !s.includes('<o>'));
  assert.ok(s.includes('2. Robô') && s.includes('Se não, vai para o passo 2.'));
  assert.equal(s.split('Volta para cá').length, 2);
  const doisLoops = desenhar(base + 'ia: a\npergunta: b? | nao vai 1\npergunta: c? | nao vai 1\nfim: d');
  assert.equal(doisLoops.split('Volta para cá').length, 2, 'dois loops para o mesmo passo dividem a linha');
  assert.throws(() => desenhar(base + 'robo: x'), /não existe/);
  assert.throws(() => desenhar(base + 'pessoa: a\npergunta: b? | nao vai 5\nfim: c'), /não existe o passo 5/);
  assert.throws(() => desenhar(base + 'pessoa: a\npergunta: b? | nao vai 3\nfim: c'), /outro passo/);
  assert.throws(() => desenhar(base + 'pessoa: a\nfim: b\nfim: c'), /nada leva/);
  assert.throws(() => desenhar(base + `pessoa(${'x'.repeat(50)}): a`), /nome longo/);
  assert.ok(desenhar(base + 'Pessoa: a\nMáquina: b\npergunta: c? | não vai 5\nfim: d\nfim(Parou): e').includes('5. Parou'));
  assert.throws(() => desenhar(base + 'pessoa: a\npergunta: b?\nfim: c'), /para onde vai/);
  assert.throws(() => desenhar(base + 'ia: x\n'.repeat(9)), /divida em dois/);
  assert.throws(() => desenhar('tipo: fluxo\npessoa: a'), /falta "titulo:"/);
  const c = desenhar('tipo: comparacao\ntitulo: T\nlegenda: L\nesquerda: A\ndireita: B\ndoc: Livro | main');
  assert.ok(c.includes('Livro é como main.') && !/\n\s*\n/.test(c));
  for (const l of quebrar('uma frase comprida que precisa caber na caixa do desenho', 200, 16)) assert.ok(l.length * 16 * LARGURA <= 200);
  console.log('desenhar ok');
} else {
  const arq = process.argv[2];
  try { console.log(desenhar(readFileSync(arq && arq !== '-' ? arq : 0, 'utf8'))); }
  catch (e) { console.error(`ERRO: ${e.message}`); process.exit(1); }
}

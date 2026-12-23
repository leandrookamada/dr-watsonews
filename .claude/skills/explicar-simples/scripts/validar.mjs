// Confere um guia pelo que dá para medir sem LLM e mostra o que se repete no registro de validações.
// Uso: node validar.mjs guia.md            erros e avisos (sai com 1 se houver erro)
//      node validar.mjs --leitura guia.md  o texto como o leitor vê: desenho vira legenda, bloco recolhido vira título
//      node validar.mjs --padroes reg.md   problemas do registro que já justificam mudar a skill
//      node validar.mjs --check            autoteste
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import assert from 'node:assert/strict';

const norm = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const palavras = t => (t.match(/[\p{L}\p{N}]+/gu) || []).length;
const semCodigo = t => t.replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$/gm, '');
const semDesenho = t => t.replace(/<figure[\s\S]*?<\/figure>/g, '').replace(/<svg[\s\S]*?<\/svg>/g, '');
const semRecolhido = t => t.replace(/<details[\s\S]*?<\/details>/g, '');
const linhasDeTabela = t => t.split('\n').filter(l => /^\|/.test(l) && !/^\|[\s|:-]+$/.test(l));

export const TIPOS = ['fato', 'seguranca', 'termo', 'perdido', 'raso', 'contradicao', 'desenho', 'pratica', 'tamanho'];
const GRAVIDADES = ['grave', 'media', 'leve'];
const SEGREDOS = /-----BEGIN [A-Z ]*PRIVATE KEY-----|\b(ghp_[A-Za-z0-9]{36}|github_pat_\w{20,}|AKIA[0-9A-Z]{16}|xox[abpr]-[\w-]{10,}|sk-[A-Za-z0-9_-]{20,})/;

export function leitura(md) {
  return md.replace(/^---\n[\s\S]*?\n---\n/, '')
    .replace(/<figure[\s\S]*?<\/figure>/g, f => {
      const pega = tag => (f.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`)) || [])[1]?.trim() || '';
      return `[Desenho: ${(f.match(/<svg[^>]*aria-label="([^"]*)"/) || [])[1] || pega('title')} Legenda: ${pega('figcaption')}]`;
    })
    .replace(/<details[^>]*>\s*<summary>([\s\S]*?)<\/summary>[\s\S]*?<\/details>/g, '[Bloco recolhido, você não abriu: $1]')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '[Print de tela: $1]');
}

export function validar(md, existe = () => true) {
  const erros = [], avisos = [];
  const cab = (md.match(/^---\n([\s\S]*?)\n---\n/) || [])[1] || '';
  for (const c of ['titulo', 'data', 'categoria', 'resumo', 'tags']) if (!new RegExp(`^${c}:\\s*\\S`, 'm').test(cab)) erros.push(`falta "${c}" no início da nota`);
  const corpo = md.replace(/^---\n[\s\S]*?\n---\n/, '');
  const texto = semCodigo(corpo), visivel = semRecolhido(semDesenho(texto)).replace(/\]\([^)]*\)/g, ']');
  const total = palavras(visivel), longo = total > 800;

  if (SEGREDOS.test(md)) erros.push('possível senha, chave ou token no texto');
  if ((texto.match(/<details/g) || []).length !== (texto.match(/<\/details>/g) || []).length) erros.push('<details> aberto e não fechado');
  for (const m of texto.matchAll(/!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g)) {
    if (!m[1].trim()) erros.push(`imagem sem descrição: ${m[2]}`);
    if (!/^(https?|data):/.test(m[2]) && !existe(m[2])) erros.push(`imagem não encontrada: ${m[2]}`);
  }

  const desenhos = corpo.match(/<svg[\s\S]*?<\/svg>/g) || [];
  desenhos.forEach((s, i) => {
    if (!/^<svg[^>]*aria-label="[^"]+"|<title[^>]*>\s*\S/.test(s)) erros.push(`desenho ${i + 1} sem aria-label, que é o que o leitor de tela fala`);
    if (/\n\s*\n/.test(s)) erros.push(`desenho ${i + 1} tem linha em branco, que quebra a página`);
  });
  if ((corpo.match(/<figure/g) || []).length !== (corpo.match(/<figcaption/g) || []).length) erros.push('desenho sem legenda');
  const secoes = texto.split(/^(?=#{2,3} )/m).filter(s => /^#/.test(s)).map(s => ({ nome: s.match(/^#+ +(.+)/)[1].trim(), s }));
  const caixa = /^(no fim, voce tem|antes de comecar|como ler)/;
  const uteis = secoes.filter(x => !caixa.test(norm(x.nome)));
  if (!uteis.slice(0, 2).some(x => /<svg/.test(x.s))) erros.push('nenhum desenho nas duas primeiras partes: o fluxograma vem logo depois do problema');

  // Termo do glossário precisa aparecer em negrito (explicado) antes de aparecer solto.
  const glossario = secoes.find(x => /palavras/.test(norm(x.nome)));
  if (glossario) {
    const antes = visivel.slice(0, visivel.indexOf(`## ${glossario.nome}`)).replace(/^#+ .*$/gm, '');
    const termos = linhasDeTabela(glossario.s).slice(1).map(l => l.split('|')[1].replace(/[*`]/g, '').trim()).filter(Boolean);
    for (const nome of termos.flatMap(t => t.split(' e '))) {
      const n = norm(nome).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), alvo = norm(antes);
      const solto = alvo.search(new RegExp(`(?<![\\p{L}\\p{N}/@-])${n}(e?s)?(?![\\p{L}\\p{N}/-])`, 'u')), forte = alvo.search(new RegExp(`\\*\\*[^*\\n]*(?<![\\p{L}\\p{N}])${n}(e?s)?(?![\\p{L}\\p{N}])[^*\\n]*\\*\\*`, 'u'));
      if (solto < 0) avisos.push(`"${nome}" está na tabela de palavras e não aparece no texto`);
      else if (forte < 0) avisos.push(`"${nome}" nunca aparece em negrito com a explicação`);
      else if (solto < forte) avisos.push(`"${nome}" é usado antes de ser explicado: "${antes.slice(Math.max(0, solto - 30), solto + 30).replace(/\s+/g, ' ').trim()}"`);
    }
  } else if (longo) avisos.push('guia longo sem a tabela de palavras');

  for (const m of visivel.matchAll(/(?<!\p{L})(basta|simplesmente|é só|facilmente|obviamente|trivial)(?!\p{L})/giu)) avisos.push(`"${m[1]}" minimiza o passo: "${visivel.slice(Math.max(0, m.index - 25), m.index + 35).replace(/\s+/g, ' ').trim()}"`);
  const frases = visivel.split('\n').filter(l => l.trim() && !/^\s*[|#<]/.test(l)).flatMap(l => l.split(/(?<=[.!?:])\s+/)).filter(f => palavras(f) > 30);
  if (frases.length) avisos.push(`${frases.length} frase(s) com mais de 30 palavras, como: "${frases[0].slice(0, 90)}..."`);
  for (const m of semRecolhido(corpo).matchAll(/^```[^\n]*\n([\s\S]*?)^```/gm)) if (m[1].trimEnd().split('\n').length > 8) avisos.push(`bloco de código longo fora de <details>: "${m[1].split('\n')[0]}"`);
  for (const m of texto.matchAll(/\]\((http:\/\/[^)]+)\)/g)) avisos.push(`link sem https: ${m[1]}`);
  for (const m of texto.matchAll(/\[CONFERIR[^\]]*\]/g)) avisos.push(`pendente: ${m[0]}`);

  // Trecho longo só de texto cansa: conta as palavras entre um elemento visual e outro.
  let maior = 0, onde = '', seguidas = 0, secao = '', inicio = '';
  for (const l of semRecolhido(texto).replace(/<figure[\s\S]*?<\/figure>|<svg[\s\S]*?<\/svg>/g, '\u0001').split('\n')) {
    if (/^#{2,3} /.test(l)) secao = l.replace(/^#+ /, '');
    if (/^\||^!\[|\u0001/.test(l)) { seguidas = 0; continue; }
    if (/^\s*\d+\. /.test(l)) continue; // passo de um exercício se lê fazendo
    if (!seguidas) inicio = secao;
    seguidas += palavras(l);
    if (seguidas > maior) { maior = seguidas; onde = inicio; }
  }
  if (maior > 450) avisos.push(`${maior} palavras seguidas sem desenho, imagem ou tabela, a partir de "${onde}"`);
  if (longo && !/<details[^>]*>\s*<summary>[^<]*\?/.test(texto)) avisos.push('guia longo sem perguntas em "Confira se entendeu"');
  if (total > 4500) avisos.push(`${total} palavras visíveis: veja se cabe dividir em dois guias`);
  return { erros, avisos, medidas: { palavras: total, minutos: Math.round(total / 200), desenhos: desenhos.length, maiorTrecho: maior } };
}

// Registro: | data | guia | leitor | gravidade | tipo | problema | causa | situação |
export function padroes(registro) {
  const itens = linhasDeTabela(registro).slice(1).map((l, i) => {
    const [data, guia, leitor, gravidade, tipo, problema, causa, situacao] = l.replace(/^\||\|\s*$/g, '').split(/(?<!\\)\|/).map(c => c.trim());
    if (!TIPOS.includes(tipo) || !GRAVIDADES.includes(gravidade) || !situacao) throw new Error(`registro, item ${i + 1}: gravidade "${gravidade}", tipo "${tipo}" ou situação inválidos`);
    return { data, guia, leitor, gravidade, tipo, problema, causa, situacao };
  });
  const abertos = itens.filter(i => norm(i.situacao).startsWith('aberto'));
  return TIPOS.map(tipo => {
    const do_tipo = abertos.filter(i => i.tipo === tipo);
    const guias = new Set(do_tipo.map(i => i.guia)).size, graves = do_tipo.filter(i => i.gravidade === 'grave').length;
    return { tipo, total: do_tipo.length, guias, graves, itens: do_tipo, muda: guias >= 2 || graves > 0 };
  }).filter(p => p.total).sort((a, b) => b.graves - a.graves || b.guias - a.guias || b.total - a.total);
}

const [modo, arq] = process.argv.slice(2);
if (modo === '--check') {
  const cab = '---\ntitulo: "A"\ndata: 2026-01-02\ncategoria: X\nresumo: "r"\ntags: [a]\n---\n';
  const fig = '<figure><svg aria-label="t"></svg><figcaption>l</figcaption></figure>';
  const bom = `${cab}## O problema\nTexto.\n\n## O caminho\n${fig}\n\nA cópia se chama **branch**. A branch é sua.\n\n## As palavras deste guia\n\n| Palavra | O que é |\n|---|---|\n| Branch | A cópia |\n`;
  assert.deepEqual(validar(bom).erros, []); assert.deepEqual(validar(bom).avisos, []);
  const tem = (md, re, onde = 'avisos', existe) => assert.ok(validar(md, existe)[onde].some(a => re.test(a)), `${re}`);
  tem(bom.replace('Texto.', 'Crie uma branch.'), /usado antes/); tem(bom.replace('**branch**', 'branch'), /negrito/); tem(bom.replace('Texto.', 'Basta clicar.'), /minimiza/);
  tem(bom.replace(fig, ''), /nenhum desenho/, 'erros'); tem(bom.replace(' aria-label="t"', ''), /sem aria-label/, 'erros'); tem(bom.replace('resumo: "r"\n', ''), /resumo/, 'erros');
  tem(bom.replace('Texto.', '![](a.png)'), /sem descrição/, 'erros'); tem(bom.replace('Texto.', '![x](a.png)'), /não encontrada/, 'erros', () => false);
  tem(bom.replace('Texto.', `ghp_${'a'.repeat(36)}`), /token/, 'erros'); tem(bom.replace('Texto.', '```\n' + 'x\n'.repeat(9) + '```'), /fora de <details>/);
  assert.ok(!validar(bom.replace('Texto.', '```\n## Falso\nbranch\n```')).avisos.length, 'código não conta como texto');
  tem(bom.replace('Texto.', 'palavra '.repeat(31) + '.'), /30 palavras/);
  const l = leitura(bom.replace('Texto.', '<details><summary>Arquivo</summary>\nsegredo\n</details>')); assert.ok(l.includes('não abriu: Arquivo') && !l.includes('segredo') && l.includes('Legenda: l') && l.includes('Desenho: t') && !l.includes('<svg'));
  const reg = linhas => '| data | guia | leitor | gravidade | tipo | problema | causa | situação |\n|---|---|---|---|---|---|---|---|\n' + linhas.join('\n');
  const p = padroes(reg(['| d | g1 | h | leve | termo | x | y | aberto |', '| d | g2 | h | leve | termo | x | y | aberto |', '| d | g1 | m | leve | raso | x | y | aberto |', '| d | g1 | m | grave | fato | x | y | virou regra |']));
  assert.deepEqual(p.map(i => [i.tipo, i.muda]), [['termo', true], ['raso', false]]);
  assert.throws(() => padroes(reg(['| d | g | h | leve | outro | x | y | aberto |'])), /inválidos/);
  console.log('validar ok');
} else if (modo === '--leitura' && arq) console.log(leitura(readFileSync(arq, 'utf8').replace(/\r\n/g, '\n')));
else if (modo === '--padroes' && arq) {
  const lista = padroes(readFileSync(arq, 'utf8').replace(/\r\n/g, '\n'));
  if (!lista.length) console.log('nenhum problema aberto no registro');
  for (const p of lista) {
    console.log(`${p.muda ? 'MUDAR A SKILL' : 'observar'}: ${p.tipo}, ${p.total} aberto(s) em ${p.guias} guia(s), ${p.graves} grave(s)`);
    p.itens.forEach(i => console.log(`  - ${i.guia} (${i.gravidade}): ${i.problema} [causa: ${i.causa}]`));
  }
} else if (modo && !modo.startsWith('--')) {
  const r = validar(readFileSync(modo, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n'), f => existsSync(join(dirname(modo), decodeURI(f))));
  r.erros.forEach(e => console.log(`ERRO: ${e}`)); r.avisos.forEach(a => console.log(`AVISO: ${a}`));
  console.log(`${r.erros.length} erro(s), ${r.avisos.length} aviso(s). ${Object.entries(r.medidas).map(([k, v]) => `${k}: ${v}`).join(', ')}`);
  process.exitCode = r.erros.length ? 1 : 0;
} else { console.error('uso: validar.mjs guia.md | --leitura guia.md | --padroes registro.md | --check'); process.exitCode = 2; }

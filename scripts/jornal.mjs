// Gera jornal/index.html a partir das notas do cofre Obsidian (<cofre>/noticias, edicoes, dossies, ferramentas e baker-street).
// Uso: node scripts/jornal.mjs   |   node scripts/jornal.mjs --check (só valida o parser)
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const caminho = (...p) => join(RAIZ, ...p);
// Caminho do cofre: campo "cofre" de config.local.json (fora do git); sem ele, cofre/ dentro do projeto.
const CONFIG = join(RAIZ, 'config.local.json');
const COFRE = existsSync(CONFIG) ? JSON.parse(readFileSync(CONFIG, 'utf8')).cofre : join(RAIZ, 'cofre');

// Frontmatter só no subconjunto usado aqui: `chave: valor`, listas `[a, b]` e listas em linhas `- a`
// (é assim que o Obsidian grava as propriedades editadas pela interface dele).
export function parseNota(texto) {
  // Notas gravadas pelo pipeline externo (PowerShell) podem vir com BOM UTF-8, que quebraria o `^---`.
  const raw = texto.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  const meta = {};
  if (m) {
    let ultima = '';
    for (const linha of m[1].split('\n')) {
      const item = linha.match(/^\s*-\s+(.+)$/);
      if (item && ultima) {
        if (!Array.isArray(meta[ultima])) meta[ultima] = [];
        meta[ultima].push(item[1].trim().replace(/^(["'])(.*)\1$/, '$2'));
        continue;
      }
      const i = linha.indexOf(':');
      if (i < 0) continue;
      const chave = linha.slice(0, i).trim();
      let v = linha.slice(i + 1).trim();
      if (v.startsWith('[') && v.endsWith(']')) v = v.slice(1, -1).split(',').map(s => s.trim()).filter(Boolean);
      else if (/^-?\d+(\.\d+)?$/.test(v)) v = Number(v);
      else if (v === 'true' || v === 'false') v = v === 'true';
      else v = v.replace(/^(["'])(.*)\1$/, '$2');
      meta[chave] = v;
      ultima = v === '' ? chave : '';
    }
  }
  return { meta, corpo: m ? raw.slice(m[0].length) : raw };
}

// Rascunho não entra no HTML. Na dúvida (qualquer valor que não seja vazio ou "false"), é rascunho.
export const ehRascunho = meta => !['', 'false'].includes(String(meta.rascunho ?? '').trim().toLowerCase());

// Fichas de ferramenta: as mesmas categorias, recomendações e seções de areas/ferramentas.md e .claude/commands/ferramenta.md.
const CATEGORIAS = ['Reconhecimento e varredura', 'Web e APIs', 'Redes e tráfego', 'Senhas e credenciais', 'Exploração e pós-exploração',
  'Active Directory e identidade', 'Cloud e contêineres', 'Wireless e hardware', 'Engenharia reversa', 'Forense e resposta', 'Detecção e defesa'];
const RECOMENDACOES = ['ADOTAR', 'EXPERIMENTAR', 'SITUACIONAL', 'EVITAR'];
const SECOES = ['Em 30 segundos', 'Ficha técnica', 'Uso autorizado', 'Como funciona por dentro', 'Instalação segura', 'Laboratório',
  'Tutorial passo a passo', 'Limites e falsos resultados', 'Como detectar e se defender', 'Avaliação', 'Fontes'];

// Ficha com erro fica fora do jornal; o resto é gerado normalmente.
export function errosDaFicha({ meta, corpo }) {
  const erros = ['titulo', 'data', 'resumo', 'versao', 'licenca'].filter(k => !meta[k]).map(k => `falta o campo "${k}"`);
  if (!CATEGORIAS.includes(meta.categoria)) erros.push(`categoria inválida: ${meta.categoria}`);
  if (!RECOMENDACOES.includes(meta.recomendacao)) erros.push(`recomendação inválida: ${meta.recomendacao}`);
  if (!['real', 'parcial', 'documental'].includes(meta.lab)) erros.push(`lab inválido: ${meta.lab}`);
  if (meta.nota !== undefined && !(typeof meta.nota === 'number' && meta.nota >= 0 && meta.nota <= 5)) erros.push('nota fora de 0 a 5');
  const semCodigo = corpo.replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[^\n]*$/gm, '');
  const titulos = [...semCodigo.matchAll(/^## (.+)$/gm)].map(m => m[1].trim());
  return [...erros, ...SECOES.filter(s => !titulos.includes(s)).map(s => `falta a seção "${s}"`)];
}

// Avisos pedem conferência humana: número de versão com quatro partes também parece IP.
const IP_LIVRE = /^(0|10|127|22[4-9]|23\d|24\d|25[0-5])\.|^192\.168\.|^172\.(1[6-9]|2\d|3[01])\.|^169\.254\.|^192\.0\.2\.|^198\.51\.100\.|^203\.0\.113\./;
export function avisosDaFicha(texto) {
  const ips = [...new Set(texto.match(/(?<![\d.])(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)(?!\.?\d)/g) || [])].filter(ip => !IP_LIVRE.test(ip));
  const avisos = ips.map(ip => `possível IP público: ${ip}`);
  if (/-----BEGIN [A-Z ]*PRIVATE KEY-----/.test(texto)) avisos.push('chave privada no texto');
  if (/\b(ghp_[A-Za-z0-9]{36}|github_pat_\w{20,}|AKIA[0-9A-Z]{16}|xox[abpr]-[\w-]{10,})/.test(texto)) avisos.push('possível token no texto');
  return avisos;
}

// Imagens de um guia ficam em baker-street/imagens/ e vão dentro do HTML, que continua sendo um arquivo só.
const TIPOS = { png: 'png', jpg: 'jpeg', jpeg: 'jpeg', webp: 'webp' };
export function embutirImagens(corpo, ler) {
  return corpo.replace(/\]\((imagens\/[\w-]+\.(png|jpe?g|webp))\)/g, (tudo, arq, ext) => {
    const dados = ler(arq);
    return dados ? `](data:image/${TIPOS[ext]};base64,${dados.toString('base64')})` : tudo;
  });
}

function lerPasta(pasta) {
  const dir = join(COFRE, pasta);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter(f => f.endsWith('.md'))
    .map(f => ({ id: basename(f, '.md'), ...parseNota(readFileSync(join(dir, f), 'utf8')) }));
}

if (process.argv.includes('--check')) {
  const { meta, corpo } = parseNota('---\r\ntitulo: "A: b"\r\nconfianca: 71\r\ncontestado: false\r\ntags: [tech, ia]\r\n---\r\ntexto');
  assert.ok(meta.titulo === 'A: b');
  assert.ok(meta.confianca === 71);
  assert.ok(meta.contestado === false);
  assert.ok(meta.tags.join() === 'tech,ia');
  assert.ok(corpo === 'texto');
  assert.ok(parseNota('\uFEFF---\ntitulo: x\n---\ny').meta.titulo === 'x');
  const lista = parseNota('---\ntags:\n  - nuvem\n  - "claude-code"\nrascunho: true\n---\nx').meta;
  assert.ok(lista.tags.join() === 'nuvem,claude-code');
  assert.ok(lista.rascunho === true && ehRascunho(lista));
  assert.ok(ehRascunho({ rascunho: 'Sim' }));
  assert.ok(!ehRascunho({}) && !ehRascunho({ rascunho: false }) && !ehRascunho({ rascunho: '' }));
  const boa = '---\ntitulo: "A"\ndata: 2026-01-02\ncategoria: Web e APIs\nresumo: "r"\nversao: "7.90"\nlicenca: "MIT"\nrecomendacao: ADOTAR\nnota: 4.4\nlab: real\n---\n'
    + SECOES.map(s => `## ${s}\n\ntexto\n`).join('\n');
  assert.equal(parseNota(boa).meta.versao, '7.90');
  assert.deepEqual(errosDaFicha(parseNota(boa)), []);
  assert.deepEqual(errosDaFicha(parseNota(boa.replace('nota: 4.4\n', ''))), []);
  assert.equal(errosDaFicha(parseNota(boa.replace('nota: 4.4', 'nota: 9'))).length, 1);
  const semDefesa = boa.replace('## Como detectar e se defender', '```\n## Como detectar e se defender\n```');
  assert.deepEqual(errosDaFicha(parseNota(semDefesa)), ['falta a seção "Como detectar e se defender"']);
  assert.deepEqual(avisosDaFicha('127.0.0.1 10.0.0.5 192.0.2.7 172.20.0.2 255.255.255.0'), []);
  assert.deepEqual(avisosDaFicha('alvo 8.8.8.8.'), ['possível IP público: 8.8.8.8']);
  assert.deepEqual(avisosDaFicha('-----BEGIN RSA PRIVATE KEY-----'), ['chave privada no texto']);
  const ler = arq => arq === 'imagens/a-1.png' ? Buffer.from('oi') : null;
  assert.equal(embutirImagens('![x](imagens/a-1.png)', ler), '![x](data:image/png;base64,b2k=)');
  assert.equal(embutirImagens('![x](imagens/nada.png) ![y](imagens/../../s.png)', ler), '![x](imagens/nada.png) ![y](imagens/../../s.png)');
  const area = readFileSync(caminho('areas', 'ferramentas.md'), 'utf8'), comando = readFileSync(caminho('.claude', 'commands', 'ferramenta.md'), 'utf8');
  for (const c of [...CATEGORIAS, ...RECOMENDACOES]) assert.ok(area.includes('`' + c + '`'), `areas/ferramentas.md sem ${c}`);
  for (const s of SECOES) assert.ok(comando.replace(/\r\n/g, '\n').includes(`\n## ${s}\n`), `ferramenta.md sem a seção ${s}`);
  const template = readFileSync(caminho('jornal', 'template.html'), 'utf8');
  for (const [, f] of template.matchAll(/\{\{marca:([^}…]+)\}\}/g)) assert.ok(existsSync(caminho('marca', f)), `template cita marca/${f}, que não existe`);
  // Menu: quatro áreas e só duas lupas, uma em cada ponta.
  const areas = template.match(/<nav class="areas"[\s\S]*?<\/nav>/)[0];
  assert.deepEqual([...areas.matchAll(/href="([^"]+)"/g)].map(m => m[1]), ['#/', '#/ferramentas', '#/baker-street', '#/grafos']);
  assert.equal(template.match(/class="lupa"/g).length, 2);
  const trecho = re => template.match(re)[0];
  // Cena da Baker Street: Sherlock só aparece com a porta aberta, e no fim ficam ele e o Watson, inteiros, na rua.
  const quadroDaCena = new Function(`${trecho(/^const PASSO = .*$/m)}\n${trecho(/^const PARADO = .*$/m)}\n${trecho(/^function anda\([\s\S]*?^}$/m)}\n${trecho(/^function quadroDaCena[\s\S]*?^}$/m)}\nreturn quadroDaCena;`)();
  for (const [largura, casa] of [[288, 192], [358, 262], [1407, 1215], [2400, 2208]]) {
    let t = 0; while (quadroDaCena(t, largura, casa).pessoas.sherlock.x === undefined) t += 50;
    assert.ok(quadroDaCena(t, largura, casa).aberta, `porta fechada na saída do Sherlock, em ${largura} px`);
    const { fim } = quadroDaCena(0, largura, casa), ultimo = quadroDaCena(fim, largura, casa), naRua = Object.entries(ultimo.pessoas).filter(([, p]) => p.x !== undefined);
    assert.deepEqual(naRua.map(([n]) => n), ['watson', 'sherlock']);
    assert.ok(!ultimo.aberta && naRua.every(([, p]) => p.x >= 0 && p.x + 64 <= largura), `fim da cena fora da rua, em ${largura} px`);
  }
  // Grafo: as mesmas funções da página, tiradas do template.
  const { montarGrafo, layoutGrafo } = new Function(`${trecho(/^const nomeDoLink = .*$/m)}\n${trecho(/^function\* montarGrafo[\s\S]*?^}$/m)}\n${trecho(/^function\* layoutGrafo[\s\S]*?^}$/m)}\nreturn { montarGrafo, layoutGrafo };`)();
  const ateOFim = g => { for (;;) { const r = g.next(); if (r.done) return r.value; } };
  const g = ateOFim(montarGrafo([
    { tipo: 'n', id: 'a', titulo: 'A', tags: ['x'], corpo: '[[b]] [[b|de novo]] [[a]] [[nada]] `[[c]]`\n```\n[[c]]\n```' },
    { tipo: 'e', id: 'b', titulo: 'B', tags: ['x'], corpo: '[[noticias/a#Resumo]]' },
    { tipo: 'g', id: 'c', titulo: 'C', tags: [], corpo: '' }]));
  assert.deepEqual(g.nos.map(n => n.tipo + ':' + n.id), ['n:a', 'e:b', 'g:c', 'tag:x']);
  assert.deepEqual(g.arestas, [[0, 1], [0, 3], [1, 3]]);
  const { x, y } = ateOFim(layoutGrafo(4, g.arestas));
  assert.ok([...x, ...y].every(Number.isFinite));
  assert.ok(Math.hypot(x[0] - x[1], y[0] - y[1]) < Math.hypot(x[0] - x[2], y[0] - y[2]), 'ponto ligado tem de ficar mais perto que ponto solto');
  assert.equal(ateOFim(layoutGrafo(0, [])).x.length, 0);
  console.log('parser ok');
  process.exit(0);
}

const notasGuias = lerPasta('baker-street');
const ferramentas = lerPasta('ferramentas').filter(f => {
  avisosDaFicha(f.corpo).forEach(a => console.warn(`AVISO ferramentas/${f.id}.md: ${a}`));
  const erros = errosDaFicha(f);
  erros.forEach(e => console.error(`RECUSADA ferramentas/${f.id}.md: ${e}`));
  return !erros.length;
});

const dados = {
  gerado: new Date().toISOString(),
  noticias: lerPasta('noticias'),
  edicoes: lerPasta('edicoes'),
  dossies: lerPasta('dossies'),
  guias: notasGuias.filter(g => !ehRascunho(g.meta)).map(g => ({ ...g, corpo: embutirImagens(g.corpo, arq => {
    const f = join(COFRE, 'baker-street', arq);
    if (existsSync(f)) return readFileSync(f);
    console.warn(`AVISO baker-street/${g.id}.md: não achei ${arq}`);
  }) })),
  ferramentas,
  categorias: CATEGORIAS,
};
// `<` escapado para o JSON não fechar a tag <script> se alguma nota tiver "</script>".
const json = JSON.stringify(dados).replace(/</g, '\\u003c');
// A arte entra antes dos dados, para uma nota com {{marca:…}} no texto não ser trocada.
const MIME = { svg: 'image/svg+xml', png: 'image/png', ico: 'image/x-icon' };
const embutir = (_, f) => `data:${MIME[f.split('.').pop()]};base64,${readFileSync(caminho('marca', f)).toString('base64')}`;
const html = readFileSync(caminho('jornal', 'template.html'), 'utf8').replace(/\{\{marca:([\w/-]+\.\w+)\}\}/g, embutir).replace('__DADOS__', () => json);
writeFileSync(caminho('jornal', 'index.html'), html);
console.log(`jornal/index.html: ${dados.noticias.length} notícias, ${dados.edicoes.length} edições, ${dados.dossies.length} dossiês, ${dados.ferramentas.length} ferramentas, ${dados.guias.length} guias (${notasGuias.length - dados.guias.length} em rascunho)`);

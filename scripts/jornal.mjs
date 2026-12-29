// Gera jornal/index.html a partir das notas do cofre Obsidian (<cofre>/noticias, edicoes, dossies, ferramentas e baker-street).
// Uso: node scripts/jornal.mjs   |   node scripts/jornal.mjs --check (só valida o parser)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { caminho, COFRE, CATEGORIAS, RECOMENDACOES, SECOES, parseNota, lerPasta, ehRascunho, errosDaFicha, avisosDaFicha, embutirImagens } from './cofre.mjs';
import { NOMES, CAMPOS, compactar, situacao } from './conferir-traducao.mjs';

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
  // Inglês: todo texto da página tem de estar no dicionário, com as mesmas lacunas {0}, e o dicionário não guarda sobra.
  const textos = JSON.parse(trecho(/(?<=<script id="textos-en" type="application\/json">)[\s\S]*?(?=<\/script>)/));
  const literal = s => s.replace(/\\(.)/g, '$1'), constantes = ['AREAS', 'DESCRICAO', 'RECOMENDACAO', 'LAB', 'MODOS_CAPA', 'TIPOS_GRAFO'];
  const valores = new Function(`${constantes.map(c => trecho(new RegExp(`^const ${c} = \\{[\\s\\S]*?\\};$`, 'm'))).join('\n')}\nreturn [${constantes}];`)();
  const fixos = trecho(/<a class="pular"[\s\S]*?<main /);
  const usados = new Set([
    ...[...template.matchAll(/\btr\('((?:[^'\\]|\\.)*)'/g)].map(m => literal(m[1])),
    ...[...template.matchAll(/\bplural\([^']*?, '([^']+)', '([^']+)'\)/g)].flatMap(m => [m[1], m[2]]),
    ...valores.slice(0, 5).flatMap(c => Object.values(c).map(v => [].concat(v)[0])), ...Object.values(valores[5]).flatMap(t => [t.um, t.varios]),
    ...[...fixos.matchAll(/>([^<>]*\p{L}[^<>]*)</gu)].map(m => m[1].trim()), ...[...fixos.matchAll(/(?:aria-label|placeholder|title)="([^"]+)"/g)].map(m => m[1]),
    template.match(/<meta name="description" content="([^"]+)"/)[1],
  ].filter(t => !['Dr. Watsonews', 'Ctrl', 'Alt', 'PT', 'EN', 'PT, português', 'EN, English'].includes(t)));
  const lacunas = t => [...new Set(t.match(/\{\d\}/g))].sort().join();
  for (const t of usados) assert.ok(textos[t] || NOMES[t], `falta no dicionário inglês: ${t}`);
  for (const [t, en] of Object.entries(textos)) { assert.ok(usados.has(t), `sobra no dicionário inglês: ${t}`); assert.equal(lacunas(t), lacunas(en), t); }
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
  // EPUB: ZIP sem compressão, com o mimetype primeiro e legível a partir do byte 38, como o formato exige.
  const zipar = new Function(`${trecho(/^function zipar[\s\S]*?^}$/m)}\nreturn zipar;`)();
  const zip = Buffer.from(zipar([['mimetype', Buffer.from('application/epub+zip')], ['a.txt', Buffer.from('123456789')]]));
  assert.equal(zip.subarray(30, 58).toString(), 'mimetypeapplication/epub+zip');
  assert.equal(zip.readUInt32LE(58 + 14), 0xCBF43926, 'CRC32 errado');
  const fim = zip.length - 22, indice = zip.readUInt32LE(fim + 16);
  assert.ok(zip.readUInt32LE(fim) === 0x06054b50 && zip.readUInt16LE(fim + 10) === 2 && zip.readUInt32LE(indice) === 0x02014b50 && indice + zip.readUInt32LE(fim + 12) === fim, 'índice do ZIP errado');
  assert.equal(zip.readUInt32LE(indice + 46 + 8 + 42), 58, 'posição do segundo arquivo errada');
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

// Versão em inglês: a tradução com problema fica de fora, com aviso, e a página mostra a original em português. Nada aqui pode parar o jornal.
function lerIngles(publicadas) {
  const notas = {};
  let total = 0;
  for (const [chave, lista] of Object.entries(publicadas)) {
    const pasta = chave === 'guias' ? 'baker-street' : chave;
    notas[chave] = {};
    try {
      for (const t of lerPasta(`en/${pasta}`)) {
        const id = t.id.replace(/\.en$/, ''), arq = `en/${pasta}/${t.id}.md`, original = lista.find(n => n.id === id);
        if (id === t.id) { console.warn(`AVISO ${arq}: o nome tem de terminar em .en.md`); continue; }
        if (!original) { console.warn(`AVISO ${arq}: a original não está no jornal`); continue; }
        const { estado, erros } = situacao(pasta, original, t);
        if (estado === 'espera') continue;
        if (estado !== 'pronta') { console.warn(`AVISO ${arq}: ${erros.join('; ')}`); continue; }
        const guia = corpo => pasta === 'baker-street' ? comImagens(corpo) : corpo;
        notas[chave][id] = { ...Object.fromEntries(CAMPOS[pasta].map(k => [k, t.meta[k]])), corpo: compactar(guia(t.corpo), guia(original.corpo)) };
        total++;
      }
    } catch (e) { console.warn(`AVISO en/${pasta}: não consegui ler as traduções (${e.message})`); }
  }
  return { nomes: NOMES, notas, total };
}
const comImagens = (corpo, avisar = () => {}) => embutirImagens(corpo, arq => {
  const f = join(COFRE, 'baker-street', arq);
  if (existsSync(f)) return readFileSync(f);
  avisar(arq);
});

const guias = notasGuias.filter(g => !ehRascunho(g.meta)), noticias = lerPasta('noticias'), edicoes = lerPasta('edicoes'), dossies = lerPasta('dossies');
const { total: emIngles, ...en } = lerIngles({ noticias, edicoes, dossies, ferramentas, guias });
const dados = {
  gerado: new Date().toISOString(),
  noticias,
  edicoes,
  dossies,
  guias: guias.map(g => ({ ...g, corpo: comImagens(g.corpo, arq => console.warn(`AVISO baker-street/${g.id}.md: não achei ${arq}`)) })),
  ferramentas,
  categorias: CATEGORIAS,
  en,
};
// `<` escapado para o JSON não fechar a tag <script> se alguma nota tiver "</script>".
const json = JSON.stringify(dados).replace(/</g, '\\u003c');
// A arte entra antes dos dados, para uma nota com {{marca:…}} no texto não ser trocada.
const MIME = { svg: 'image/svg+xml', png: 'image/png', ico: 'image/x-icon' };
const embutir = (_, f) => `data:${MIME[f.split('.').pop()]};base64,${readFileSync(caminho('marca', f)).toString('base64')}`;
const html = readFileSync(caminho('jornal', 'template.html'), 'utf8').replace(/\{\{marca:([\w/-]+\.\w+)\}\}/g, embutir).replace('__DADOS__', () => json);
writeFileSync(caminho('jornal', 'index.html'), html);
console.log(`jornal/index.html: ${dados.noticias.length} notícias, ${dados.edicoes.length} edições, ${dados.dossies.length} dossiês, ${dados.ferramentas.length} ferramentas, ${dados.guias.length} guias (${notasGuias.length - dados.guias.length} em rascunho), ${emIngles} em inglês`);

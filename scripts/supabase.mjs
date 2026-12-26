// Copia o cofre para o Supabase. O cofre é a fonte: rodar de novo atualiza as linhas pelo id, sem duplicar.
// Uso: node scripts/supabase.mjs              envia tudo e confere
//      node scripts/supabase.mjs --simular    só mostra o que enviaria, sem usar a rede
//      node scripts/supabase.mjs --remover noticias/<id>    tira do banco uma nota que já saiu do cofre
//      node scripts/supabase.mjs --check      autoteste
// Precisa de SUPABASE_URL e SUPABASE_SECRET_KEY, em variável de ambiente ou em .env.local (fora do Git).
// Sem as duas, avisa e termina sem erro: o banco é opcional.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { COFRE, caminho, parseNota, lerPasta, ehRascunho, errosDaFicha, avisosDaFicha } from './cofre.mjs';

const TIMEOUT = 60000; // ms por pedido
const LOTE = 1e6; // caracteres por pedido
const ANEXO_MAX = 200000; // bytes

const texto = v => (v === undefined || v === '' ? null : String(v));
const comum = n => ({ id: n.id, data: texto(n.meta.data), titulo: texto(n.meta.titulo), tags: [].concat(n.meta.tags || []).map(String), corpo: n.corpo });

// `pasta` do cofre, campos obrigatórios e como cada nota vira uma linha. Tudo aqui tem de bater com supabase/migrations/.
const TABELAS = {
  noticias: {
    pasta: 'noticias', exige: ['data', 'area', 'titulo'],
    linha: n => ({
      ...comum(n), area: texto(n.meta.area), secao: texto(n.meta.secao), veredito: texto(n.meta.veredito),
      confianca: Number.isFinite(n.meta.confianca) ? n.meta.confianca : null,
      contestado: n.meta.contestado === true, checagem: texto(n.meta.checagem),
    }),
  },
  edicoes: {
    pasta: 'edicoes', exige: ['data', 'area'],
    linha: n => { const { titulo, ...resto } = comum(n); return { ...resto, area: texto(n.meta.area) }; },
  },
  dossies: { pasta: 'dossies', exige: ['data', 'area', 'titulo'], linha: n => ({ ...comum(n), area: texto(n.meta.area) }) },
  ferramentas: {
    pasta: 'ferramentas', exige: [], erros: errosDaFicha,
    linha: (n, avisar) => ({
      ...comum(n), area: 'ferramentas', categoria: texto(n.meta.categoria), resumo: texto(n.meta.resumo), versao: texto(n.meta.versao),
      licenca: texto(n.meta.licenca), recomendacao: texto(n.meta.recomendacao), nota: n.meta.nota ?? null, lab: texto(n.meta.lab),
      anexos: anexosDaFicha(n.id, avisar),
    }),
  },
  guias: {
    pasta: 'baker-street', exige: ['data'], // o resto a página completa quando vem vazio
    linha: (n, avisar) => ({
      ...comum(n), titulo: texto(n.meta.titulo) ?? '', categoria: texto(n.meta.categoria) ?? '', resumo: texto(n.meta.resumo) ?? '', rascunho: ehRascunho(n.meta),
      destaque: n.meta.destaque === true, anexos: imagensDoGuia(n.corpo, avisar),
    }),
  },
  validacoes: { pasta: 'validacoes', exige: [], linha: n => ({ id: n.id, corpo: n.corpo }) },
};

// Arquivos de texto do laboratório: caminho relativo -> conteúdo. Binário, arquivo grande e segredo ficam de fora.
function anexosDaFicha(id, avisar) {
  const dir = join(COFRE, 'ferramentas', 'anexos', id), anexos = {};
  if (!existsSync(dir)) return anexos;
  for (const f of readdirSync(dir, { recursive: true, withFileTypes: true }).filter(f => f.isFile())) {
    const arq = join(f.parentPath, f.name), nome = arq.slice(dir.length + 1).replaceAll('\\', '/'), dados = readFileSync(arq);
    const segredo = avisosDaFicha(dados.toString('utf8')).find(a => !a.startsWith('possível IP'));
    if (dados.length > ANEXO_MAX || dados.includes(0)) avisar(`anexo ${nome} não enviado: binário ou grande demais`);
    else if (segredo) avisar(`anexo ${nome} não enviado: ${segredo}`);
    else anexos[nome] = dados.toString('utf8');
  }
  return anexos;
}

// Imagens citadas no guia: caminho relativo -> base64.
function imagensDoGuia(corpo, avisar) {
  const anexos = {};
  for (const [, arq] of corpo.matchAll(/\]\((imagens\/[\w-]+\.(?:png|jpe?g|webp))\)/g)) {
    const f = join(COFRE, 'baker-street', arq);
    if (existsSync(f)) anexos[arq] = readFileSync(f).toString('base64');
    else avisar(`não achei ${arq}`);
  }
  return anexos;
}

const dataValida = d => /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d)) && new Date(d).toISOString().startsWith(d);

// Nota com erro fica de fora, com aviso, e o resto segue.
function preparar(tabela, notas) {
  const { exige, erros, linha } = TABELAS[tabela], linhas = [], fora = [], avisos = [];
  for (const n of notas) {
    const l = linha(n, a => avisos.push(`${tabela}/${n.id}: ${a}`));
    const p = [...exige.filter(k => !l[k]).map(k => `falta o campo "${k}"`), ...(erros?.(n) ?? [])];
    if (l.data && !dataValida(l.data)) p.push(`data inválida: ${l.data}`);
    if (p.length) fora.push(`${tabela}/${n.id}: ${p.join('; ')}`); else linhas.push(l);
  }
  return { linhas, fora, avisos };
}

function lotes(linhas, max = LOTE) {
  const saida = [];
  let tamanho = Infinity;
  for (const l of linhas) {
    const t = JSON.stringify(l).length;
    if (tamanho + t > max) { saida.push([]); tamanho = 0; }
    saida.at(-1).push(l);
    tamanho += t;
  }
  return saida;
}

function configuracao(env) {
  const base = (env.SUPABASE_URL || '').trim().replace(/\/+$/, ''), chave = (env.SUPABASE_SECRET_KEY || '').trim();
  if (!base && !chave) return null;
  if (!base || !chave) throw new Error(`falta ${base ? 'SUPABASE_SECRET_KEY' : 'SUPABASE_URL'}`);
  // A chave lê e grava tudo: só sai para o Supabase, com TLS, ou para um teste nesta máquina.
  const u = URL.canParse(base) ? new URL(base) : {};
  if (!(u.protocol === 'https:' && /^[a-z0-9]+\.supabase\.co$/.test(u.host)) && !(u.protocol === 'http:' && u.hostname === '127.0.0.1')) throw new Error('SUPABASE_URL deve ser https://<ref>.supabase.co');
  if (!/^sb_secret_\S+$/.test(chave)) throw new Error('SUPABASE_SECRET_KEY deve começar com sb_secret_ (em Settings > API Keys)');
  return { base: u.origin, chave };
}

async function pedir({ base, chave }, metodo, rota, corpo) {
  const r = await fetch(`${base}/rest/v1/${rota}`, {
    method: metodo, redirect: 'error', signal: AbortSignal.timeout(TIMEOUT),
    headers: { apikey: chave, 'content-type': 'application/json', prefer: metodo === 'POST' ? 'resolution=merge-duplicates,return=minimal' : 'return=representation' },
    body: corpo && JSON.stringify(corpo),
  });
  const t = await r.text();
  if (r.ok) return t ? JSON.parse(t) : null;
  let msg = t.slice(0, 300);
  try { const e = JSON.parse(t); msg = [e.code, e.message, e.hint].filter(Boolean).join(' · ') || msg; } catch {}
  throw Object.assign(new Error(`HTTP ${r.status} · ${msg}`), { status: r.status });
}

// Se o banco recusar o lote por causa de uma nota, envia uma a uma para as outras não ficarem presas.
async function gravar(cfg, tabela, lote) {
  try { await pedir(cfg, 'POST', `${tabela}?on_conflict=id`, lote); return []; }
  catch (e) {
    if (e.status !== 400) throw e;
    if (lote.length === 1) return [`${tabela}/${lote[0].id}: ${e.message}`];
    const recusadas = [];
    for (const l of lote) recusadas.push(...await gravar(cfg, tabela, [l]));
    return recusadas;
  }
}

// O Supabase devolve no máximo mil linhas por pedido: segue do último id até acabar.
async function idsNoBanco(cfg, tabela) {
  const ids = new Set();
  for (let ultimo = '', pagina; ; ultimo = pagina.at(-1).id) {
    pagina = await pedir(cfg, 'GET', `${tabela}?select=id&order=id&limit=1000${ultimo && `&id=gt.${encodeURIComponent(ultimo)}`}`);
    if (!pagina.length) return ids;
    pagina.forEach(l => ids.add(l.id));
  }
}

async function enviar(cfg) {
  if (!existsSync(COFRE)) throw new Error('não achei o cofre; confira "cofre" em config.local.json');
  const resumo = [], sobras = [];
  let falhou = false;
  for (const tabela of Object.keys(TABELAS)) {
    const { linhas, fora, avisos } = preparar(tabela, lerPasta(TABELAS[tabela].pasta));
    avisos.forEach(a => console.warn(`AVISO ${a}`));
    fora.forEach(f => console.error(`IGNORADA ${f}`));
    resumo.push(`${linhas.length} ${tabela}`);
    if (!cfg) continue;
    const recusadas = [];
    for (const lote of lotes(linhas)) recusadas.push(...await gravar(cfg, tabela, lote));
    recusadas.forEach(r => console.error(`RECUSADA pelo banco ${r}`));
    const banco = await idsNoBanco(cfg, tabela), faltam = linhas.filter(l => !banco.has(l.id)).length;
    resumo[resumo.length - 1] = `${linhas.length - recusadas.length} ${tabela}`;
    if (recusadas.length || faltam) falhou = true;
    if (faltam > recusadas.length) console.error(`FALTA ${tabela}: ${faltam} notas enviadas não estão no banco`);
    const cofre = new Set([...linhas.map(l => l.id), ...fora.map(f => f.slice(tabela.length + 1).split(': ')[0])]);
    sobras.push(...[...banco].filter(id => !cofre.has(id)).map(id => `${tabela}/${id}`));
  }
  if (sobras.length) console.warn(`SÓ NO BANCO (${sobras.length}), fora deste cofre: ${sobras.slice(0, 5).join(', ')}${sobras.length > 5 ? ', ...' : ''}`);
  console.log(`supabase${cfg ? '' : ' (simulação, nada enviado)'}: ${resumo.join(', ')}`);
  if (falhou) process.exitCode = 1;
}

async function remover(cfg, alvo = '') {
  const [, tabela, id] = alvo.match(/^([a-z]+)\/(.+)$/) ?? [];
  if (!Object.hasOwn(TABELAS, tabela ?? '')) throw new Error('use --remover <tabela>/<id>, como noticias/2026-01-05-exemplo');
  if (existsSync(join(COFRE, TABELAS[tabela].pasta, `${id}.md`))) throw new Error(`${alvo} ainda está no cofre e voltaria no próximo envio; apague a nota lá primeiro`);
  const saiu = await pedir(cfg, 'DELETE', `${tabela}?id=eq.${encodeURIComponent(id)}&select=id`);
  if (!saiu.length) throw new Error(`${alvo} não está no banco`);
  console.log(`supabase: ${alvo} saiu do banco`);
}

function autoteste() {
  const nota = parseNota('---\ntitulo: "A: b"\ndata: 2026-01-02\narea: tech\nveredito: PROVÁVEL\nconfianca: 71.5\ncontestado: false\ntags: [tech, ia]\n---\ntexto');
  const { linhas, fora } = preparar('noticias', [{ id: 'x', ...nota }, { id: 'y', meta: {}, corpo: '' }, { id: 'z', meta: { ...nota.meta, data: '2026-02-31' }, corpo: '' }]);
  assert.deepEqual(linhas, [{ id: 'x', data: '2026-01-02', titulo: 'A: b', tags: ['tech', 'ia'], corpo: 'texto', area: 'tech',
    secao: null, veredito: 'PROVÁVEL', confianca: 71.5, contestado: false, checagem: null }]);
  assert.deepEqual(fora, ['noticias/y: falta o campo "data"; falta o campo "area"; falta o campo "titulo"', 'noticias/z: data inválida: 2026-02-31']);
  assert.ok(!('titulo' in preparar('edicoes', [{ id: 'e', meta: { data: '2026-01-02', area: 'ia' }, corpo: '' }]).linhas[0]));
  const guia = { data: '2026-01-02', categoria: 'c', titulo: 't', resumo: 'r' };
  const guias = preparar('guias', [{ id: 'g', meta: { ...guia, rascunho: true }, corpo: '![a](imagens/nao-existe-mesmo.png)' }, { id: 'h', meta: guia, corpo: '' }]);
  assert.deepEqual(guias.linhas.map(l => l.rascunho), [true, false]);
  assert.deepEqual(guias.avisos, ['guias/g: não achei imagens/nao-existe-mesmo.png']);
  assert.equal(preparar('ferramentas', [{ id: 'f', meta: {}, corpo: '' }]).linhas.length, 0);
  assert.deepEqual(lotes([1, 22, 3], 3).map(l => l.length), [2, 1]);
  assert.deepEqual(lotes([]), []);
  const url = 'https://abc.supabase.co', chave = 'sb_secret_x';
  assert.equal(configuracao({}), null);
  assert.deepEqual(configuracao({ SUPABASE_URL: `${url}/`, SUPABASE_SECRET_KEY: chave }), { base: url, chave });
  for (const [u, c] of [[url, ''], ['', chave], [url, 'sb_publishable_x'], ['http://abc.supabase.co', chave], ['https://abc.supabase.co.exemplo.com', chave], ['https://exemplo.com', chave]])
    assert.throws(() => configuracao({ SUPABASE_URL: u, SUPABASE_SECRET_KEY: c }), undefined, `${u} ${c}`);
  // As colunas enviadas têm de existir nas tabelas.
  const sql = readdirSync(caminho('supabase', 'migrations')).sort().map(f => readFileSync(caminho('supabase', 'migrations', f), 'utf8')).join('\n');
  for (const [t, { linha }] of Object.entries(TABELAS)) {
    const colunas = [sql.match(new RegExp(`create table public\\.${t} \\(([\\s\\S]*?)\\n\\);`))[1], ...[...sql.matchAll(new RegExp(`alter table public\\.${t}\\s+add column ([^;]+);`, 'g'))].map(m => `  ${m[1]}`)].join('\n');
    for (const c of Object.keys(linha({ id: 'autoteste', meta: {}, corpo: '' }, () => {}))) assert.match(colunas, new RegExp(`^  ${c} `, 'm'), `${t}.${c} não existe nas migrações`);
  }
  console.log('supabase ok');
}

async function principal(args) {
  if (args[0] === '--simular') return enviar(null);
  if (args.length && args[0] !== '--remover') throw new Error(`opção desconhecida: ${args[0]}`);
  const env = caminho('.env.local');
  if (existsSync(env)) process.loadEnvFile(env);
  const cfg = configuracao(process.env);
  if (!cfg) return console.log('supabase: não configurado, nada enviado (README, "Guardar as pesquisas no banco")');
  return args.length ? remover(cfg, args[1]) : enviar(cfg);
}

const args = process.argv.slice(2);
if (args[0] === '--check') autoteste();
else await principal(args).catch(e => { console.error(`supabase: falhou · ${[e.message, e.cause?.code ?? e.cause?.message].filter(Boolean).join(' · ')}`); process.exitCode = 1; });

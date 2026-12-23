// Gera jornal/index.html a partir das notas do cofre Obsidian (<cofre>/noticias, <cofre>/edicoes, <cofre>/dossies e <cofre>/baker-street).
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
  console.log('parser ok');
  process.exit(0);
}

const notasGuias = lerPasta('baker-street');
const dados = {
  gerado: new Date().toISOString(),
  noticias: lerPasta('noticias'),
  edicoes: lerPasta('edicoes'),
  dossies: lerPasta('dossies'),
  guias: notasGuias.filter(g => !ehRascunho(g.meta)),
};
// `<` escapado para o JSON não fechar a tag <script> se alguma nota tiver "</script>".
const json = JSON.stringify(dados).replace(/</g, '\\u003c');
const html = readFileSync(caminho('jornal', 'template.html'), 'utf8').replace('__DADOS__', () => json);
writeFileSync(caminho('jornal', 'index.html'), html);
console.log(`jornal/index.html: ${dados.noticias.length} notícias, ${dados.edicoes.length} edições, ${dados.dossies.length} dossiês, ${dados.guias.length} guias (${notasGuias.length - dados.guias.length} em rascunho)`);

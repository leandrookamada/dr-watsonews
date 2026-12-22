// Gera jornal/index.html a partir das notas do cofre Obsidian (<cofre>/noticias, <cofre>/edicoes e <cofre>/dossies).
// Uso: node scripts/jornal.mjs   |   node scripts/jornal.mjs --check (só valida o parser)
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { RAIZ, lerPasta, parseNota } from './cofre.mjs';

const caminho = (...p) => join(RAIZ, ...p);

if (process.argv.includes('--check')) {
  const { meta, corpo } = parseNota('---\r\ntitulo: "A: b"\r\nconfianca: 71\r\ncontestado: false\r\ntags: [tech, ia]\r\n---\r\ntexto');
  assert.ok(meta.titulo === 'A: b');
  assert.ok(meta.confianca === 71);
  assert.ok(meta.contestado === false);
  assert.ok(meta.tags.join() === 'tech,ia');
  assert.ok(corpo === 'texto');
  assert.ok(parseNota('\uFEFF---\ntitulo: x\n---\ny').meta.titulo === 'x');
  console.log('parser ok');
  process.exit(0);
}

const dados = {
  gerado: new Date().toISOString(),
  noticias: lerPasta('noticias'),
  edicoes: lerPasta('edicoes'),
  dossies: lerPasta('dossies'),
};
// `<` escapado para o JSON não fechar a tag <script> se alguma nota tiver "</script>".
const json = JSON.stringify(dados).replace(/</g, '\\u003c');
const html = readFileSync(caminho('jornal', 'template.html'), 'utf8').replace('__DADOS__', () => json);
writeFileSync(caminho('jornal', 'index.html'), html);
console.log(`jornal/index.html: ${dados.noticias.length} notícias, ${dados.edicoes.length} edições, ${dados.dossies.length} dossiês`);

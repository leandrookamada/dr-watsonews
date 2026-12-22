// Leitura do cofre Obsidian, compartilhada por jornal.mjs e supabase.mjs.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

export const RAIZ = fileURLToPath(new URL('..', import.meta.url));
// Caminho do cofre: campo "cofre" de config.local.json (fora do git); sem ele, cofre/ dentro do projeto.
const CONFIG = join(RAIZ, 'config.local.json');
const COFRE = existsSync(CONFIG) ? JSON.parse(readFileSync(CONFIG, 'utf8')).cofre : join(RAIZ, 'cofre');

// Frontmatter só no subconjunto que o pipeline escreve: `chave: valor` e listas `[a, b]`.
export function parseNota(texto) {
  // Notas gravadas pelo pipeline externo (PowerShell) podem vir com BOM UTF-8, que quebraria o `^---`.
  const raw = texto.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  const meta = {};
  if (m) {
    for (const linha of m[1].split('\n')) {
      const i = linha.indexOf(':');
      if (i < 0) continue;
      const chave = linha.slice(0, i).trim();
      let v = linha.slice(i + 1).trim();
      if (v.startsWith('[') && v.endsWith(']')) v = v.slice(1, -1).split(',').map(s => s.trim()).filter(Boolean);
      else if (/^-?\d+(\.\d+)?$/.test(v)) v = Number(v);
      else if (v === 'true' || v === 'false') v = v === 'true';
      else v = v.replace(/^(["'])(.*)\1$/, '$2');
      meta[chave] = v;
    }
  }
  return { meta, corpo: m ? raw.slice(m[0].length) : raw };
}

export function lerPasta(pasta) {
  const dir = join(COFRE, pasta);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter(f => f.endsWith('.md'))
    .map(f => ({ id: basename(f, '.md'), ...parseNota(readFileSync(join(dir, f), 'utf8')) }));
}

// Copia o cofre (<cofre>/noticias, <cofre>/edicoes e <cofre>/dossies) para o Supabase. O cofre continua sendo a fonte:
// rodar de novo atualiza as linhas pelo id, sem duplicar. Nota apagada do cofre não é apagada do banco.
// Variáveis de ambiente: SUPABASE_URL (https://<ref>.supabase.co) e SUPABASE_SECRET_KEY (sb_secret_..., nunca no git).
// Uso: node scripts/supabase.mjs   |   --simular (só conta o que enviaria)   |   --check (autoteste)
import assert from 'node:assert/strict';
import { lerPasta, parseNota } from './cofre.mjs';

const TIMEOUT = 60000; // ms por lote
const LOTE = 200;

const comum = n => ({
  id: n.id,
  data: n.meta.data,
  area: n.meta.area,
  tags: Array.isArray(n.meta.tags) ? n.meta.tags : [],
  corpo: n.corpo,
});
const texto = v => (v === undefined || v === '' ? null : String(v));

const TABELAS = {
  noticias: n => ({
    ...comum(n),
    titulo: texto(n.meta.titulo),
    secao: texto(n.meta.secao),
    veredito: texto(n.meta.veredito),
    confianca: Number.isFinite(n.meta.confianca) ? Math.round(n.meta.confianca) : null,
    contestado: n.meta.contestado === true,
    checagem: texto(n.meta.checagem),
  }),
  edicoes: comum,
  dossies: n => ({ ...comum(n), titulo: texto(n.meta.titulo) }),
};

// Nota sem o mínimo fica de fora, com aviso, para não derrubar o lote inteiro.
function problema(linha) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(linha.data ?? '') || Number.isNaN(Date.parse(linha.data))) return 'data ausente ou inválida';
  if (!linha.area) return 'sem área';
  if ('titulo' in linha && !linha.titulo) return 'sem título';
  return null;
}

function preparar(tabela, notas) {
  const linhas = [], fora = [];
  for (const n of notas) {
    const linha = TABELAS[tabela](n);
    const p = problema(linha);
    if (p) fora.push(`${tabela}/${n.id}: ${p}`); else linhas.push(linha);
  }
  return { linhas, fora };
}

async function enviar(base, chave, tabela, linhas) {
  for (let i = 0; i < linhas.length; i += LOTE) {
    const r = await fetch(`${base}/rest/v1/${tabela}?on_conflict=id`, {
      method: 'POST',
      headers: { apikey: chave, 'content-type': 'application/json', prefer: 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify(linhas.slice(i, i + LOTE)),
      signal: AbortSignal.timeout(TIMEOUT),
    });
    if (!r.ok) {
      const t = await r.text();
      let msg = t.slice(0, 300);
      try { const e = JSON.parse(t); msg = [e.code, e.message, e.hint].filter(Boolean).join(' · ') || msg; } catch {}
      throw new Error(`${tabela}: HTTP ${r.status} · ${msg}`);
    }
  }
}

async function principal() {
  const simular = process.argv.includes('--simular');
  const base = (process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '');
  const chave = (process.env.SUPABASE_SECRET_KEY || '').trim();
  if (!simular && (!base || !chave)) throw new Error('defina SUPABASE_URL e SUPABASE_SECRET_KEY');

  const resumo = [];
  for (const tabela of Object.keys(TABELAS)) {
    const { linhas, fora } = preparar(tabela, lerPasta(tabela));
    fora.forEach(f => console.error(`ignorada ${f}`));
    if (!simular) await enviar(base, chave, tabela, linhas);
    resumo.push(`${linhas.length} ${tabela}`);
  }
  console.log(`supabase${simular ? ' (simulação)' : ''}: ${resumo.join(', ')}`);
}

function autoteste() {
  const nota = parseNota('---\ntitulo: "A: b"\ndata: 2026-01-02\narea: tech\nveredito: PROVÁVEL\nconfianca: 71.5\ncontestado: false\ntags: [tech, ia]\n---\ntexto');
  const { linhas, fora } = preparar('noticias', [{ id: 'x', ...nota }, { id: 'y', meta: {}, corpo: '' }]);
  assert.deepEqual(linhas, [{ id: 'x', data: '2026-01-02', area: 'tech', tags: ['tech', 'ia'], corpo: 'texto', titulo: 'A: b',
    secao: null, veredito: 'PROVÁVEL', confianca: 72, contestado: false, checagem: null }]);
  assert.deepEqual(fora, ['noticias/y: data ausente ou inválida']);
  assert.equal(preparar('edicoes', [{ id: 'e', meta: { data: '2026-01-02', area: 'ia' }, corpo: '' }]).linhas.length, 1);
  console.log('supabase ok');
}

if (process.argv.includes('--check')) autoteste();
else await principal().catch(e => { console.error(`supabase: falhou · ${[e.message, e.cause?.code].filter(Boolean).join(' · ')}`); process.exitCode = 1; });

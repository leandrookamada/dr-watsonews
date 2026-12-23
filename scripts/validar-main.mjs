// Diz se o código pode entrar na main sem quebrar o site. Roda em todo pull request (.github/workflows/validar-main.yml).
// Uso: node scripts/validar-main.mjs   (precisa do Chrome ou Chromium; se ele não for achado, defina CHROME=<caminho>)
// Trabalha em uma cópia temporária: não toca no cofre nem no jornal/index.html de quem roda.
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const TMP = mkdtempSync(join(tmpdir(), 'validar-main-'));
const exigir = (ok, msg) => { if (!ok) throw new Error(msg); };

// Só o que está no Git, como a Vercel recebe. Foi o que faltou conferir quando o site caiu.
const arquivos = execFileSync('git', ['ls-files', '-z'], { cwd: RAIZ, encoding: 'utf8' }).split('\0').filter(f => f && existsSync(join(RAIZ, f)));
function copiaLimpa(nome) {
  const dir = join(TMP, nome);
  for (const f of arquivos) cpSync(join(RAIZ, f), join(dir, f));
  return dir;
}
function rodar(cmd, args, opcoes) {
  const r = spawnSync(cmd, args, { encoding: 'utf8', timeout: 120000, maxBuffer: 1 << 28, ...opcoes });
  exigir(!r.error && r.status === 0, `${[cmd, ...args].join(' ')}\n${r.error?.message || r.stderr || r.stdout}`);
  return r;
}

// Uma nota fictícia de cada tipo.
const F = '\n\nTexto com **negrito-de-teste**.\n';
const ficha = () => readFileSync(join(RAIZ, 'scripts', 'jornal.mjs'), 'utf8').match(/const SECOES = \[([\s\S]*?)\];/)[1].match(/'[^']+'/g).map(s => `## ${s.slice(1, -1)}${F}`).join('\n');
const NOTAS = [
  ['noticias', '2026-01-05-teste', 'n', 'Notícia de teste', () => `area: tech\nsecao: Cybersecurity\nveredito: PROVÁVEL\nconfianca: 72\ncontestado: false\nchecagem: dupla\ntags: [tech]\n---${F}\nEdição: [[2026-01-05-tech]]\n`],
  ['edicoes', '2026-01-05-tech', 'e', '', () => `area: tech\ntags: [tech]\n---${F}\n- [[2026-01-05-teste]]\n`],
  ['dossies', '2026-01-05-dossie', 'd', 'Dossiê de teste', () => `area: tech\ntags: [tech]\n---\n## Resumo${F}`],
  ['ferramentas', '2026-01-05-ferramenta', 'f', 'Ferramenta de teste', () => `area: ferramentas\ncategoria: Web e APIs\nresumo: "Resumo"\nversao: "1.0"\nlicenca: "MIT"\nrecomendacao: ADOTAR\nnota: 4.4\nlab: real\ntags: [ferramentas]\n---\n${ficha()}`],
  ['baker-street', '2026-01-05-guia', 'g', 'Guia de teste', () => `categoria: Agentes\nresumo: "Resumo"\ntags: [agentes]\n---\n## Primeiro passo${F}`],
  ['baker-street', '2026-01-05-rascunho', '', 'Rascunho de teste', () => `categoria: Agentes\nresumo: "Resumo"\nrascunho: true\n---${F}`],
];

const CHROME = [process.env.CHROME, '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/pw-browsers/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'].find(c => c && existsSync(c));
// Devolve o que a pessoa vê: o HTML depois do JavaScript, sem os blocos <script> (os dados embutidos têm todos os títulos).
function abrir(pagina, rota) {
  const r = rodar(CHROME, ['--headless', '--no-sandbox', '--disable-gpu', '--enable-logging=stderr', `--user-data-dir=${join(TMP, 'chrome')}`,
    '--virtual-time-budget=10000', '--dump-dom', pathToFileURL(pagina).href + rota]);
  const erro = r.stderr.match(/Uncaught[^\n]*/);
  exigir(!erro, `erro de JavaScript em ${rota}: ${erro?.[0]}`);
  return r.stdout.replace(/<script[\s\S]*?<\/script>/g, '');
}

const etapas = {
  'Testes dos scripts'() {
    const comTeste = arquivos.filter(f => f.endsWith('.mjs') && f !== 'scripts/validar-main.mjs' && readFileSync(join(RAIZ, f), 'utf8').includes("'--check'"));
    exigir(comTeste.length, 'nenhum script com --check');
    for (const f of comTeste) rodar(process.execPath, [f, '--check'], { cwd: RAIZ });
    return `${comTeste.length} scripts`;
  },

  'Jornal abre no navegador'() {
    exigir(CHROME, 'não achei o Chrome; defina CHROME=<caminho>');
    const dir = copiaLimpa('pagina');
    for (const [pasta, id, , titulo, resto] of NOTAS) {
      mkdirSync(join(dir, 'cofre', pasta), { recursive: true });
      writeFileSync(join(dir, 'cofre', pasta, `${id}.md`), `---\n${titulo && `titulo: "${titulo}"\n`}data: 2026-01-05\n${resto()}`);
    }
    rodar(process.execPath, ['scripts/jornal.mjs'], { cwd: dir });
    const pagina = join(dir, 'jornal', 'index.html');
    const capa = abrir(pagina, '#/');
    exigir(capa.includes('Notícia de teste'), 'a capa não mostra a notícia');
    exigir(!abrir(pagina, '#/baker-street').includes('Rascunho de teste'), 'um guia em rascunho apareceu na página');
    const comTela = NOTAS.filter(n => n[2]);
    for (const [pasta, id, letra, titulo] of comTela) {
      const html = abrir(pagina, `#/${letra}/${id}`);
      exigir(html.includes(titulo) && html.includes('<strong>negrito-de-teste</strong>'), `a tela de ${pasta} não mostra a nota`);
    }
    return `capa e ${comTela.length} tipos de nota`;
  },

  'Deploy da main'() {
    const arq = join(RAIZ, 'vercel.json');
    const v = existsSync(arq) ? JSON.parse(readFileSync(arq, 'utf8')) : {};
    const auto = v.git?.deploymentEnabled;
    if (auto === false || auto?.main === false) return 'automático desligado, o merge não mexe no site';
    // Ligado: o que a Vercel montaria só com o Git precisa ter a página, e com notícias.
    const dir = copiaLimpa('deploy');
    if (v.buildCommand) rodar(v.buildCommand, [], { cwd: dir, shell: true });
    const saida = v.outputDirectory ?? (existsSync(join(dir, 'public')) ? 'public' : '.');
    const pagina = join(dir, saida, 'index.html');
    exigir(existsSync(pagina), `o merge publicaria o site sem página inicial (404): não existe index.html em "${saida}"`);
    const dados = readFileSync(pagina, 'utf8').match(/<script id="dados"[^>]*>([\s\S]*?)<\/script>/);
    exigir(dados && JSON.parse(dados[1]).noticias?.length, 'o merge publicaria um jornal sem nenhuma notícia');
    return `${JSON.parse(dados[1]).noticias.length} notícias`;
  },
};

try {
  for (const [nome, etapa] of Object.entries(etapas)) {
    try { console.log(`ok     ${nome}: ${etapa()}`); }
    catch (e) { console.error(`FALHOU ${nome}: ${e.message.trim()}`); process.exitCode = 1; }
  }
} finally {
  rmSync(TMP, { recursive: true, force: true, maxRetries: 5 });
}
console.log(process.exitCode ? '\nNão faça o merge: corrija o que falhou.' : '\nPode entrar na main.');

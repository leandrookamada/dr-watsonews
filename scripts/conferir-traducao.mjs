// Regras da versão em inglês: o que não muda em relação ao original e como isso é conferido. Usadas por traducao.mjs e jornal.mjs.
// A tradução fica em <cofre>/en/<pasta>/<id>.en.md e só traz o texto: data, veredito, confiança, tags e fontes vêm sempre da original.
import { createHash } from 'node:crypto';
import { ehRascunho } from './cofre.mjs';

// Campos do frontmatter que se traduzem, por pasta do cofre.
export const CAMPOS = { noticias: ['titulo'], edicoes: [], dossies: ['titulo'], ferramentas: ['titulo', 'resumo'], 'baker-street': ['titulo', 'resumo', 'categoria'] };

// Nomes fixos. No arquivo traduzido eles continuam em português, porque o código reconhece as notas por eles; a página mostra o nome em inglês.
export const NOMES = {
  // notícias
  'O que aconteceu': 'What happened', 'Contexto': 'Background', 'O que ainda não se sabe': 'What is still unknown', 'Próximos passos': 'What happens next',
  'Cobertura anterior': 'Earlier coverage', 'Evidências': 'Evidence', 'Red flags': 'Red flags',
  // edições e áreas
  'Destaques': 'Highlights', 'Descartado': 'Discarded', 'Cybersecurity': 'Cybersecurity', 'Ciência da Computação': 'Computer Science', 'Brasil': 'Brazil', 'Internacional': 'International',
  'Modelos e lançamentos': 'Models and releases', 'Pesquisa e arquiteturas': 'Research and architectures', 'Ferramentas e infraestrutura': 'Tools and infrastructure',
  'Ransomware e extorsão': 'Ransomware and extortion', 'Vazamentos e venda de acesso': 'Leaks and access sales', 'Fóruns e mercados': 'Forums and markets', 'Ferramentas e TTPs': 'Tools and TTPs',
  // fichas de ferramenta: seções e categorias
  'Em 30 segundos': 'In 30 seconds', 'Ficha técnica': 'Technical sheet', 'Uso autorizado': 'Authorized use', 'Como funciona por dentro': 'How it works inside', 'Instalação segura': 'Safe installation',
  'Laboratório': 'Lab', 'Tutorial passo a passo': 'Step-by-step tutorial', 'Limites e falsos resultados': 'Limits and false results', 'Como detectar e se defender': 'How to detect it and defend yourself',
  'Avaliação': 'Assessment', 'Alternativas': 'Alternatives', 'Cola rápida': 'Cheat sheet', 'Para praticar': 'Practice', 'Fontes': 'Sources', 'Como esta ficha foi feita': 'How this sheet was made',
  'Reconhecimento e varredura': 'Reconnaissance and scanning', 'Web e APIs': 'Web and APIs', 'Redes e tráfego': 'Networks and traffic', 'Senhas e credenciais': 'Passwords and credentials',
  'Exploração e pós-exploração': 'Exploitation and post-exploitation', 'Active Directory e identidade': 'Active Directory and identity', 'Cloud e contêineres': 'Cloud and containers',
  'Wireless e hardware': 'Wireless and hardware', 'Engenharia reversa': 'Reverse engineering', 'Forense e resposta': 'Forensics and response', 'Detecção e defesa': 'Detection and defense',
  // guias
  'No fim, você tem': 'By the end, you will have', 'Antes de começar': 'Before you start', 'Se der errado': 'If something goes wrong',
  'Agentes': 'Agents', 'Ambientes': 'Environments', 'Rotinas': 'Routines', 'Geral': 'General',
  // marcas no começo de um parágrafo
  'Por que importa:': 'Why it matters:', 'Contestado:': 'Disputed:', 'Opinião externa:': 'External opinion:', 'Recomendação:': 'Recommendation:',
  // vereditos e recomendações
  'CONFIRMADO': 'CONFIRMED', 'PROVÁVEL': 'LIKELY', 'EXAGERADO': 'EXAGGERATED', 'NÃO VERIFICÁVEL': 'UNVERIFIABLE', 'BULLSHIT': 'BULLSHIT', 'CONTESTADO': 'DISPUTED',
  'ADOTAR': 'ADOPT', 'EXPERIMENTAR': 'TRY', 'SITUACIONAL': 'SITUATIONAL', 'EVITAR': 'AVOID',
};
const SELOS = Object.keys(NOMES).filter(n => n === n.toUpperCase()), MARCAS = Object.keys(NOMES).filter(n => n.endsWith(':'));
export const TITULOS = Object.keys(NOMES).filter(n => !SELOS.includes(n) && !MARCAS.includes(n));
// A página procura estas seções pelo começo do título ("Evidências adicionais" também conta).
const RECONHECIDA = /^(Evidências|Red flags|Destaques|Descartado|Em 30 segundos|No fim, você tem|Antes de começar)/i;

// Só o que se traduz entra na conta: mudar a nota, uma tag ou publicar um guia não desatualiza a tradução.
export const hashOrigem = (pasta, { meta, corpo }) =>
  'h' + createHash('sha256').update(JSON.stringify([...CAMPOS[pasta].map(k => String(meta[k] ?? '')), corpo.trim()])).digest('hex').slice(0, 15);

// ---------- Partes que não mudam ----------
const CERCA = '^[ \\t]*(`{3,}|~{3,})[^\\n]*\\n(?:[\\s\\S]*?^[ \\t]*\\1[`~]*[ \\t]*$|[\\s\\S]*(?![\\s\\S]))';
const EM_LINHA = '`[^`\\n]+`', TAG = '<!--[\\s\\S]*?-->|<\\/?[A-Za-z][\\w-]*(?:\\s[^<>]*)?\\/?>', DESTINO = '\\]\\([^)\\s]+\\)';
const TEXTO_DE_TAG = /\s(?:aria-label|alt|title)="([^"]*)"/g; // atributos com texto para gente ler

// Trechos fixos do corpo, como [início, fim]: blocos de código e tags HTML. O texto dentro de um atributo como aria-label fica de fora.
function trechosFixos(corpo, extra = '') {
  const t = [];
  for (const m of corpo.matchAll(new RegExp([CERCA, EM_LINHA, TAG, extra].filter(Boolean).join('|'), 'gm'))) {
    if (/^`[^`]/.test(m[0])) continue;
    let i = m.index;
    if (m[0][0] === '<') for (const a of m[0].matchAll(TEXTO_DE_TAG)) { const fim = m.index + a.index + a[0].length - 1; t.push([i, fim - a[1].length]); i = fim; }
    t.push([i, m.index + m[0].length]);
  }
  // Vizinhos separados só por espaço viram um trecho só: um desenho em SVG tem centenas de tags.
  return t.reduce((s, [a, b]) => { const u = s.at(-1); if (u && !corpo.slice(u[1], a).trim()) u[1] = b; else s.push([a, b]); return s; }, []);
}
function trocar(corpo, trechos, por) {
  let saida = '', i = 0;
  trechos.forEach(([a, b], n) => { saida += corpo.slice(i, a) + por(corpo.slice(a, b), n); i = b; });
  return saida + corpo.slice(i);
}
// O tradutor recebe ⟦1⟧ no lugar de cada trecho fixo. Assim, código e desenho não passam por ele, e não há como mudarem.
export const guardarFixos = corpo => trocar(corpo, trechosFixos(corpo), (_, n) => `⟦${n + 1}⟧`);
export function devolverFixos(texto, corpo) {
  const fixos = trechosFixos(corpo).map(([a, b]) => corpo.slice(a, b)), vistos = [...texto.matchAll(/⟦(\d+)⟧/g)].map(m => +m[1]);
  const faltam = fixos.map((_, i) => i + 1).filter(i => vistos.filter(v => v === i).length !== 1);
  if (faltam.length || vistos.length !== fixos.length) throw new Error(`cada marcador ⟦n⟧ tem de aparecer uma vez só (confira ${faltam.slice(0, 5).map(i => `⟦${i}⟧`).join(', ') || 'os que sobraram'})`);
  return texto.replace(/⟦(\d+)⟧/g, (_, n) => fixos[n - 1]);
}
// Para a página não carregar duas vezes o que é igual: ⟦início,tamanho⟧ aponta para o texto do original.
export const compactar = (corpo, original) => trocar(corpo, trechosFixos(corpo, DESTINO), t => {
  const i = t.length > 24 ? original.indexOf(t) : -1;
  return i < 0 ? t : `⟦${i},${t.length}⟧`;
});

// ---------- Números ----------
const lista = s => s.split(' ');
const MESES = {
  pt: lista('janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro'),
  en: lista('January February March April May June July August September October November December'),
};
const EXTENSO = {
  pt: { um: 1, uma: 1, primeiro: 1, primeira: 1, dois: 2, duas: 2, segundo: 2, segunda: 2, três: 3, terceiro: 3, terceira: 3, quatro: 4, quarto: 4, quarta: 4, cinco: 5, quinto: 5, quinta: 5, seis: 6, sexto: 6, sexta: 6,
    sete: 7, sétimo: 7, sétima: 7, oito: 8, oitavo: 8, oitava: 8, nove: 9, nono: 9, nona: 9, dez: 10, décimo: 10, décima: 10, onze: 11, doze: 12, treze: 13, quatorze: 14, catorze: 14, quinze: 15, dezesseis: 16, dezessete: 17, dezoito: 18, dezenove: 19,
    vinte: 20, trinta: 30, quarenta: 40, cinquenta: 50, sessenta: 60, setenta: 70, oitenta: 80, noventa: 90, cem: 100, mil: 1000, xix: 19, xx: 20, xxi: 21 },
  en: { one: 1, first: 1, two: 2, second: 2, twice: 2, three: 3, third: 3, four: 4, fourth: 4, five: 5, fifth: 5, six: 6, sixth: 6, seven: 7, seventh: 7, eight: 8, eighth: 8, nine: 9, ninth: 9, ten: 10, tenth: 10,
    eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90, hundred: 100, thousand: 1000 },
};
const GRANDEZA = {
  pt: { mil: 3, mi: 6, milhão: 6, milhões: 6, bi: 9, bilhão: 9, bilhões: 9, tri: 12, trilhão: 12, trilhões: 12 },
  en: { thousand: 3, mn: 6, million: 6, bn: 9, billion: 9, tn: 12, trillion: 12 },
};
const COLADA = { k: 3, K: 3, M: 6, B: 9 }; // "128k", "8B": igual nos dois idiomas
// Em português, 1.500 é mil e quinhentos, e 1,5 é um e meio. Em inglês é o contrário. Aqui os dois viram "1500" e "1.5".
function valor(t, lingua) {
  if (lingua === 'pt') {
    if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replaceAll('.', '').replace(',', '.');
    else if (/^\d+,\d+$/.test(t)) t = t.replace(',', '.');
  } else if (/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(t)) t = t.replaceAll(',', '');
  return t.replace(/^0+(?=\d)/, '');
}
function vezes(v, casas) {
  const [i, f = ''] = v.split('.'), resto = f.slice(casas).replace(/0+$/, '');
  return (i + f.padEnd(casas, '0').slice(0, casas)).replace(/^0+(?=\d)/, '') + (resto && '.' + resto);
}
// Cada número do texto, com as leituras possíveis dele.
function numeros(texto, lingua) {
  const palavras = Object.keys(GRANDEZA[lingua]).sort((a, b) => b.length - a.length).join('|');
  texto = texto.replace(/\b(\d{1,2})(?::(\d{2}))?\s?([ap])\.?m\b\.?/gi, (_, h, m, p) => `${h % 12 + (/p/i.test(p) ? 12 : 0)}${m ? ':' + m : ''}`)
    .replace(/\b(\d{1,2})[h:](\d{2})\b(?!:)/g, (_, h, m) => m === '00' ? h : `${h} ${m}`);
  const achados = [...texto.matchAll(new RegExp(`(\\d+(?:[.,]\\d+)*)(?:\\s?(${palavras})(?![\\p{L}\\d])|([kKMB])(?![\\p{L}\\d]))?`, 'gu'))].map(m => {
    const v = valor(m[1], lingua), casas = GRANDEZA[lingua][m[2]] || COLADA[m[3]] || 0, simples = /^\d+(\.\d+)?$/.test(v);
    const leituras = [casas && simples ? vezes(v, casas) : v];
    // Versão e número de lei não têm separador de milhar: "kernel 5.100", "Lei 14.155/2021".
    if (v !== m[1] && !casas && (/(?:\bv|vers[ãõ]\S*|kernel|release|build|lei|decreto|portaria|resolução|medida provisória|n[º°.]+|\b(?:PL|PEC|MP|ADI|ADPF|RE|HC))\s*$/i.test(texto.slice(Math.max(0, m.index - 20), m.index)) || /^\/\d/.test(texto.slice(m.index + m[0].length)))) leituras.push(m[1]);
    return { escrito: m[0].trim(), leituras, v, simples, casas, i: m.index, fim: m.index + m[0].length };
  });
  // "de 10 a 20 mil": a grandeza pode valer para os dois.
  achados.forEach((n, k) => { const p = achados[k + 1]; if (p?.casas && !n.casas && n.simples && /^\s?(?:a|e|ou|to|and|or|[-–—])\s?(?:R\$|US\$|[$€£])?\s?$/.test(texto.slice(n.fim, p.i))) n.leituras.push(vezes(n.v, p.casas)); });
  const meses = MESES[lingua].flatMap((m, i) => [...texto.matchAll(new RegExp(`(?<!\\p{L})${m}(?!\\p{L})`, lingua === 'pt' ? 'giu' : 'gu'))].map(() => String(i + 1)));
  const extenso = [...texto.toLowerCase().matchAll(/\p{L}+/gu)].map(m => EXTENSO[lingua][m[0]]).filter(Boolean).map(String);
  return { achados, meses, extenso };
}
// Tira das duas listas o que casa e devolve o que sobrou em cada uma.
function sobras(a, b, casa = (x, y) => x === y) {
  const resto = [...b];
  return [a.filter(x => { const i = resto.findIndex(y => casa(x, y)); if (i < 0) return true; resto.splice(i, 1); return false; }), resto];
}
function errosDeNumeros(o, t) {
  const pt = numeros(o, 'pt'), en = numeros(t, 'en'), e = (n, x) => n.leituras.includes(x);
  let [faltam, extras] = sobras(pt.achados, en.achados, (x, y) => x.leituras.some(l => e(y, l)));
  let [mesPt, mesEn] = sobras(pt.meses, en.meses);
  [faltam, mesEn] = sobras(faltam, mesEn, e); // 21/12 virou December 21
  [extras, mesPt] = sobras(extras, mesPt, e);
  const [extPt, extEn] = sobras(pt.extenso, en.extenso); // 2 virou "two", ou o contrário
  [faltam] = sobras(faltam, extEn, e);
  [extras] = sobras(extras, extPt, e);
  return [...faltam.map(n => `o número ${n.escrito} não está na tradução`), ...extras.map(n => `o número ${n.escrito} não está no original`),
    ...mesPt.map(m => `o mês ${MESES.pt[m - 1]} não está na tradução`), ...mesEn.filter(m => m !== '5').map(m => `o mês ${MESES.en[m - 1]} não está no original`)]; // "May" também é verbo
}

// ---------- Conferência ----------
// Separa o corpo em listas do que tem de ser igual e no texto corrido que sobra.
function partes(corpo) {
  const p = { codigo: [], emLinha: [], tags: [], links: [], urls: [], cves: [], desarmados: [] };
  const tirar = (re, chave, ler = m => m[0], deixar = () => ' ') => { corpo = corpo.replace(re, (...a) => { p[chave].push(ler(a)); return deixar(a); }); };
  tirar(new RegExp(CERCA, 'gm'), 'codigo', m => m[0].trim());
  tirar(new RegExp(EM_LINHA, 'g'), 'emLinha');
  tirar(new RegExp(TAG, 'g'), 'tags', m => m[0].replace(TEXTO_DE_TAG, ''), m => ' ' + [...m[0].matchAll(TEXTO_DE_TAG)].map(a => a[1]).join(' ') + ' ');
  p.titulos = [...corpo.matchAll(/^(#{1,6})[ \t]+(.+?)[ \t]*$/gm)].map(m => [m[1].length, m[2]]);
  tirar(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, 'links', m => m[1].replace(/\\$/, '').trim(), m => m[2] || ' ');
  tirar(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g, 'urls', m => m[1], () => '] ');
  tirar(/https?:\/\/[^\s<>")\]]+/g, 'urls', m => m[0].replace(/[.,;:!?]+$/, ''));
  tirar(/\S*(?:hxxp|\[\.\])\S*/g, 'desarmados', m => m[0].replace(/^[("“]+|[)"”.,;:]+$/g, ''));
  tirar(/\bCVE-\d{4}-\d{4,}/gi, 'cves', m => m[0].toUpperCase());
  p.selos = [...corpo.matchAll(new RegExp(`(?<!\\p{L})(?:${SELOS.join('|')})(?!\\p{L})`, 'gu'))].map(m => m[0]);
  p.marcas = MARCAS.flatMap(m => [...corpo.matchAll(new RegExp(`^(?:\\*\\*)?${m}`, 'gm'))].map(() => m)).concat([...corpo.matchAll(/^Edição:/gm)].map(() => 'Edição:'));
  p.tabelas = [...corpo.matchAll(/^[ \t]*\|.*$/gm)].map(m => m[0].split(/(?<!\\)\|/).length);
  p.itens = [...corpo.matchAll(/^[ \t]*(?:[-*+]|\d+[.)])[ \t]+/gm)].length;
  p.citacoes = [...corpo.matchAll(/^>.*(?:\n>.*)*/gm)].length;
  p.aspas = [...corpo.matchAll(/["“”«»]/g)].length;
  // Só parágrafo de texto: título, item, tabela e citação já foram contados, e uma linha em branco a mais depois deles não muda nada.
  p.paragrafos = corpo.replace(/^(?:#{1,6}[ \t]|[ \t]*(?:[-*+]|\d+[.)])[ \t]|[ \t]*\||>).*$/gm, '').split(/\n(?:[ \t]*\n)+/).filter(x => x.trim()).length;
  p.texto = corpo;
  // Nome de produto e domínio são iguais nos dois idiomas: OpenSSH, RC4, Node.js.
  p.nomes = new Set([...corpo.matchAll(/(?<![\p{L}\d])(?:[A-Za-z][A-Za-z\d]*(?:[a-z][A-Z]|[A-Za-z]\d)[A-Za-z\d]*|[A-Za-z][\w-]*(?:\.[A-Za-z][\w-]+)+)(?![\p{L}\d])/gu)].map(m => m[0]));
  return p;
}
const curto = s => { s = String(s).replace(/\s+/g, ' '); return s.length > 60 ? s.slice(0, 57) + '…' : s; };
function iguais(nome, a, b, emOrdem = false) {
  if (emOrdem && a.length === b.length) { const i = a.findIndex((x, k) => x !== b[k]); return i < 0 ? [] : [`${nome} diferente: ${curto(a[i])}`]; }
  const [faltam, extras] = sobras(a, b);
  return [...faltam.slice(0, 3).map(x => `${nome} do original que falta: ${curto(x)}`), ...extras.slice(0, 3).map(x => `${nome} que não está no original: ${curto(x)}`)];
}
const contar = (texto, palavras) => [...texto.toLowerCase().matchAll(/\p{L}+/gu)].filter(m => palavras.includes(m[0])).length;
const pareceIngles = t => contar(t, lista('the of and to in is that for with was are on')) >= contar(t, lista('de que não para uma com os dos das em é por'));

export function errosDaTraducao(pasta, original, traducao) {
  const erros = CAMPOS[pasta].filter(k => original.meta[k] && !String(traducao.meta[k] ?? '').trim()).map(k => `falta o campo "${k}"`);
  const o = partes(original.corpo.trim()), t = partes(traducao.corpo.trim());
  if (t.titulos.length !== o.titulos.length) erros.push(`o original tem ${o.titulos.length} títulos e a tradução, ${t.titulos.length}`);
  else o.titulos.forEach(([nivel, nome], i) => {
    const [n, novo] = t.titulos[i], fixo = Object.hasOwn(NOMES, nome), numero = s => s.match(/^\d+\./)?.[0];
    if (n !== nivel) erros.push(`o título "${curto(novo)}" mudou de nível`);
    else if (fixo ? novo !== nome : nome.match(RECONHECIDA)?.[0] !== novo.match(RECONHECIDA)?.[0]) erros.push(`o título "${curto(nome)}" tem de ficar em português, porque a página reconhece a seção por ele`);
    else if (numero(nome) !== numero(novo)) erros.push(`o título "${curto(nome)}" perdeu o número`);
  });
  erros.push(...iguais('bloco de código', o.codigo, t.codigo, true), ...iguais('código', o.emLinha, t.emLinha), ...iguais('tag HTML', o.tags, t.tags, true),
    ...iguais('[[link]]', o.links, t.links, pasta === 'edicoes'), ...iguais('endereço', o.urls, t.urls), ...iguais('indicador', o.desarmados, t.desarmados), // a edição define a ordem da capa
    ...iguais('CVE', o.cves, t.cves), ...iguais('selo', o.selos, t.selos), ...iguais('marca', o.marcas, t.marcas));
  if (o.tabelas.join() !== t.tabelas.join()) erros.push('as tabelas têm linhas ou colunas diferentes');
  for (const [k, nome] of [['itens', 'itens de lista'], ['citacoes', 'blocos de citação ou aviso (>)'], ['aspas', 'aspas'], ['paragrafos', 'parágrafos']]) if (o[k] !== t[k]) erros.push(`o original tem ${o[k]} ${nome} e a tradução, ${t[k]}`);
  const campos = m => CAMPOS[pasta].map(k => m[k] ?? '').join('\n') + '\n';
  erros.push(...errosDeNumeros(campos(original.meta) + o.texto, campos(traducao.meta) + t.texto));
  erros.push(...[...o.nomes].filter(n => !t.nomes.has(n)).slice(0, 3).map(n => `nome do original que falta: ${n}`));
  const a = o.texto.trim().length, b = t.texto.trim().length;
  if (a > 300 && (b < a * .5 || b > a * 1.7)) erros.push(`o tamanho não combina: ${a} caracteres no original e ${b} na tradução`);
  if (!pareceIngles(t.texto)) erros.push('o texto parece estar em português');
  return erros;
}

// Situação de uma tradução. Só "pronta" vai para a página.
export function situacao(pasta, original, traducao) {
  if (!traducao) return { estado: 'falta', erros: [] };
  if (String(traducao.meta.origem ?? '') !== hashOrigem(pasta, original)) return { estado: 'mudou', erros: ['o original mudou depois da tradução'] };
  const erros = errosDaTraducao(pasta, original, traducao);
  if (erros.length) return { estado: 'invalida', erros };
  // Guia só sai com "rascunho: false" escrito por uma pessoa. Nas outras pastas, rascunho serve para segurar uma tradução.
  const espera = pasta === 'baker-street' ? String(traducao.meta.rascunho ?? '').trim().toLowerCase() !== 'false' : ehRascunho(traducao.meta);
  return { estado: espera ? 'espera' : 'pronta', erros };
}

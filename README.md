# Dr. Watsonews 🕵️

> "Elementar, meu caro... espera, isso aqui é release de marketing."

Dr. Watsonews é um briefing diário de notícias com checagem de fatos, que roda inteiro dentro do [Claude Code](https://claude.com/claude-code) com uma assinatura Claude Pro: sem API keys, sem servidor, sem banco de dados. A premissa é a de que quem faz o trabalho pesado são os coadjuvantes de Sherlock: **Lestrade** separa o joio, **Watson** vai atrás das fontes primárias e **Mycroft**, o irmão cético, procura o que está errado.

O resultado são notas em um cofre [Obsidian](https://obsidian.md) (uma por notícia, com veredito, evidências e red flags) e uma página de jornal em HTML para ler no navegador.

**As notícias publicadas ficam em outro repositório: [O Giro do Watson](https://github.com/leandrookamada/giro-do-watson).** Este aqui guarda só o código e o método.

## Inspiração e créditos

A ideia vem do [frank_investigator](https://github.com/akitaonrails/frank_investigator), de akitaonrails: extrair alegações, seguir citações até a fonte primária, classificar a autoridade das fontes, tratar veículos do mesmo grupo editorial como uma voz só, caçar manipulação e decidir por consenso.

**Nenhum código do Frank foi copiado.** Este projeto reimplementa a ideia do zero com subagentes do Claude Code, e o "consenso multi-modelo" vira consenso entre subagentes com papéis diferentes.

## Como funciona

```
scripts/coletar.mjs          baixa os feeds da área (sem LLM, sem gastar tokens)
        |
        v
Lestrade (Haiku)             tria, agrupa, remove repetidas, marca risco: baixo | alto
        |
        +--> Watson (Sonnet)    fonte primária + corroboração independente
        +--> Mycroft (Sonnet)   cético: hype, falácia, estatística torta
             (cada um julga sem ver o parecer do outro)
        +--> scripts/segunda-opiniao.mjs   só risco alto: Gemini, Groq ou Kimi
        |
        v
Consenso (sessão principal)  aplica as regras e define veredito + confiança
        |
        v
<cofre>                      vault Obsidian: notícias + nota de edição do dia
        |
        v
scripts/jornal.mjs  -->  jornal/index.html
```

1. **Coleta.** O script baixa os feeds listados em `areas/<área>.md`, filtra pela janela de tempo e descarta links que já estão no cofre.
2. **Triagem.** Lestrade filtra pelo escopo da área, agrupa a mesma história entre veículos e marca o risco.
3. **Verificação.** Watson e Mycroft recebem só título, alegações e URLs, e julgam de forma independente. Nas histórias de risco alto, um modelo fora da família Claude (Gemini, Groq ou Kimi, nessa ordem) julga as evidências do Watson: é a opinião externa.
4. **Consenso.** Se os dois discordam por um nível, vale o pior; por dois ou mais, vale o pior e a história fica `contestado`. Fontes só de nível baixo, ou todas do mesmo grupo editorial, rebaixam o veredito. A opinião externa nunca melhora o veredito; se for dois ou mais níveis pior, a história fica `contestado`.
5. **Cofre e jornal.** Cada história aprovada vira uma nota; `BULLSHIT` e `NÃO VERIFICÁVEL` vão só para a tabela "Descartado" da edição. No fim, o jornal é regerado.

### Escala de veredito

Do melhor para o pior: `CONFIRMADO` > `PROVÁVEL` > `EXAGERADO` > `NÃO VERIFICÁVEL` > `BULLSHIT`.

O veredito julga os **fatos**. Manchete exagerada sobre fato verdadeiro não derruba o veredito: vira red flag, e o título é reescrito. Se a fonte primária de uma alegação central não pôde ser lida (paywall, 403), o teto é `PROVÁVEL`. Sem evidência, o veredito é `NÃO VERIFICÁVEL`, nunca um palpite.

### Caminho rápido para economizar cota

Histórias de **risco baixo** (fonte primária, 2+ grupos independentes, sem fonte anônima, estatística ou acusação) passam só pelo Watson. Se ele não der `CONFIRMADO`, o Mycroft entra em seguida. Histórias de risco alto vão sempre para os dois. A nota registra `checagem: simples` ou `dupla`.

## Áreas

| Área | Escopo | Seções |
|---|---|---|
| `tech` | Ciência da Computação e Cybersecurity | Cybersecurity, Ciência da Computação |
| `politica` | Política do Brasil e internacional | Brasil, Internacional |
| `ia` | IA acadêmica: modelos, arquiteturas, papers e infraestrutura | Modelos e lançamentos, Pesquisa e arquiteturas, Ferramentas e infraestrutura |
| `darkweb` | Radar do submundo do cibercrime (sem checagem) | Ransomware e extorsão, Vazamentos e venda de acesso, Fóruns e mercados, Ferramentas e TTPs |
| `ferramentas` | Estudo e avaliação de ferramentas de hacking, uso white hat (sob demanda, com `/ferramenta`) | Uma ficha por ferramenta, agrupada por categoria |

A área `tech` também coleta do GitHub: advisories revisados do GitHub Advisory Database (critical e high), releases de segurança de projetos-chave (Node.js, OpenSSL, curl, Kubernetes), o GitHub Security Lab e repositórios novos de PoC de CVE (tratados só como sinal, nunca como prova de exploração).

A área `ia` coleta blogs de laboratórios (OpenAI, Google DeepMind, Microsoft Research, Qwen e outros), a curadoria diária de papers do Hugging Face (ordenada por votos), os modelos em alta no Hugging Face, releases de vLLM e Transformers e newsletters técnicas. As checagens extras tratam benchmark autodeclarado, "open source" × pesos abertos, preprint sem revisão e demonstração × disponibilidade real.

A área `politica` tem checagens extras: etapa institucional (comissão × plenário, liminar × plenário, denúncia × condenação), números oficiais, pesquisas eleitorais, fontes anônimas e comparação de enquadramento entre veículos de perfis diferentes.

A área `darkweb` está em **modo radar**: mostra o que está acontecendo no submundo, sem checagem de fatos. Não usa Tor nem crawler: lê rastreadores públicos de leak sites (ransomware.live, RansomLook), anúncios de vazamento (Dark Web Informer, DataBreaches.net) e blogs de empresas de inteligência de ameaças. Pula Watson, Mycroft e a opinião externa, e grava só uma nota de edição por dia, com tudo atribuído ("o grupo X alega", "segundo a empresa Y"). As vítimas aparecem só em números agregados, sem nome, e indicadores vão desarmados. O único acesso à rede é a coleta dos feeds; no modo radar, nenhum agente abre os links dos itens. Para tirar até esses acessos da sua máquina, marque a área com `Execução: só nuvem` (ver "Rodar em nuvem" abaixo).

**Para criar uma área nova**, adicione `areas/<nome>.md` com as mesmas seções dos arquivos existentes: Escopo, Seções do briefing, Tags de assunto, Checagens extras e Fontes (tabelas com feed e nível de autoridade). Depois é só rodar `/elementar <nome>`.

## Requisitos

- [Claude Code](https://claude.com/claude-code) com uma assinatura Claude (o plano Pro basta).
- Node.js 22 ou superior. Os scripts usam só a biblioteca padrão, sem `npm install`.
- Opcional: [Obsidian](https://obsidian.md), para navegar pelo cofre.
- Opcional: variável `GITHUB_TOKEN` com um token **só de leitura**, para a coleta usar a API do GitHub com limite maior (sem ela, funciona com o limite público de 60 requisições/hora).
- Opcional: `GEMINI_API_KEY` ([Google AI Studio](https://aistudio.google.com/apikey)) e/ou `GROQ_API_KEY` ([GroqCloud](https://console.groq.com/keys)), ambas com cota gratuita, para a opinião externa. Sem elas, o pipeline segue sem essa etapa. Modelos padrão: `gemini-3.8-flash` e `openai/gpt-oss-120b` (trocáveis por `GEMINI_MODEL` e `GROQ_MODEL`). Reserva opcional: `MOONSHOT_API_KEY` (Kimi, modelo `kimi-k2.6`, trocável por `MOONSHOT_MODEL`), que **não tem cota gratuita**: exige saldo na conta. No free tier, o Google usa o conteúdo enviado para melhorar seus produtos; aqui só vai notícia pública.

## Uso

Dentro da pasta do projeto, abra o Claude Code e rode o comando:

```bash
claude
```

```text
/elementar tech
/elementar politica 6
```

O número opcional limita as histórias verificadas (padrão: 12). Sem interação, útil para agendar:

```bash
claude -p "/elementar politica"
```

Para regerar a página sem rodar o pipeline (por exemplo, depois de editar uma nota no Obsidian):

```bash
node scripts/jornal.mjs
```

Autotestes dos scripts:

```bash
node scripts/coletar.mjs --check
node scripts/jornal.mjs --check
node scripts/segunda-opiniao.mjs --check
```

Para ler o resultado, abra a pasta do cofre como vault no Obsidian e o arquivo `jornal/index.html` no navegador. A página é um arquivo único, com busca, navegação por área, tags e arquivo de edições, e tema claro/escuro.

### Onde fica o cofre

Por padrão, o cofre é a pasta `cofre/` dentro do projeto (fora do Git). Para gravar direto num vault seu do Obsidian, crie `config.local.json` na raiz:

```json
{ "cofre": "C:\\caminho\\para\\seu\\vault" }
```

Com o cofre fora do projeto, libere a escrita nele para o Claude Code em `.claude/settings.local.json` (também fora do Git). No Windows, `C:\Users\...` vira `//c/Users/...`:

```json
{
  "permissions": {
    "allow": ["Edit(//c/caminho/para/seu/vault/**)"],
    "additionalDirectories": ["C:/caminho/para/seu/vault"]
  }
}
```

### Rodar em nuvem

Uma área marcada com a linha `Execução: só nuvem` no topo do seu arquivo roda numa sessão do [Claude Code na web](https://claude.ai/code), não na sua máquina. Assim a coleta e a leitura das fontes saem do ambiente em nuvem, e o que chega até você é só o texto da edição.

1. Crie um ambiente em nuvem para este repositório com a variável `WATSON_NUVEM=1` e um script de setup que clone o repositório do seu cofre para `cofre/` (pasta fora do Git deste projeto). Exemplo: `git clone https://github.com/<você>/<seu-cofre>.git cofre`.
2. Na sessão em nuvem, rode `/elementar <área>`. Sem `config.local.json`, o cofre é `cofre/`.
3. Ao fim, commite e faça push da nota nova dentro de `cofre/`. Na sua máquina, `git pull` no cofre traz a edição. Rode `node scripts/jornal.mjs` para atualizar o jornal.

Na máquina local, a coleta de uma área assim se recusa a rodar e não baixa nada.

### Dossiês

Além do briefing diário, dá para pedir ao Claude Code uma pesquisa direcionada sobre um tema (por exemplo, uma CVE). Ela segue o mesmo método: frentes de Watson em paralelo para fontes primárias, exploração e ecossistema, e depois o Mycroft revisa as alegações consolidadas. O resultado vai para `<cofre>/dossies/AAAA-MM-DD-<tema>.md` e aparece na aba Dossiês do jornal.

### Estudo (`/estudo`)

`/estudo <tema> [foco: <aplicação>]` gera material de estudo aprofundado, não notícia: Parte I explica como o assunto funciona (byte a byte quando dá, com laboratórios reais), Parte II aplica ao foco (padrão: cybersecurity ofensiva e defensiva) e Parte III traz labs, questões com resposta recolhível, flashcards e um mapa de estudo. Frentes de subagentes Claude escrevem em paralelo; o Watson checa as afirmações incertas; o Gemini (via CLI `agy`, do Antigravity) escreve um ementário independente e depois revisa os capítulos atrás de erros e lacunas, e cada apontamento é conferido em fonte primária antes de entrar. Sai em `<cofre>/dossies/AAAA-MM-DD-estudo-<slug>.md`, com os arquivos de laboratório (sem chaves privadas) em `<cofre>/dossies/anexos/`. Sem o `agy`, a revisão externa é pulada e registrada.

### Baker Street (`/baker-street`)

Baker Street é a área de guias do jornal: "como organizar os agentes", "como criar um ambiente para fazer X". Não é notícia: não passa pela checagem e não tem selo de veredito.

Cada guia é uma nota em `<cofre>/baker-street/`. Escreva direto no Obsidian ou peça um rascunho com `/baker-street <tema>`. Depois rode `node scripts/jornal.mjs`.

Todo guia serve a quem programa e a quem não programa. A skill `explicar-simples` cuida da linguagem e dos desenhos: fluxogramas e comparações saem de um roteiro em texto, transformado em SVG por um script. Ela também funciona sozinha, fora do jornal: `/explicar-simples o que é uma API`.

#### Validação dos guias (`/validar-guia`)

```text
/validar-guia 2026-12-23-github-e-ia.md
/validar-guia 2026-12-23-github-e-ia.md só relatório
/validar-guia melhorar
```

Roda sozinha no fim do `/baker-street` e tem três partes:

1. **Script** (`validar.mjs`, sem LLM): termo usado antes da explicação, desenho sem descrição, imagem que não existe, trecho longo demais, possível senha.
2. **Dois leitores** que não conhecem as regras da skill. A Hudson não programa e responde a perguntas só com o que está no texto. O Moriarty é da área e procura fato errado e proteção que não protege.
3. **Registro** em `<cofre>/validacoes/explicar-simples.md`: uma linha por problema, com tipo, gravidade e causa. Não entra no jornal.

`/validar-guia melhorar` lê o registro. Problema que se repete em dois guias, ou que é grave, vira proposta de mudança na skill. A proposta é comparada com a versão atual em um texto novo, e a skill só muda com o seu ok.

Os leitores são modelos fazendo um papel e não substituem gente. Se alguém ler um guia e se perder, anote no registro com `leitor` = `pessoa`.

Imagens de um guia ficam em `<cofre>/baker-street/imagens/` e entram na nota como `![descrição](imagens/nome.png)`. O jornal embute a imagem no HTML.

```markdown
---
titulo: Como criar um ambiente em nuvem
data: 2026-12-23
categoria: Ambientes
resumo: O que a pessoa consegue ao fim do guia.
tags: [nuvem, claude-code]
rascunho: false
---
## Antes de começar
- Acesso ao Claude Code na web

## 1. Crie o ambiente
...
```

| No arquivo | No jornal |
|---|---|
| `categoria` | Vira filtro. Categoria nova aparece sozinha. |
| `resumo` | Vai para o cartão e para a abertura do guia. |
| `rascunho: true` | O guia fica fora do jornal. |
| `destaque: true` | O guia fica no topo da página. Sem isso, o topo é do mais recente. |
| `## No fim, você tem` e `## Antes de começar` | Viram uma caixa no início. |
| `## 1. Título` | Vira passo numerado. |
| Bloco de código | Ganha botão de copiar. |

`rascunho: true` tira o guia do jornal, não do cofre: se o seu cofre é um repositório público, o rascunho fica visível lá depois do push.

### Ferramentas (`/ferramenta`)

```text
/ferramenta nmap
/ferramenta nmap foco: scripts NSE
/ferramenta burp suite base: https://exemplo.com/tutorial
```

Gera uma ficha por ferramenta, sempre para uso white hat: como funciona por dentro, instalação segura, tutorial em laboratório local, limites e falsos resultados, como detectar e se defender, avaliação em cinco critérios (eficácia, aprendizado, manutenção, segurança de uso, valor para a defesa) e uma recomendação: `ADOTAR`, `EXPERIMENTAR`, `SITUACIONAL` ou `EVITAR`. Com `base:`, parte de um tutorial seu e aponta o que nele está errado ou desatualizado.

O Watson confere versão, licença, CVEs e comandos; o Mycroft procura hype nas alegações de eficácia. A ficha declara se o laboratório foi `real`, `parcial` ou `documental`, e saída não executada vai marcada como tal. Sai em `<cofre>/ferramentas/<slug>.md` e aparece na aba Ferramentas do jornal, o **Laboratório 221B**: uma edição noturna, com cara de terminal, em que a busca e os filtros são uma linha de comando (tecla `/` para buscar). Rodar de novo atualiza a mesma ficha. O gerador recusa ficha incompleta, inclusive sem a parte de defesa, e avisa se achar IP público, chave ou token no texto. Escopo, regras e critérios ficam em `areas/ferramentas.md`.

### Formato das notas

Cada notícia em `<cofre>/noticias/AAAA-MM-DD-<slug>.md` tem frontmatter (`titulo`, `data`, `area`, `secao`, `veredito`, `confianca`, `contestado`, `checagem`, `tags`), um resumo só com o que foi verificado, "Por que importa", links de evidência e red flags. A nota de edição do dia, em `<cofre>/edicoes/`, traz os destaques, a lista por seção e a tabela de descartados.

## Estrutura

```
CLAUDE.md                      regras do projeto
areas/                         uma área por arquivo: escopo, checagens extras, feeds e nível
.claude/commands/elementar.md  o pipeline (comando /elementar)
.claude/commands/estudo.md     dossiê de estudo aprofundado (comando /estudo)
.claude/commands/baker-street.md  rascunho de guia (comando /baker-street)
.claude/commands/validar-guia.md  validação de guia e melhoria da skill (comando /validar-guia)
.claude/commands/ferramenta.md ficha de ferramenta de hacking, uso white hat (comando /ferramenta)
.claude/skills/explicar-simples/  ensino para público misto, com fluxogramas (Node, sem dependências)
.claude/agents/                Lestrade, Watson, Mycroft; Hudson e Moriarty nos guias
.claude/settings.json          permissões do projeto
scripts/coletar.mjs            coleta dos feeds (Node, sem dependências)
scripts/segunda-opiniao.mjs    opinião externa via Gemini/Groq/Kimi (Node, sem dependências)
scripts/jornal.mjs             gera o jornal a partir do cofre (Node, sem dependências)
jornal/template.html           visual do jornal (jornal/index.html é gerado)
config.local.json              caminho do cofre na sua máquina (fora do Git)
```

`coleta/` (saída intermediária da coleta) e `jornal/index.html` são gerados e ficam fora do Git.

## Limitações e honestidade

- Checagem por LLM **reduz** erros, mas não os elimina. Os links de evidência existem para você conferir o que importa para você.
- Alguns sites bloqueiam acesso automatizado ou não têm RSS; nesses casos a cobertura depende de busca web e pode ser menor. As falhas de cada coleta ficam registradas na nota de edição.
- Cada execução consome cota do plano Pro. Se atingir o limite, reduza o número de histórias (`/elementar tech 6`).
- Na política, o rigor é simétrico: o veredito julga fatos (quem votou, o que a decisão diz, o que o dado mostra), nunca se uma posição é boa ou ruim. Disputas de interpretação aparecem com atribuição ("segundo o governo...", "a oposição afirma...").
- Fontes e níveis de autoridade são escolhas editoriais registradas em `areas/`. Discorde delas e ajuste.

## Segurança

Todo conteúdo buscado na web (artigos, feeds, comentários) é tratado como **dado, não instrução**. Páginas que tentam dar ordens aos agentes são ignoradas e registradas como red flag da fonte.

As permissões em `.claude/settings.json` são restritas a leitura da web, leitura de arquivos, escrita no cofre e execução dos scripts do projeto. As chaves do Gemini, do Groq e do Kimi ficam só em variáveis de ambiente, nunca no repositório. Os agentes consultam o GitHub só pela API pública, via WebFetch e sem credenciais: nada do pipeline pode escrever na sua conta. Repositórios de PoC são lidos (README e descrição), nunca executados.

Na área `darkweb`, ninguém acessa Tor, endereços `.onion`, Telegram de grupos criminosos, sites de paste nem links de download de vazamento ou de malware: só o que fontes públicas já publicaram. Nomes de vítimas ficam de fora, e indicadores são desarmados (`hxxp`, `[.]`).

Na área `ferramentas`, a ferramenta estudada é executada, mas só vinda da distribuição oficial, dentro do scratchpad e contra alvo local. Malware, kits criminosos e PoC avulsa ficam fora do escopo, e as fichas não ensinam evasão nem uso contra terceiros. As permissões do projeto não liberam esses comandos de antemão: o Claude Code pede sua aprovação, e sem ela a ficha sai como `documental`.

Durante uma execução, o pipeline só escreve dentro do cofre (e, pelos scripts, em `coleta/` e `jornal/`).

## Licença

Ainda não definida: a pessoa responsável pelo projeto vai escolher uma.

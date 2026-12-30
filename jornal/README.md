<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../marca/personagem/lendo-escuro.gif">
  <img src="../marca/personagem/lendo.gif" width="128" height="128" alt="Dr. Watson em pixel art, lendo o jornal">
</picture>

# O Jornal

**Elementar, meu caro leitor: só o que sobreviveu à checagem.**

Um dos três serviços do [Dr. Watsonews](../README.md), ao lado do [Laboratório 221B](../laboratorio-221b/README.md) e da [Baker Street](../baker-street/README.md).

[Usar](#usar) · [Áreas](#áreas) · [Como a checagem funciona](#como-a-checagem-funciona) · [Vereditos](#vereditos) · [Dossiês e estudos](#dossiês-e-estudos) · [Criar uma área](#criar-uma-área) · [A página](#a-página) · [Problemas](#problemas-comuns)

</div>

---

## O que é

Um briefing diário que responde a duas perguntas: **o que aconteceu** e **dá para confiar**. Agentes de IA leem os feeds, escolhem as histórias, vão até a fonte primária e dão um veredito. Cada notícia mostra os links que sustentam a conclusão, para você conferir.

O que ele não é: um agregador de manchetes, um serviço em tempo real ou um substituto para ler a fonte quando a decisão é importante.

## Usar

No Claude Code, na pasta do projeto:

```text
/elementar tech
/elementar politica 6
/elementar darkweb
```

O primeiro valor é a área (padrão: `tech`). O segundo é o máximo de histórias verificadas (padrão: 12). Menos histórias gastam menos cota.

Para agendar, rode sem interação:

```bash
claude -p "/elementar politica"
```

No fim, a edição está no cofre e a página foi refeita. Abra `jornal/index.html` no navegador. O cofre é a pasta das suas notas: [como escolher onde ele fica](../README.md#configurar).

## Áreas

| Área | O que cobre | Seções | Atenção especial |
|---|---|---|---|
| [`tech`](../areas/tech.md) | Vulnerabilidades, incidentes, pesquisa e infraestrutura | Cybersecurity, Ciência da Computação | Fonte oficial da falha antes da imprensa |
| [`politica`](../areas/politica.md) | Fatos do Brasil e do mundo: votação, decisão, ato, dado oficial | Brasil, Internacional | Mesmo rigor para qualquer lado, e em que etapa a decisão está |
| [`ia`](../areas/ia.md) | Modelos, arquiteturas e pesquisa | Modelos e lançamentos, Pesquisa e arquiteturas, Ferramentas e infraestrutura | Benchmark feito pelo próprio laboratório, "aberto" que não é aberto |
| [`darkweb`](../areas/darkweb.md) | Submundo do cibercrime | Ransomware, Vazamentos, Fóruns, Ferramentas e TTPs | **Radar, sem checagem** |

### O radar darkweb é diferente

Ele mostra o que criminosos alegam e o que empresas de inteligência relatam. Não há veredito, porque quase nada ali pode ser confirmado.

- Não usa Tor. Só lê o que fontes públicas já publicaram.
- Tudo tem atribuição: "o grupo X alega", "segundo a empresa Y".
- Vítimas aparecem só em números, sem nome.
- Endereços maliciosos saem desarmados: `hxxp`, `exemplo[.]com`.
- Gera só a nota da edição, com uma janela de 24 horas.

## Como a checagem funciona

```mermaid
flowchart TD
    A["1. Coleta: um script baixa os feeds"] --> B["2. Lestrade agrupa e marca o risco"]
    B -->|risco baixo| C["3. Watson verifica"]
    B -->|risco alto| D["3. Watson e Mycroft, separados"]
    C -->|não confirmou| M["Mycroft também analisa"]
    D --> E["4. Opinião externa, opcional"]
    C -->|confirmou| F{"5. Consenso"}
    M --> F
    E --> F
    F -->|passou| G["Nota no cofre e na página"]
    F -->|não passou| H["Tabela de descartados"]
```

### 1. Coleta

[`scripts/coletar.mjs`](../scripts/coletar.mjs) baixa as fontes listadas no arquivo da área. Não usa IA, então não gasta cota. Ele guarda até 15 itens recentes por fonte, das últimas 36 horas, e descarta links que já estão no cofre nos últimos 7 dias. O resultado vai para `coleta/<área>.md`, com a lista de fontes que falharam.

### 2. Triagem

O **Lestrade** junta as matérias sobre o mesmo fato, corta o que está fora do escopo ou já saiu e marca o risco. Uma história só é de **risco baixo** quando tudo isto vale:

- há uma fonte primária;
- há pelo menos dois veículos de grupos diferentes;
- nenhum ponto central vem só de fonte de nível baixo;
- ela não depende de fonte anônima, estatística, pesquisa, estudo de fornecedor ou acusação.

Na dúvida, o risco é alto.

### 3. Verificação

| Quem | Pergunta que faz | Quando entra |
|---|---|---|
| **Watson** | O que a fonte primária diz? Alguém independente confirma? | Sempre |
| **Mycroft** | O que está errado, exagerado ou faltando? | Risco alto, ou quando o Watson não confirma |

Os dois recebem só o título, as alegações e os links. Um não vê o parecer do outro, e nenhum deles sabe o risco marcado pelo Lestrade.

### 4. Opinião externa

Nas histórias de risco alto, um modelo que não é o Claude (Gemini, Groq ou Kimi, nessa ordem) julga as evidências do Watson. É opcional e [precisa de chave](../README.md#configurar). Como só vê o que o Watson trouxe, ela pode levantar dúvida, mas **nunca melhora um veredito**.

### 5. Consenso

| Situação | Resultado |
|---|---|
| Watson e Mycroft concordam | Fica esse veredito |
| Diferem em um nível | Fica o pior |
| Diferem em dois níveis ou mais | Fica o pior, e a notícia sai como `contestado` |
| Só há fonte de nível baixo, ou todas são do mesmo grupo | O veredito cai um nível |
| A fonte primária de um ponto central não pôde ser lida | O teto é `PROVÁVEL` |
| A opinião externa é um nível pior | Vira ressalva na nota |
| A opinião externa é dois níveis pior, ou mais | A notícia sai como `contestado` |

A **confiança**, de 0 a 100, é a média das notas dos dois verificadores, menos 15 pontos se a notícia foi contestada.

## Vereditos

| | Veredito | Quer dizer | Vira notícia? |
|:-:|---|---|:-:|
| <picture><source media="(prefers-color-scheme: dark)" srcset="../marca/personagem/pose-confirmado-escuro.svg"><img src="../marca/personagem/pose-confirmado.svg" width="64" height="64" alt=""></picture> | `CONFIRMADO` | Fonte primária lida e confirmação independente | Sim |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../marca/personagem/pose-provavel-escuro.svg"><img src="../marca/personagem/pose-provavel.svg" width="64" height="64" alt=""></picture> | `PROVÁVEL` | As evidências sustentam, mas falta uma peça | Sim |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../marca/personagem/pose-exagerado-escuro.svg"><img src="../marca/personagem/pose-exagerado.svg" width="64" height="64" alt=""></picture> | `EXAGERADO` | O fato existe, mas é menor do que a história diz | Sim |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../marca/personagem/pose-nao-verificavel-escuro.svg"><img src="../marca/personagem/pose-nao-verificavel.svg" width="64" height="64" alt=""></picture> | `NÃO VERIFICÁVEL` | Falta evidência para afirmar | Não |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../marca/personagem/pose-bullshit-escuro.svg"><img src="../marca/personagem/pose-bullshit.svg" width="64" height="64" alt=""></picture> | `BULLSHIT` | As evidências contradizem a história | Não |

O veredito julga os **fatos**, não a manchete. Título exagerado sobre fato verdadeiro é reescrito e vira ressalva. O que não vira notícia aparece na tabela "Descartado" da edição, com o motivo.

## O que fica no cofre

| Pasta | O que tem |
|---|---|
| `noticias/` | Uma nota por notícia: `AAAA-MM-DD-<assunto>.md` |
| `edicoes/` | Uma nota por dia e área: destaques, lista por seção, descartados e fontes que falharam |
| `dossies/` | Pesquisas e estudos. Os arquivos de laboratório ficam em `dossies/anexos/` |
| `en/` | [As traduções para o inglês](#a-versão-em-inglês), com as mesmas pastas |

Exemplo de notícia, com conteúdo fictício:

```markdown
---
titulo: "Biblioteca X corrige falha que permite ler arquivos"
data: 2026-01-05
area: tech
secao: Cybersecurity
veredito: PROVÁVEL
confianca: 72
contestado: false
checagem: dupla
tags: [tech, vulnerabilidade]
---
Resumo em 2 a 4 frases, só com o que foi verificado.

**Por que importa:** quem é afetado e o que muda.

## Evidências
- [aviso do fabricante](https://example.com/aviso)

## Red flags
- a manchete original dizia "milhões de sites", sem fonte

Edição: [[2026-01-05-tech]]
```

Depois de "Por que importa" vem o aprofundamento: o que aconteceu, contexto, o que ainda não se sabe, próximos passos e cobertura anterior no cofre, só com o que o Watson apurou em fonte.

O campo `checagem` é `simples` quando só o Watson analisou e `dupla` quando o Mycroft também analisou.

## Dossiês e estudos

| | Dossiê | Estudo |
|---|---|---|
| **Serve para** | Investigar um fato a fundo | Aprender um assunto |
| **Como pedir** | Texto livre: "investigue esta CVE" | `/estudo kerberos foco: ataque e defesa em AD` |
| **O que traz** | Alegações checadas e evidências | Como funciona, a aplicação e uma parte de prática |

O estudo tem três partes: **como funciona**, **o foco** (sem `foco:`, cibersegurança ofensiva e defensiva) e **estudo**, com laboratórios, cerca de 50 questões, 40 flashcards e um plano de 4, 12 ou 30 horas. O Watson confere as afirmações incertas. Se o programa `agy` estiver instalado, o Gemini também revisa o texto; sem ele, essa etapa é pulada e registrada.

É o comando que mais gasta cota: são vários agentes escrevendo ao mesmo tempo.

## Criar uma área

1. Copie um arquivo de [`areas/`](../areas/) com outro nome, como `areas/saude.md`.
2. Ajuste as partes: Escopo, Seções do briefing, Tags de assunto, Checagens extras e Fontes.
3. Rode `/elementar saude`.

As fontes são tabelas em que a segunda coluna é o endereço do feed:

```markdown
| Fonte | Feed | Nível | Obs. |
|---|---|---|---|
| Diário Exemplo | https://example.com/rss | secundária | Grupo Exemplo |
```

| Na linha da fonte | Efeito |
|---|---|
| `janela 7d` | Olha 7 dias para trás, só nessa fonte |
| `max 40` | Aceita até 40 itens, em vez de 15 |
| `{desde}` no endereço | Vira a data de início da janela |

A coleta entende RSS, Atom e os formatos do GitHub, da CISA (KEV) e do Hugging Face. Para testar sem gastar cota, baixe só os feeds e veja o resultado em `coleta/`:

```bash
node scripts/coletar.mjs saude
```

Duas linhas opcionais no topo do arquivo mudam o comportamento: `Modo: radar` (sem checagem) e `Execução: só nuvem` (a coleta se recusa a rodar na sua máquina).

## A página

Esta pasta também guarda a página que mostra **os três serviços**.

| Arquivo | O que é |
|---|---|
| `template.html` | O visual: HTML, estilo e comportamento. É o único que se edita |
| `index.html` | A página pronta. É gerada e fica fora do Git |

```bash
node scripts/jornal.mjs
```

O script lê o cofre e grava tudo em um arquivo só, com as notas e a arte dentro. Funciona aberto direto do disco. Precisa de internet para as fontes e para duas bibliotecas (`marked` e `DOMPurify`).

Rode de novo sempre que editar uma nota à mão. Mudança de visual segue o [guia da marca](../marca/README.md).

### As quatro áreas

No centro do cabeçalho ficam **O Jornal**, **Laboratório 221B**, **Baker Street** e **Grafos**. As seções do Jornal (Hoje, Tech, Política, IA, Radar, Dossiês, Arquivo, Assuntos e Como checamos) aparecem logo abaixo, só quando você está nele.

`Ctrl + Alt + ↓` vai para a próxima área e `Ctrl + Alt + ↑` volta para a anterior. Alguns sistemas usam essas teclas para outra coisa, como trocar de área de trabalho ou girar a tela. Nesse caso, o navegador não recebe o atalho: use o menu.

### Como a capa mostra as áreas

O seletor **Exibir as áreas**, acima das notícias, tem três modos:

| Modo | O que mostra |
|---|---|
| Colunas | Tech, Política e IA lado a lado. Precisa de tela com 1024 px ou mais |
| Uma por vez | Só uma área, com abas para trocar |
| Empilhadas | Uma área embaixo da outra |

A escolha fica salva no navegador. Quem nunca escolheu vê colunas em tela de 1800 px ou mais e áreas empilhadas nas menores.

### Baixar em PDF ou para o Kindle

O botão **Baixar** aparece em três lugares:

| Onde | O que vem no arquivo |
|---|---|
| Capa, página de uma data e página de uma edição | A edição daquele dia, com todas as áreas: notícias completas, vereditos, fontes e o radar com o aviso de que não foi checado |
| [Baker Street](../baker-street/README.md), com um guia aberto | O guia |
| [Laboratório 221B](../laboratorio-221b/README.md), com uma ficha aberta | A ficha |

- **PDF:** abre a janela de impressão do navegador. Em destino, escolha **Salvar como PDF**. O nome do arquivo já vem preenchido.
- **Kindle:** baixa um arquivo EPUB, com sumário. Mande para o aparelho pelo [Enviar para Kindle](https://www.amazon.com/sendtokindle). Outros leitores também abrem.
- **Edição antiga:** abra o dia pelo **Arquivo** e use o botão de lá.
- **Links:** o que está no mesmo arquivo abre ali dentro. O resto abre no site publicado, no endereço da constante `SITE` do `template.html`.
- **Idioma:** o arquivo sai no idioma que está na tela. Em inglês, o nome termina em `-en`.
- **O que fica de fora:** dossiês, rascunhos e fichas recusadas.

A capa mostra a última edição de cada área, e uma delas pode ser de outro dia. O arquivo traz só a data escrita no botão.

Tudo é montado no navegador: nada é enviado para outro serviço. O botão precisa das mesmas duas bibliotecas da página. Se elas não carregarem, ele avisa em vez de gerar um arquivo incompleto.

### A versão em inglês

O seletor **PT | EN**, no topo, troca os textos do site, as datas e as notas. O endereço, os filtros e o ponto da leitura continuam os mesmos, e a escolha fica salva no navegador. Os nomes dos assuntos (tags) continuam em português.

A tradução de cada nota fica no cofre, em `en/`, na mesma pasta da original:

| Original | Tradução |
|---|---|
| `noticias/2026-01-05-falha.md` | `en/noticias/2026-01-05-falha.en.md` |

Ela só guarda o que muda de idioma: título, resumo, categoria do guia e texto. Data, veredito, confiança e tags vêm sempre da original. O campo `origem` identifica a versão do texto que foi traduzida.

| Situação da nota | O que o leitor de inglês vê |
|---|---|
| Traduzida | O texto em inglês, com o aviso de tradução automática e um botão para o original |
| Sem tradução | O original em português, com um aviso |
| O original mudou depois da tradução | O original em português, até traduzir de novo |
| A tradução tem número, link, código ou veredito diferente | O original em português. O terminal diz o que está errado |
| Rascunho ou ficha recusada | Nada, mesmo que exista tradução |

- **Notas do dia:** a [rotina diária](../README.md#configurar) traduz com o Codex.
- **O resto, aos poucos:** `/traduzir guias`, `/traduzir historico 10` ou `/traduzir ferramentas/nmap`. Sem número, são 5 notas por vez.
- **Guia da Baker Street:** a tradução nasce com `rascunho: true`. Leia e troque para `false` no arquivo de `en/baker-street/`.
- **Corrigir à mão:** edite o arquivo em `en/`. Os títulos de seção (como `## Evidências`) e os vereditos ficam em português no arquivo; a página mostra o nome em inglês.

```bash
node scripts/traducao.mjs             # o que falta traduzir
node scripts/traducao.mjs --conferir  # confere o que já está no cofre
```

Frase nova em `template.html` precisa da versão em inglês no bloco `textos-en`, no próprio arquivo. `node scripts/jornal.mjs --check` diz qual falta.

### Grafos

Mostra tudo o que está na página como pontos ligados, no estilo do Obsidian.

| No desenho | O que é |
|---|---|
| Ponto | Notícia, edição, dossiê, ferramenta, guia ou assunto (tag). Cada tipo tem uma forma |
| Linha | Um `[[link]]` entre duas notas, ou uma tag da nota |
| Tamanho do ponto | Quantas ligações ele tem |

- **Usar:** arraste um ponto ou o fundo, aproxime com a roda ou com dois dedos e clique para abrir. Os botões do topo escondem um tipo.
- **Sem mouse:** a lista ao lado do desenho tem as mesmas notas e ligações.
- **O que fica de fora:** rascunho, ficha recusada, link para nota que não existe e link dentro de bloco de código. As tags `edicao` e `dossie` também, porque só repetem o tipo da nota.
- **Carregamento:** o desenho só aparece pronto. Com cerca de 2.000 notas, leva perto de 1 segundo; a volta para a tela é imediata.

## Problemas comuns

| O que aparece | O que fazer |
|---|---|
| `Área inválida` | O nome não existe em `areas/`. A mensagem lista os disponíveis |
| `roda só em nuvem` | A área tem `Execução: só nuvem`. [Rode em nuvem](../README.md#configurar) ou tire a linha do arquivo |
| `é sob demanda e não tem coleta` | `ferramentas` não tem edição. Use `/ferramenta <nome>` |
| Muitas fontes em "Falhas" | Pode ser bloqueio do site ou feed que mudou. Veja o motivo em `coleta/<área>.md` |
| A opinião externa saiu `indisponível` | Falta a chave, ou a cota gratuita acabou. A edição segue sem ela |
| A notícia nova não aparece na página | Rode `node scripts/jornal.mjs` e recarregue |
| `Não deu para montar o arquivo`, ao baixar | A página está sem internet e as bibliotecas não carregaram. Conecte e recarregue |
| Uma nota continua em português no modo EN | Rode `node scripts/traducao.mjs --conferir` para ver o motivo |
| A edição parou no meio | A cota pode ter acabado. Tente com menos histórias: `/elementar tech 4` |

## Limites

- Checagem por IA reduz erros, mas não elimina. Confira as evidências do que for importante.
- Sites que bloqueiam acesso automatizado ficam com menos cobertura.
- Fonte paga que não pôde ser lida limita o veredito.
- O nível de cada fonte é uma escolha editorial, escrita em `areas/`.

## Onde está cada coisa

```text
.claude/commands/elementar.md   o passo a passo da edição
.claude/commands/estudo.md      o passo a passo do estudo
.claude/agents/                 Lestrade, Watson e Mycroft
areas/                          escopo, checagens e fontes de cada área
scripts/coletar.mjs             coleta dos feeds
scripts/segunda-opiniao.mjs     opinião externa
scripts/traducao.mjs            pedido, conferência e gravação das traduções
scripts/conferir-traducao.mjs   as regras da conferência, usadas também pela página
scripts/externo/traduzir.sh     tradução das notas do dia, na rotina
scripts/jornal.mjs              gera a página
jornal/template.html            o visual da página
```

Depois de mexer, rode as verificações:

```bash
for s in coletar segunda-opiniao traducao jornal; do node scripts/$s.mjs --check || break; done
```

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../marca/rua/fachada-escuro.svg">
  <img src="../marca/rua/fachada.svg" width="576" alt="Fachadas da Baker Street em pixel art, com o Dr. Watson na porta do 221B">
</picture>

# Baker Street

**A rua dos guias: cada guia é uma porta.**

Um dos três serviços do [Dr. Watsonews](../README.md), ao lado do [Jornal](../jornal/README.md) e do [Laboratório 221B](../laboratorio-221b/README.md).

[Usar](#usar) · [Do rascunho à página](#do-rascunho-à-página) · [Escrever à mão](#escrever-à-mão) · [Desenhos e imagens](#desenhos-e-imagens) · [Para iniciantes](#guias-para-quem-não-programa) · [Problemas](#problemas-comuns)

</div>

---

## O que é

Guias que respondem a uma pergunta: **como eu faço?** Como organizar os agentes, como criar um ambiente em nuvem, como montar uma rotina.

São textos de quem faz o blog, sobre o que usa. Por isso são diferentes do Jornal:

| | Jornal | Baker Street |
|---|---|---|
| **Responde** | O que aconteceu, e é verdade? | Como eu faço? |
| **Quem responde pelo texto** | O método de checagem | A pessoa que publica |
| **Selo** | Veredito e confiança | Nenhum. A página avisa: "guia, sem checagem" |

## Usar

No Claude Code, na pasta do projeto:

```text
/baker-street como organizar os agentes
/baker-street como agendar a edição categoria: Rotinas
/baker-street o que é um repositório para: iniciantes
```

| Opção | Para quê |
|---|---|
| Só o tema | O agente escolhe a categoria |
| `categoria:` | Define a categoria. Pode ser uma nova |
| `para: iniciantes` | Linguagem simples e desenhos, para quem não programa |

Se já existir um guia sobre o tema, o comando não o sobrescreve: ele pergunta se é para revisar aquele ou criar outro.

## Do rascunho à página

```mermaid
flowchart TD
    A["Você pede o guia"] --> B["O agente escreve o rascunho"]
    B --> C["Você lê e corrige"]
    C --> D{"Está bom?"}
    D -->|não| C
    D -->|sim| E["Você troca rascunho para false"]
    E --> F["Você refaz a página"]
    F --> G["O guia aparece na rua"]
```

1. **O agente grava um rascunho** em `<cofre>/baker-street/`. O cofre é a pasta das suas notas: [como escolher onde ele fica](../README.md#configurar).
2. **Procure por `[CONFERIR`** no texto. É assim que o agente marca o que não conseguiu confirmar.
3. **Troque `rascunho: true` para `rascunho: false`.** Pela regra do projeto, só uma pessoa faz isso.
4. **Refaça a página:**

```bash
node scripts/jornal.mjs
```

> [!WARNING]
> `rascunho: true` tira o guia da página, **não do cofre**. Se o seu cofre é um repositório público, o rascunho fica visível lá depois do push.

Antes de publicar, confira se não há senha, chave, endereço interno, nome de cliente nem caminho pessoal.

## Escrever à mão

Não precisa do agente. Crie uma nota em `<cofre>/baker-street/` com o nome `AAAA-MM-DD-<assunto>.md` e este formato:

````markdown
---
titulo: "Como criar um ambiente em nuvem"
data: 2026-01-05
categoria: Ambientes
resumo: "O que a pessoa consegue ao fim do guia."
tags: [nuvem, claude-code]
rascunho: true
---
## No fim, você tem
Um ambiente que gera a edição do dia sem o seu computador ligado.

## Antes de começar
- Acesso ao Claude Code na web

## 1. Crie o ambiente
Abra as configurações e escolha **Novo ambiente**.

## 2. Gere a página

```bash
node scripts/jornal.mjs
```

## Se der errado
**A página abre vazia.** Confira o caminho do cofre.
````

### O que cada campo faz

| Campo | Na página |
|---|---|
| `titulo` | O título. Sem ele, a página usa o nome do arquivo |
| `data` | Ordena a lista, do mais recente para o mais antigo |
| `categoria` | Vira filtro e define a cor da porta. Sem ela, fica "Geral" |
| `resumo` | Aparece no cartão e na abertura do guia |
| `tags` | Ligam o guia aos assuntos do blog |
| `rascunho` | Vazio ou `false` publica. **Qualquer outro valor** deixa o guia de fora |
| `destaque: true` | Põe o guia no topo da rua. Sem isso, o topo é do mais recente |

### O que cada título faz

| No texto | Na página |
|---|---|
| `## No fim, você tem` e `## Antes de começar` | Uma caixa no início |
| `## 1. Título` | Passo com número de casa, ligado ao próximo |
| `## Título`, sem número | Seção comum |
| Bloco de código | Ganha botão de copiar |
| `[[nome-da-nota]]` | Link para outro guia, dossiê ou notícia |

Com três seções ou mais, o guia ganha um sumário que acompanha a leitura.

**Dois formatos funcionam bem.** Para ensinar uma tarefa, use passos numerados. Para explicar uma ideia, use títulos comuns: o problema, quem faz o quê, as regras, como começar.

### A cor da porta

| Categoria | Porta |
|---|---|
| Agentes | Vinho |
| Ambientes | Petróleo |
| Rotinas | Latão |
| Qualquer outra | Grafite |

### Baixar o guia

Com o guia aberto, **Baixar este guia** gera um PDF ou um arquivo para o Kindle, com desenhos, imagens e as respostas que ficam recolhidas na página. Os desenhos continuam legíveis em preto e branco. Rascunho não aparece na página, então também não pode ser baixado. [Como funciona](../jornal/README.md#baixar-em-pdf-ou-para-o-kindle).

## Desenhos e imagens

### Prints e fotos

Salve em `<cofre>/baker-street/imagens/` e use na nota:

```markdown
![O botão Novo ambiente, no canto direito](imagens/novo-ambiente.png)
```

Aceita PNG, JPG e WebP. No nome do arquivo, use só letras sem acento, números, hífen e sublinhado. A imagem vai para dentro da página, então recorte só o que importa para não deixá-la pesada.

### Fluxogramas

Um script transforma um roteiro em desenho, sem instalar nada. Escreva um passo por linha:

```text
tipo: fluxo
titulo: O caminho de um pedido
legenda: Nada chega ao site sem passar por você.
pessoa: Escreve o que precisa mudar
ia: Faz a mudança em uma cópia
maquina(GitHub): Testa a cópia
pergunta: Passou nos testes? | nao vai 2
pessoa: Lê o que mudou
fim: A mudança passa a valer
```

```bash
node .claude/skills/explicar-simples/scripts/desenhar.mjs roteiro.txt
```

Cole o resultado na nota, sem deixar linha em branco no meio. Cada desenho aceita até 8 passos e 2 perguntas. Também há o tipo `comparacao`, que põe uma coisa conhecida ao lado de uma nova. O formato completo está em [`desenhos.md`](../.claude/skills/explicar-simples/referencias/desenhos.md).

## Guias para quem não programa

Com `para: iniciantes`, o texto segue a skill [`explicar-simples`](../.claude/skills/explicar-simples/SKILL.md):

- o problema e o desenho vêm antes do nome técnico;
- no máximo sete termos novos, cada um explicado quando aparece;
- um exemplo só, do começo ao fim;
- mostra também o que pode dar errado e o que a pessoa faz;
- termina com um primeiro passo pequeno e perguntas para conferir o entendimento.

A skill funciona sozinha, fora do blog:

```text
/explicar-simples o que é uma API
```

## Problemas comuns

| O que acontece | O que fazer |
|---|---|
| O guia não aparece | Confira se `rascunho` está `false` e rode `node scripts/jornal.mjs`. A última linha diz quantos estão em rascunho |
| `AVISO … não achei imagens/…` | O arquivo não está em `baker-street/imagens/`, ou o nome está diferente |
| A imagem não aparece, e não há aviso | O nome tem espaço ou acento. Troque por hífen e letra simples |
| O passo não ganhou número | O título precisa ser `## 1. Título`, com ponto e espaço |
| O desenho aparece cortado ao meio | Há uma linha em branco dentro dele. Apague |

## Limites

- Guia não passa pela checagem do Jornal. Ele vale pela experiência de quem publica.
- Telas e comandos mudam. A data do guia mostra de quando ele é.

## Onde está cada coisa

Esta pasta guarda só a documentação. O código fica junto com o do resto do projeto:

```text
.claude/commands/baker-street.md   o passo a passo do rascunho
.claude/skills/explicar-simples/   linguagem simples e gerador de desenhos
scripts/jornal.mjs                 lê os guias, embute imagens e gera a página
jornal/template.html               o visual, no bloco "Baker Street (guias)"
marca/rua.mjs                      o desenho da rua e das portas
marca/briefing/4-baker-street.md   as decisões de design da área
```

Depois de mexer, rode as verificações:

```bash
node scripts/jornal.mjs --check && node scripts/marca.mjs --check && node .claude/skills/explicar-simples/scripts/desenhar.mjs --check
```

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="marca/personagem/investigando-escuro.gif">
  <img src="marca/personagem/investigando.gif" width="128" height="128" alt="Dr. Watson em pixel art, examinando com a lupa">
</picture>

# Dr. Watsonews

**Notícia checada, ferramenta avaliada e guia para fazer.**

Um blog feito com agentes de IA dentro do [Claude Code](https://claude.com/claude-code).<br>
Sem servidor, sem banco de dados e sem chave de API obrigatória.

[O Jornal](#o-jornal) · [Laboratório 221B](#laboratório-221b) · [Baker Street](#baker-street) · [Começar](#comece-em-três-passos) · [Configurar](#configurar) · [Segurança](#segurança)

</div>

---

O Dr. Watsonews começou como um jornal com checagem de fatos. Hoje são três serviços no mesmo endereço, cada um com uma pergunta e um método:

| Serviço | Responde | Por que confiar | Comando |
|:-:|---|---|---|
| <picture><source media="(prefers-color-scheme: dark)" srcset="marca/personagem/pose-lendo-escuro.svg"><img src="marca/personagem/pose-lendo.svg" width="64" height="64" alt=""></picture><br>[**O Jornal**](#o-jornal) | O que aconteceu, e é verdade? | Veredito com as fontes à mostra | `/elementar` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="marca/logo/simbolo-escuro.svg"><img src="marca/logo/simbolo.svg" width="64" height="64" alt=""></picture><br>[**Laboratório 221B**](#laboratório-221b) | Vale usar esta ferramenta? | Nota por critério, e a ficha diz o que foi executado de verdade | `/ferramenta` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="marca/personagem/pose-parado-escuro.svg"><img src="marca/personagem/pose-parado.svg" width="64" height="64" alt=""></picture><br>[**Baker Street**](#baker-street) | Como eu faço? | Uma pessoa revisa e publica. Não passa pela checagem | `/baker-street` |

Os três saem juntos em **uma página HTML de um arquivo só**, com busca, modos claro e escuro e uma quarta área, **Grafos**, que desenha como as notas se ligam. O conteúdo fica em um cofre do [Obsidian](https://obsidian.md), em notas de texto que são suas. Este repositório guarda o código e o método, não as notas.

**Manual completo de cada serviço:** [O Jornal](jornal/README.md) · [Laboratório 221B](laboratorio-221b/README.md) · [Baker Street](baker-street/README.md)

## O Jornal

> Elementar, meu caro leitor: só o que sobreviveu à checagem.

Muita notícia é marketing, exagero ou cópia de outra notícia. O jornal lê os feeds, escolhe as histórias que importam, vai atrás da fonte primária e dá um veredito.

```text
/elementar tech
/elementar politica 6
```

O número limita as histórias da edição (padrão: 12).

| Área | Conteúdo | Checagem |
|---|---|---|
| `tech` | Cibersegurança e Ciência da Computação | Sim |
| `politica` | Brasil e internacional | Sim, com o mesmo rigor para qualquer lado |
| `ia` | Modelos, arquiteturas e pesquisa | Sim, com atenção a benchmark feito pelo próprio laboratório |
| `darkweb` | Radar do submundo do cibercrime | **Não.** Tudo vem com atribuição e sem nome de vítima |

### Quem checa

O trabalho pesado é dos coadjuvantes de Sherlock Holmes. Watson e Mycroft julgam separados: um não vê o parecer do outro.

| | Quem | O que faz |
|:-:|---|---|
| <picture><source media="(prefers-color-scheme: dark)" srcset="marca/personagem/pose-lestrade-escuro.svg"><img src="marca/personagem/pose-lestrade.svg" width="64" height="64" alt=""></picture> | **Lestrade**, a triagem | Junta a mesma história entre veículos, corta as repetidas e marca o risco |
| <picture><source media="(prefers-color-scheme: dark)" srcset="marca/logo/simbolo-escuro.svg"><img src="marca/logo/simbolo.svg" width="64" height="64" alt=""></picture> | **Watson**, o verificador | Segue as citações até a fonte primária e procura confirmação independente |
| <picture><source media="(prefers-color-scheme: dark)" srcset="marca/personagem/pose-mycroft-escuro.svg"><img src="marca/personagem/pose-mycroft.svg" width="64" height="64" alt=""></picture> | **Mycroft**, o cético | Procura hype, estatística torta e marketing disfarçado de notícia |

<details>
<summary><b>O caminho de uma notícia, passo a passo</b></summary>

1. **Coleta.** Um script baixa os feeds da área, sem gastar tokens.
2. **Triagem.** O Lestrade filtra, agrupa e marca o risco de cada história.
3. **Verificação.** Risco baixo vai só para o Watson; se ele não confirmar, o Mycroft também analisa. Risco alto vai direto para os dois.
4. **Opinião externa, opcional.** Nas de risco alto, Gemini, Groq ou Kimi julga as evidências.
5. **Consenso.** O que passa vira nota e entra no jornal. O que não passa fica na tabela de descartados da edição.

- **Discordância:** vale sempre o pior veredito. Se a diferença for de dois níveis ou mais, a notícia sai marcada como `contestado`.
- **Fontes:** veículos do mesmo grupo editorial contam como uma voz só. Se só houver fonte de nível baixo, o veredito cai.
- **Opinião externa:** vem de um modelo que não é o Claude. Pode levantar dúvida, mas nunca melhora um veredito.

</details>

### Os vereditos

| | Veredito | Quer dizer |
|:-:|---|---|
| <picture><source media="(prefers-color-scheme: dark)" srcset="marca/personagem/pose-confirmado-escuro.svg"><img src="marca/personagem/pose-confirmado.svg" width="64" height="64" alt=""></picture> | `CONFIRMADO` | Fonte primária lida e confirmação independente |
| <picture><source media="(prefers-color-scheme: dark)" srcset="marca/personagem/pose-provavel-escuro.svg"><img src="marca/personagem/pose-provavel.svg" width="64" height="64" alt=""></picture> | `PROVÁVEL` | As evidências sustentam, mas falta uma peça |
| <picture><source media="(prefers-color-scheme: dark)" srcset="marca/personagem/pose-exagerado-escuro.svg"><img src="marca/personagem/pose-exagerado.svg" width="64" height="64" alt=""></picture> | `EXAGERADO` | O fato existe, mas é menor do que a história diz |
| <picture><source media="(prefers-color-scheme: dark)" srcset="marca/personagem/pose-nao-verificavel-escuro.svg"><img src="marca/personagem/pose-nao-verificavel.svg" width="64" height="64" alt=""></picture> | `NÃO VERIFICÁVEL` | Falta evidência. Não vira notícia |
| <picture><source media="(prefers-color-scheme: dark)" srcset="marca/personagem/pose-bullshit-escuro.svg"><img src="marca/personagem/pose-bullshit.svg" width="64" height="64" alt=""></picture> | `BULLSHIT` | As evidências contradizem. Também não vira notícia |

O veredito julga os **fatos**, não a manchete. Título exagerado sobre fato verdadeiro é reescrito e vira ressalva. Se a fonte primária não pôde ser lida, o teto é `PROVÁVEL`.

### Dossiês e estudos

Quando uma notícia não basta, o jornal aprofunda. Os dois tipos saem na aba Dossiês.

- **Dossiê:** peça em texto livre, como "investigue esta CVE". Segue o mesmo método das notícias.
- **Estudo:** `/estudo kerberos foco: ataque e defesa em AD` gera material para aprender o assunto, com laboratórios, questões e flashcards.

### Em inglês

O seletor **PT | EN**, no topo de toda página, troca o idioma do site inteiro. A nota que ainda não tem tradução aparece em português, com um aviso. As notas do dia são traduzidas na [rotina diária](#configurar). Para guias, fichas e notícias antigas:

```text
/traduzir guias
/traduzir historico 10
```

[Como a versão em inglês funciona](jornal/README.md#a-versão-em-inglês).

## Laboratório 221B

> Elementar, meu caro hacker: primeiro a autorização, depois o comando.

Fichas de ferramentas de hacking para uso **white hat**: pentest autorizado, CTF, bug bounty dentro do escopo e defesa. É a edição noturna do blog, com cara de terminal.

```text
/ferramenta nmap
/ferramenta nmap foco: scripts NSE
/ferramenta burp suite base: https://exemplo.com/tutorial
```

Com `base:`, a ficha parte de um tutorial que você já tem e aponta o que nele está errado ou desatualizado.

**O que cada ficha traz:** como a ferramenta funciona por dentro, instalação segura, tutorial em laboratório local, limites, como detectar e se defender, e a avaliação.

| A ficha declara | Opções |
|---|---|
| **Recomendação** | `ADOTAR`, `EXPERIMENTAR`, `SITUACIONAL` ou `EVITAR` |
| **Nota de 0 a 5** | Média de eficácia, aprendizado, manutenção, segurança de uso e valor para a defesa |
| **O que foi executado** | `real` (tudo), `parcial` (uma parte) ou `documental` (nada; vem da documentação oficial) |

Aqui o Watson confere versão, licença, falhas conhecidas e comandos, e o Mycroft procura exagero. Ficha sem a parte de defesa não é publicada.

## Baker Street

A rua dos guias: como organizar agentes, como criar um ambiente, como montar uma rotina. Cada guia é uma porta, e a cor da porta é a categoria.

```text
/baker-street como organizar os agentes
/baker-street o que é um repositório para: iniciantes
```

- **Todo guia nasce rascunho.** O agente escreve, você revisa e troca `rascunho` para `false`. Só então ele aparece.
- **Para quem não programa:** com `para: iniciantes`, o guia começa pelo desenho e apresenta um termo novo de cada vez. O mesmo jeito de explicar funciona fora do blog, com `/explicar-simples o que é uma API`.
- **Também dá para escrever à mão**, direto no Obsidian. O formato está em [Configurar](#configurar).

## Comece em três passos

Você precisa do Claude Code com uma assinatura Claude (o plano Pro basta) e do Node.js 22 ou superior. Não há `npm install`.

**1.** Baixe o projeto e abra o Claude Code na pasta:

```bash
git clone https://github.com/leandrookamada/dr-watsonews.git
cd dr-watsonews
claude
```

**2.** Escolha por onde entrar:

```text
/elementar tech 4
/ferramenta nmap
/baker-street como organizar os agentes
```

**3.** Abra `jornal/index.html` no navegador. Para refazer a página depois de editar ou publicar uma nota:

```bash
node scripts/jornal.mjs
```

O jornal também roda sem ninguém na frente, útil para agendar:

```bash
claude -p "/elementar politica"
```

## Configurar

Nada aqui é obrigatório.

<details>
<summary><b>Usar um cofre que já existe</b></summary>

Sem configuração, as notas vão para `cofre/`, dentro do projeto e fora do Git. Para usar outro lugar, crie `config.local.json` na raiz:

```json
{ "cofre": "C:\\caminho\\para\\seu\\vault" }
```

Depois libere a escrita nele em `.claude/settings.local.json`. No Windows, `C:\Users\...` vira `//c/Users/...`:

```json
{
  "permissions": {
    "allow": ["Edit(//c/caminho/para/seu/vault/**)"],
    "additionalDirectories": ["C:/caminho/para/seu/vault"]
  }
}
```

Os dois arquivos ficam fora do Git.

</details>

<details>
<summary><b>Ligar a opinião externa e aumentar o limite do GitHub</b></summary>

Tudo por variável de ambiente. A opinião externa é do Jornal. Sem as chaves, ele funciona e pula essa etapa.

| Variável | Para quê | Custo |
|---|---|---|
| `GEMINI_API_KEY` | Opinião externa, primeira opção ([criar chave](https://aistudio.google.com/apikey)) | Tem cota gratuita |
| `GROQ_API_KEY` | Opinião externa, segunda opção ([criar chave](https://console.groq.com/keys)) | Tem cota gratuita |
| `MOONSHOT_API_KEY` | Opinião externa com o Kimi, reserva | Pago |
| `GITHUB_TOKEN` | Mais consultas na coleta. Use um token **só de leitura** | Gratuito |

Para trocar os modelos, use `GEMINI_MODEL`, `GROQ_MODEL` e `MOONSHOT_MODEL`. Na cota gratuita, o Google pode usar o que recebe para melhorar os produtos dele; daqui só sai notícia pública.

O script da opinião externa não vem liberado em `.claude/settings.json`, então o Claude Code pede sua aprovação para rodá-lo.

</details>

<details>
<summary><b>Rotina diária com Codex e agy</b></summary>

`scripts/rotina-diaria.sh` roda o briefing de `tech`, `politica` e `ia` com verificadores de fora da família Claude e o radar `darkweb`. Tudo roda fora do Claude Code, sem gastar cota do Claude:

1. `scripts/externo/triagem.sh <área>`: coleta e Lestrade (feito pelo **Codex**), com lotes em `coleta/lotes/<data>/<área>/`.
2. `scripts/externo/verificar.sh <área>`: o **Codex** (`codex exec`, só leitura, com busca web) faz o papel do Watson e o **agy** (Gemini, modo plan) faz o do Mycroft. Os prompts saem de `.claude/agents/` e das "Checagens extras" da área. Lotes de risco baixo só passam pelo agy se o Codex não confirmar.
3. `scripts/externo/consenso.sh <área>`: o Codex aplica o consenso de `.claude/commands/consenso-externo.md` e grava notas e edição no cofre.
4. Em paralelo, `scripts/externo/radar.sh darkweb`: o Codex faz o radar (sem checagem) seguindo `areas/darkweb.md`.
5. Depois, `scripts/externo/traduzir.sh`: o Codex traduz para o inglês as notas do dia, e `scripts/traducao.mjs` só grava a tradução que passa na conferência. Leva no máximo 20 minutos (`TEMPO_TRADUCAO`, em segundos). Se falhar, o jornal sai do mesmo jeito, com essas notas em português. `TRADUZIR=0` pula.
6. No fim, `node scripts/jornal.mjs` e `scripts/publicar-site.sh`, que publica o jornal em produção na Vercel (`watsonews.lkamadas.com.br`) pela CLI (`npx vercel`; faça `npx vercel login` uma vez). `PUBLICAR=0` pula a publicação.
7. Por último, `node scripts/supabase.mjs` copia o cofre para o banco, se ele estiver configurado (veja "Guardar as pesquisas no banco"). `BANCO=0` pula.

Os comandos `/triagem-externa` e `/consenso-externo` continuam valendo para rodar as etapas 1 e 3 dentro do Claude Code.

Requisitos: `codex` e `agy` instalados e logados no seu usuário. Logs em `logs/<data>/`. Para agendar às 9:30 (acorda o PC da suspensão; se ele estava desligado, roda quando ligar):

```powershell
powershell -ExecutionPolicy Bypass -File scripts\agendar-rotina.ps1 -Hora 09:30
```

</details>

<details>
<summary><b>Guardar as pesquisas no banco</b></summary>

Cada comando, ao terminar, copia o cofre para um projeto do [Supabase](https://supabase.com). O cofre continua sendo a fonte. O site ainda não lê do banco.

1. No Supabase, rode na ordem os arquivos de `supabase/migrations/`. Eles criam as tabelas, fechadas ao público.
2. Copie a chave secreta (`sb_secret_...`) em **Settings > API Keys**. Ela lê e apaga tudo: não vai para o Git, para o site nem para a conversa com o Claude.
3. Crie o arquivo `.env.local` na raiz do projeto. Ele fica fora do Git:
   ```text
   SUPABASE_URL=https://<ref>.supabase.co
   SUPABASE_SECRET_KEY=sb_secret_...
   ```
4. Veja o que seria enviado e depois envie:
   ```bash
   node scripts/supabase.mjs --simular
   ```
   ```bash
   node scripts/supabase.mjs
   ```

| Situação | O que acontece |
|---|---|
| Rodar de novo | Atualiza as notas que mudaram, sem duplicar |
| `IGNORADA` ou `RECUSADA` | A nota tem erro e ficou de fora; as outras foram enviadas |
| Guia em rascunho | Vai para o banco marcado como rascunho |
| Nota apagada do cofre | Continua no banco e aparece em `SÓ NO BANCO`. Para tirar: `node scripts/supabase.mjs --remover noticias/<id>` |
| Anexos | Vão os textos das fichas de ferramenta e as imagens dos guias. Os anexos de dossiê ficam só no cofre |
| Sem `.env.local` | Nada é enviado e o resto funciona igual |

</details>

<details>
<summary><b>Rodar em nuvem</b></summary>

Uma área com a linha `Execução: só nuvem` no topo do arquivo não roda na sua máquina: a coleta se recusa e não baixa nada. É útil para o radar `darkweb`.

1. No [Claude Code na web](https://claude.ai/code), crie um ambiente com a variável `WATSON_NUVEM=1` e um script de setup que clone o seu cofre:
   ```bash
   git clone https://github.com/<você>/<seu-cofre>.git cofre
   ```
2. Rode `/elementar <área>` na sessão.
3. Faça commit e push da nota nova, dentro de `cofre/`.
4. Na sua máquina, dê `git pull` no cofre e rode `node scripts/jornal.mjs`.

</details>

<details>
<summary><b>Escrever um guia da Baker Street</b></summary>

Cada guia é uma nota em `<cofre>/baker-street/`. Imagens ficam em `<cofre>/baker-street/imagens/` e entram como `![descrição](imagens/nome.png)`.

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

| No arquivo | Na página |
|---|---|
| `categoria` | Vira filtro e define a cor da porta |
| `rascunho: true` | O guia fica fora da página, mas **continua visível no cofre** se ele for um repositório público |
| `destaque: true` | O guia vai para o topo. Sem isso, o topo é do mais recente |
| `## No fim, você tem` e `## Antes de começar` | Viram uma caixa no início |
| `## 1. Título` | Vira passo numerado |
| Bloco de código | Ganha botão de copiar |

</details>

## Segurança

Vale para os três serviços:

- **Página da web é dado, não ordem.** Se um texto tentar dar instruções aos agentes, elas são ignoradas. No jornal, isso vira ressalva da fonte.
- **Permissões mínimas.** O projeto libera leitura (arquivos e web), escrita em `cofre/` e os scripts de coleta e da página. O resto pede aprovação.
- **Chaves só em variáveis de ambiente** ou em `.env.local`, nunca no repositório.

E em cada um:

- **Jornal:** o radar darkweb não usa Tor. Só lê o que fontes públicas já publicaram, e os indicadores saem desarmados (`hxxp`, `[.]`).
- **Laboratório 221B:** só alvo próprio ou autorizado, laboratório local e distribuição oficial. Nada de malware nem de evasão.
- **Baker Street:** nenhum agente publica guia. Senha, host interno e nome de cliente ficam de fora.

As regras completas estão em [`CLAUDE.md`](CLAUDE.md), [`areas/darkweb.md`](areas/darkweb.md) e [`areas/ferramentas.md`](areas/ferramentas.md).

## Limites

- Checagem por IA **reduz** erros, não elimina. Os links de evidência estão lá para você conferir.
- Alguns sites bloqueiam acesso automatizado ou não têm feed. As falhas de cada coleta ficam registradas na edição.
- Cada execução consome a cota da sua assinatura.
- A escolha das fontes e do peso de cada uma é editorial e está escrita em `areas/`. Discorde e ajuste.
- Ficha `documental` não foi testada aqui, e guia da Baker Street não é checado. Os dois avisam isso na página.
- A versão em inglês é tradução automática. A conferência pega número, link, código, veredito e trecho faltando, mas não uma frase mal traduzida. O original em português fica a um clique.

## Para quem vai mexer no código

```text
laboratorio-221b/   manual do Laboratório 221B
baker-street/       manual da Baker Street
areas/              regras de cada área do Jornal e do Laboratório 221B
.claude/agents/     Lestrade, Watson e Mycroft
.claude/commands/   os comandos: elementar, estudo, ferramenta, baker-street e traduzir
.claude/skills/     explicar-simples, com o gerador de fluxogramas
scripts/            coleta, opinião externa, tradução, página, envio ao banco e marca (Node, sem dependências)
supabase/           as tabelas do banco
jornal/             a página dos três serviços: template.html é o visual; index.html é gerado
marca/              logo, personagens, cores e guia de UX/UI
CLAUDE.md           as regras que os agentes seguem
```

Antes de enviar uma mudança, rode a validação:

```bash
node scripts/validar-main.mjs
```

Ela testa os scripts, abre o jornal no Chrome com notas de exemplo e confere se o merge derrubaria o site. O GitHub roda a mesma validação em todo pull request para a `main`. O caminho completo está em [`docs/fluxograma.md`](docs/fluxograma.md).

Para criar uma área do Jornal, copie um arquivo de `areas/`, troque escopo, seções e fontes, e rode `/elementar <nome>`.

O visual segue o guia em [`marca/`](marca/README.md). Não edite `jornal/index.html` nem os arquivos de arte à mão: eles são gerados.

## Créditos

A ideia da checagem vem do [frank_investigator](https://github.com/akitaonrails/frank_investigator), de akitaonrails: extrair alegações, chegar à fonte primária, caçar manipulação e decidir por consenso. Nenhum código foi copiado. Aqui, o consenso entre modelos virou consenso entre agentes com papéis diferentes.

## Licença

Ainda não definida.

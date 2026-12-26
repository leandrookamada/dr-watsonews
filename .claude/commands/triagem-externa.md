---
description: Etapa 1 da rotina com verificadores externos (Codex e agy) - coleta, Lestrade e lotes
argument-hint: "<área: tech|politica|ia> [máx. de histórias, padrão 12]"
---

Etapa 1 de 3 da rotina diária (`scripts/rotina-diaria.sh`). Nesta rotina, Watson e Mycroft são modelos de fora da família Claude (Codex e agy), rodados pelo script **fora desta sessão**. Aqui você só faz a triagem e prepara os lotes. Não chame Watson nem Mycroft.

- Área: `$0`. Limite de histórias: `$1` (se vazio, 12).
- Leia `CLAUDE.md` e `areas/$0.md`. Se a área estiver em `Modo: radar`, pare e diga que radar roda com `/elementar $0`.

1. Faça a etapa 1 de `.claude/commands/elementar.md` (coleta com `node scripts/coletar.mjs $0` e subagente **lestrade**). Para os títulos dos últimos 7 dias, use Glob/Grep em `<cofre>/noticias/`.
2. Na pasta `coleta/lotes/<AAAA-MM-DD de hoje>/$0/`: se já houver um `plano.tsv` nela, pare e diga que a triagem de hoje já foi feita. Senão, grave:
   - `triagem.md`: a resposta completa do Lestrade, inclusive "fontes com falha", itens cortados e encaminhados.
   - `lote-<n>.md` (n = 1, 2, 3…): até 3 histórias por lote, separando risco alto e risco baixo. Sem `risco`, trate como alto. Cada história leva só o que segue, sem risco nem comentários do Lestrade, para os verificadores julgarem de forma independente:

     ```
     ### <id>
     - título: <neutro>
     - manchete original (pode exagerar): "<manchete>" (<veículo>)
     - alegações: <alegações centrais; acrescente o que vale checar, ex.: "verifique se está no CISA KEV", "localize o número da lei">
     - urls: <url> ; <url>
     ```
   - `plano.tsv`: uma linha por lote, `<n>` TAB `<papel>`. Use `ambos` para lote de risco alto e `watson` para lote de risco baixo.
3. Responda só com quantas histórias e quantos lotes foram gravados, e a pasta.

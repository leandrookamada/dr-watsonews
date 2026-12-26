---
description: Valida um guia da Baker Street com um script e dois leitores, corrige o rascunho e registra o que falhou. Com "melhorar", usa o registro para melhorar a skill explicar-simples
argument-hint: "<nota.md> [só relatório] | melhorar"
---

Pedido: `$ARGUMENTS`

- Com o nome de uma nota, faça a parte 1. Vazio: use o rascunho mais recente de `<cofre>/baker-street/`.
- Com `melhorar`, faça a parte 2.
- `<cofre>` é o campo `cofre` de `config.local.json` (ou `cofre/` no projeto). `<skill>` é `.claude/skills/explicar-simples`. O registro é `<cofre>/validacoes/explicar-simples.md`.

A validação reduz erros, mas não substitui uma pessoa: os dois leitores são modelos fazendo um papel. Se houver retorno de um leitor de verdade, registre com `leitor` = `pessoa`. Ele pesa mais que os outros.

# Parte 1: validar um guia

## 1. Script

```bash
node <skill>/scripts/validar.mjs <nota>
```

Corrija todo `ERRO`. Avalie cada `AVISO`: corrija ou saiba dizer por que fica. Depois gere, no scratchpad, a versão que a leitora leiga vai ver:

```bash
node <skill>/scripts/validar.mjs --leitura <nota>
```

## 2. Perguntas

Antes de chamar os leitores, escreva 5 perguntas de situação a partir do que o guia promete em "No fim, você tem". Uma delas sobre algo dando errado e uma sobre quem decide. Anote a resposta esperada para você. **Não a envie.** Não repita as de "Confira se entendeu", que já trazem a resposta.

## 3. Leitores

Chame os dois ao mesmo tempo, em contexto novo, sem contar o que o script achou nem quais são as regras da skill:

- **hudson:** o caminho da versão de leitura e as 5 perguntas.
- **moriarty:** o caminho da nota.

## 4. Consolidar

1. Compare as respostas da Hudson com as esperadas. Resposta errada ou `o texto não diz` é um problema `perdido` de gravidade `grave`, mesmo que ela não tenha reclamado.
2. Confira na fonte todo problema de `fato` ou `seguranca` antes de aceitar. Leitor também erra.
3. Descarte o que for só gosto. Se os dois pedirem coisas opostas, vale o princípio da skill: a ideia fica simples, e o detalhe desce um degrau na mesma seção.

## 5. Corrigir

Com `só relatório`, pule esta etapa. Senão, corrija o rascunho e rode o script de novo. Se havia problema grave, repita a etapa 3 **uma vez**, com perguntas novas e só com o leitor que o encontrou. O que sobrar depois disso vai para a resposta final, sem uma terceira rodada.

Nota com `rascunho: false` já foi publicada: não a altere. Entregue só o relatório.

## 6. Registrar

Acrescente ao registro uma linha por problema aceito, inclusive os já corrigidos na nota. O que interessa aqui é o que a skill deixou passar. Se o arquivo não existir, crie com este cabeçalho:

```markdown
| data | guia | leitor | gravidade | tipo | problema | causa | situação |
|---|---|---|---|---|---|---|---|
```

- `leitor`: `script`, `hudson`, `moriarty` ou `pessoa`.
- `gravidade`: `grave`, `media` ou `leve`.
- `tipo`: `fato`, `seguranca`, `termo`, `perdido`, `raso`, `contradicao`, `desenho`, `pratica` ou `tamanho`.
- `causa`: `falta regra`, `regra ignorada` ou `só deste tema`.
- `situação`: `aberto`. Muda na parte 2.

Escreva o problema de modo que faça sentido sem o guia ao lado: "limite escrito depois de entregar a tarefa", não "passo 5".

Por fim, rode `node scripts/supabase.mjs`, que copia o cofre para o banco (guia em rascunho vai marcado como rascunho). Se falhar, a nota continua valendo e vai no próximo envio: não tente contornar. Linhas `IGNORADA`, `RECUSADA`, `FALTA` ou `falhou` vão para a resposta final.

## 7. Resposta

Em poucas linhas: acertos da Hudson (como `4 de 5`), quantos problemas por gravidade, o que foi corrigido, o que ficou para a pessoa decidir. Rode `node <skill>/scripts/validar.mjs --padroes <registro>` e, se algo aparecer como `MUDAR A SKILL`, sugira `/validar-guia melhorar`.

# Parte 2: melhorar a skill

Só mude a skill pelo que o registro mostra, não por impressão.

## 1. Escolher

Rode `--padroes`. Entram os tipos marcados `MUDAR A SKILL`: os que se repetem em dois guias ou mais, ou que têm algum problema grave. Escolha **no máximo 3 mudanças** por rodada, senão não dá para saber qual ajudou. Se nada estiver marcado, diga isso e pare.

## 2. Propor a menor mudança que resolve

| Causa | O que fazer |
|---|---|
| Regra ignorada | Não escreva outra igual. Mude-a para o momento em que ela é usada, junte com a que já existe ou transforme em checagem no `validar.mjs` |
| Falta regra | Escreva uma, geral, com o motivo. Não copie o caso: "o limite vem antes de entregar a tarefa", não "comente antes de atribuir ao Copilot" |
| Só deste tema | Não mude a skill |

O que der para medir vai para o script, que não esquece. O `SKILL.md` fica abaixo de 200 linhas: se passar, tire algo que o registro nunca justificou.

## 3. Comparar antes de aceitar

1. Copie a pasta da skill para o scratchpad e aplique a mudança **na cópia**.
2. Escolha um tema que não esteja no registro e que dê chance ao problema de aparecer. Peça um texto curto a dois agentes iguais, em contexto novo, com o mesmo pedido: um com a skill atual, outro com a cópia.
3. Chame a `hudson` e o `moriarty` para cada texto, sem dizer qual é qual. As perguntas da Hudson são as mesmas para os dois.
4. Preencha a tabela. Conte só os problemas dos tipos que a mudança queria resolver; as outras linhas servem para ver se algo piorou.

| | Skill atual | Cópia |
|---|---|---|
| Graves dos tipos visados | | |
| Total dos tipos visados | | |
| Graves de qualquer tipo | | |
| Acertos da Hudson | | |

| Resultado | O que fazer |
|---|---|
| Graves **e** total dos tipos visados caem, e nada piora | Recomende a mudança |
| Um cai e o outro não | Inconclusivo: diga isso e deixe a pessoa escolher entre testar outro tema ou descartar |
| Empate ou piora | Descarte. Veja se dá para virar checagem no script |

Se o mesmo problema aparecer **nos dois** textos, a mudança não o resolve: reescreva-a antes de propor. Não mude este critério depois de ver o resultado.

5. Registre os problemas do texto feito com a skill atual, com `guia` = `<tema> (teste)`. Eles também mostram o que a skill deixa passar.

É uma amostra pequena. Diga isso na resposta e não apresente como prova.

## 4. Entregar

Mostre à pessoa cada mudança, o problema que a motivou e o resultado da comparação. **Só altere a skill depois do ok dela.** Aí aplique, rode `validar.mjs --check` e `desenhar.mjs --check`, e troque no registro a situação dos itens para `virou regra AAAA-MM-DD` ou `descartado: <motivo>`. Não faça commit sem pedido.

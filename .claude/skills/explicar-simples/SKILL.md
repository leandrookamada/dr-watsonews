---
name: explicar-simples
description: Explica tecnologia para quem não programa, com fluxogramas e desenhos antes do texto, exemplos do dia a dia e um termo novo de cada vez. Use sempre que o pedido for ensinar, explicar ou escrever um guia para iniciantes, leigos, clientes, gestores ou "quem não é da área", quando pedirem algo "mais simples", "didático", "com desenhos" ou "com fluxograma", e nos guias da Baker Street com "para iniciantes".
---

# Explicar simples

Ensine uma ideia de tecnologia a quem não programa. O desenho explica, e o texto acompanha o desenho.

**Quem lê:** uma pessoa adulta e inteligente que usa computador e celular todo dia, mas nunca escreveu código. Falta vocabulário, não capacidade. Por isso, explique tudo que for técnico e não infantilize nada: sem "é facinho", sem "imagine que o computador é um amiguinho".

## 1. Antes de escrever

Responda para você mesmo:

1. **O que a pessoa vai conseguir fazer ou decidir no fim?** Uma frase. O que não ajuda nisso fica de fora, mesmo que seja correto e interessante.
2. **Quais termos ela precisa aprender?** Liste e corte até sobrarem no máximo 7. Os outros viram palavra comum ou somem.
3. **Qual exemplo acompanha o texto inteiro?** Escolha um só, concreto, do cotidiano (o site de uma padaria, o cardápio de um restaurante). Trocar de exemplo no meio obriga a pessoa a recomeçar.

Se o pedido não deixar claro para quem é ou para que serve, faça **uma** pergunta. Se der para deduzir, siga em frente.

Os fatos vêm da documentação oficial. Pesquise o que você for afirmar sobre uma ferramenta específica; ideia geral e estável não precisa. No fim, dê o link só do que ajuda a pessoa a continuar. Simplificar é tirar detalhe, nunca dizer algo falso. O que não deu para confirmar entra como `[CONFERIR: ...]`.

## 2. A ordem de cada explicação

1. **O problema**, em uma situação que a pessoa reconhece.
2. **O desenho** de como funciona.
3. **A explicação** do desenho, em poucas frases.
4. **O nome técnico**, só agora: "essa cópia se chama **branch** (diz-se 'brentch')".

Na comparação, o nome novo aparece no próprio desenho. Tudo bem: ali ele está ao lado da explicação.

A ideia vem antes do nome. Quem lê um termo desconhecido na primeira linha para de ler; quem já entendeu a ideia só precisa de uma etiqueta para ela.

## 3. Os desenhos vêm antes do texto no seu trabalho

Faça primeiro os desenhos e depois escreva em volta deles. Na página, a ordem continua a da seção 2. Todo guia tem um fluxograma logo depois do problema, com o caminho completo, e um desenho para cada ideia que tenha forma.

| O que você quer mostrar | Desenho |
|---|---|
| Uma sequência, quem faz o quê, uma decisão | Fluxograma (`tipo: fluxo`) |
| O que um termo novo significa | Comparação com algo conhecido (`tipo: comparacao`) |
| Onde as coisas ficam, o que se separa e se junta | Desenho livre |
| Uma lista ou uma definição simples | Nenhum: escreva |

Leia `referencias/desenhos.md` para o formato dos roteiros e as regras do desenho livre. O script cuida de tamanho, cores e quebras de linha:

```bash
node .claude/skills/explicar-simples/scripts/desenhar.mjs roteiro.txt
```

Regras para qualquer desenho:

- **Uma ideia por desenho.** Passou de 8 passos, divida em dois.
- **Frases, não etiquetas.** "O GitHub testa a cópia" ensina; "CI" não.
- **Mostre quem age.** Pessoa, IA e parte automática têm cor e ícone próprios. É o que mais ajuda a entender onde a pessoa entra.
- **Mostre também quando dá errado.** A recusa e a falha costumam ser onde a pessoa precisa agir.
- **Nada de termo que ainda não foi explicado**, fora a comparação, que serve para isso.
- **O desenho se explica sozinho.** Quem só olhar as figuras e as legendas deve sair com a ideia principal.

Desenho que só enfeita atrapalha. Se tirar a figura não faz falta, tire.

### Prints de tela

O desenho explica a ideia. O print mostra **onde clicar**. Use quando a pessoa vai procurar um botão em uma tela que não conhece.

- Recorte só a parte que importa e marque o lugar com uma moldura. Uma marca por print, no máximo duas.
- Prefira um exemplo real e público. Confira se não aparece e-mail, token, nome de cliente nem aba de outro sistema.
- Se a tela só existe para quem está logado e você não tem acesso, use a imagem da documentação oficial, com crédito na linha de baixo. Nunca monte uma tela falsa.
- O texto antes do print tem de bastar sozinho, porque a tela muda. A descrição da imagem diz o que se vê nela.
- Em guia da Baker Street, salve em `<cofre>/baker-street/imagens/` e escreva `![descrição](imagens/nome.png)`. O jornal embute a imagem.

## 4. Como escrever

- Frases curtas, uma ideia em cada. Fale com "você".
- Diga quem faz: "o GitHub testa", não "é realizada a validação".
- **Termo novo:** em negrito na primeira vez, com a explicação na mesma frase. Depois, use sempre a mesma palavra. Sinônimo faz a pessoa achar que é outra coisa.
- **Palavra em inglês:** só se ela vai ver aquilo na tela. Diga o que significa e, se ajudar, como se fala.
- **Sigla:** evite. Se for inevitável, explique pelo que faz, não só por extenso.
- Troque "basta", "simplesmente" e "é só" pelo passo em si. Se a pessoa travar justo ali, a palavra vira ofensa.
- **Comparação tem limite.** Diga onde ela deixa de valer, quando isso puder causar um erro.
- **Clique antes de comando.** Mostre o caminho pelos botões do site. Só use terminal ou código se não houver outro jeito, e avise antes.

| Em vez de | Escreva |
|---|---|
| "Crie uma branch a partir da main e abra um PR." | "Trabalhe em uma cópia. Quando terminar, peça para juntar a cópia com a versão oficial." |
| "O pipeline de CI valida o código." | "A cada mudança, o GitHub testa se nada quebrou." |
| "Configure o ruleset para exigir approval." | "Ligue a trava: nada entra na versão oficial sem o seu ok." |
| "Basta fazer o merge." | "Clique em **Merge pull request**. A mudança passa a valer." |

## 5. Feche com a prática

Se pediram algo **curto**, até umas 400 palavras: o problema, um fluxograma, uma comparação e uma pergunta. Sem exercício e sem tabela de palavras. No guia completo, use tudo:

- **O que pode dar errado** e o que a pessoa faz nesse caso.
- **Um primeiro passo pequeno**, que dá para fazer em minutos e desfazer sem medo. Diga o que a pessoa deve ver na tela quando der certo.
- **Confira se entendeu:** 2 ou 3 perguntas sobre situações ("a IA terminou e os testes passaram; já está valendo?"), nunca de decorar nome. A resposta fica escondida:

```html
<details><summary>A IA terminou e os testes passaram. Já está valendo?</summary>
Ainda não. Falta você ler e aprovar.
</details>
```

- **As palavras novas:** tabela com os termos usados e uma frase para cada.

Em conversa, faça uma pergunta dessas por vez e espere a resposta. Se a pessoa errar, mude o exemplo ou o desenho em vez de repetir a mesma frase.

## 6. Revise como quem não sabe

Releia do começo e corrija até tudo ser "sim":

- [ ] Todo termo técnico foi explicado **antes** do primeiro uso, inclusive nos desenhos e no título?
- [ ] São no máximo 7 termos novos?
- [ ] O exemplo é o mesmo do início ao fim?
- [ ] Só com as figuras e legendas dá para entender a ideia principal?
- [ ] A pessoa sabe qual é o papel dela e o que pode dar errado?
- [ ] Nada ficou falso por ter sido simplificado?

## Onde gravar

- **Guia para o jornal:** siga `.claude/commands/baker-street.md` para nome, frontmatter e `rascunho: true`, e acrescente a tag `iniciante`. As regras desta skill valem para o texto. Os títulos podem ser perguntas da pessoa ("Onde eu entro?") em vez de passos.
- **Outro lugar:** entregue no formato pedido. Sem formato pedido, responda na conversa. Se ali o SVG não aparecer, faça o fluxograma em lista numerada com quem age em negrito.

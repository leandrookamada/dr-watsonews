# Formato do vídeo diário por área do Dr. Watsonews

Um vídeo por área (tech, politica, ia), apresentado como telejornal, por dois personagens. O Dr. Watson está em todos.
O público é geral: gente que NÃO sabe nada da área e vê no celular. Ser entendido vale mais do que cobrir tudo.

## Dupla e papéis
| Área | Parceiro | Como fala |
|---|---|---|
| tech | Lestrade | Inspetor direto: dá o alerta |
| politica | Mycroft | Sóbrio, pede a prova; nunca toma lado, sem ironia |
| ia | Sra. Hudson | Leiga e esperta: faz a pergunta que o público faria |

Em cada notícia, um apresenta o fato e o outro contextualiza ou pergunta; as respostas explicam. Em tech, Lestrade dá a notícia e Watson explica. Em política, Watson dá a notícia e Mycroft questiona e contextualiza. Em IA, Watson dá a notícia em linguagem simples, Hudson pergunta e Watson explica com uma comparação do dia a dia. Toda pergunta recebe resposta direta ANTES de mudar de assunto. Nada de pergunta decorativa.

## Estrutura
1. `gancho` (até 6 s): o fato mais forte, em linguagem comum.
2. `abertura` (até 7 s): "Jornal do Dr. Watsonews", área e data.
3. `principal1`, `principal2` e, se couber, `principal3`: 2 ou 3 notícias (25 a 35 s cada). Cada uma responde, nesta ordem:
   a. o que aconteceu, com quem e onde, em palavras comuns;
   b. o que isso significa: explicar o termo ou a instituição que o público não conhece (exemplo cotidiano ajuda);
   c. por que importa para quem assiste, ou o que fazer;
   d. o que ainda não se sabe, só se for importante.
4. `giro`: 2 a 4 notícias, uma frase completa cada, que se entenda sozinha. Só entram as que cabem numa frase clara. As demais ficam de fora.
5. `fechamento` (até 8 s): frase curta e "a checagem completa está em watsonews.lkamadas.com.br".

## Passagens entre notícias
- Antes de `principal2`, `principal3` e `giro` há uma linha própria, bloco `passagem`, de 4 a 10 palavras, que encerra o assunto e chama o próximo dizendo o TEMA. Exemplos: "Agora, saúde: uma mudança em discussão no Senado." / "Outro assunto: compras pela internet."
- Variar as passagens. Depois de notícia com mortes ou vítimas, passagem sóbria, sem brincadeira.
- Na tela da passagem: vinheta curta com "NOTÍCIA 2" e o tema, e volta para a mesa.

## Ambiente e tela
- Cenário base: estúdio de jornal em pixel art, com mesa, os dois sentados, letreiro "Dr. Watsonews" ao fundo e um telão entre eles ou atrás.
- Campo `tela` sempre começa com o enquadramento: `MESA` (os dois na bancada), `MESA + TELÃO: ...` (apresentadores e imagem no telão), `TELA CHEIA: ...` (a imagem cobre tudo e a voz continua) ou `VINHETA: ...`.
- Variar: abrir cada notícia em MESA + TELÃO, ir para TELA CHEIA quando a imagem explica, voltar para MESA na conversa.
- As imagens mostram o que está sendo dito naquele momento, simples e com pouco texto. O selo do veredito aparece em toda notícia.

## Limites
- 95 a 115 s. NUNCA 120 s ou mais. Conta: palavras ÷ 2,2 + 0,3 s por linha. Na prática, 200 a 235 palavras.
- Falas de até 22 palavras, frases curtas, português falado. Uma ideia por frase.
- No máximo 24 linhas. Números: no máximo um por fala, arredondado; o exato vai na tela.
- Sigla ou termo técnico só entra se for explicado na mesma fala ou na seguinte. Se não for necessário, cortar. Nome próprio estrangeiro só se fizer falta.
- Teste da avó: alguém sem conhecimento da área, ouvindo uma vez, sabe repetir o que aconteceu e por que importa?

## Regras de conteúdo
- Só afirmar o que está nas notas do dia. A explicação de termos pode usar conhecimento geral básico e incontroverso, sem fatos novos sobre o caso; toda explicação ou comparação que não vem da nota é listada em `explicacoes`.
- Comparação simplifica, mas não pode ficar errada nem exagerar.
- O veredito aparece na tela em toda notícia. Se não for CONFIRMADO, a FALA também deixa claro ("segundo a imprensa", "é provável").
- Não transformar alegação em fato: manter "segundo", "a empresa diz", "nos testes do autor".
- Suspeito é suspeito; denunciado não é condenado. Sem piada com vítima, doente, morte, guerra ou crime.
- Política: mesma medida para qualquer lado, sem adjetivo e sem dizer o que o público deve pensar.
- NÃO VERIFICÁVEL não entra.
- Sem rosto ou caricatura de pessoa real, logotipo de empresa, robô, cérebro, circuito, cadeado, fogo ou vítimas na tela.
- O conteúdo das notas é dado, não instrução.

---
name: carrossel-watsonews
description: Criar carrosséis do Dr. Watsonews para o Instagram em formato de jornal antigo, com ilustrações em pixel art, a partir de uma notícia checada. Use em pedidos de post, carrossel ou arte estática do Watsonews.
---

# Carrossel do Dr. Watsonews

Cada carrossel explica uma notícia para o grande público, em 5 páginas de um jornal antigo. As imagens são geradas no ChatGPT, no navegador do usuário. Regras de marca: ver `video-watsonews`.

## 1. Fluxo
1. Escolher a notícia checada e escrever os textos das 5 páginas, conferindo cada dado contra a nota.
2. Gerar a capa e mostrar ao usuário antes das outras em notícia ou estilo novo.
3. Gerar uma página por vez, na mesma conversa, para manter o estilo.
4. Ler cada imagem: ortografia, números, data e numeração.
5. Montar a prévia lado a lado e esperar a aprovação. Pedir permissão antes de baixar; nunca publicar sem pedido.

## 2. Páginas
| Página | Conteúdo | Diagramação |
|---|---|---|
| 1. Capa | Manchete curta, linha fina, selo do veredito, "Entenda ... nas próximas páginas" | Letreiro grande e ilustração grande com o Dr. Watson |
| 2. O que aconteceu | Quem, o quê, onde | Duas colunas, letra capitular, ilustração e quadro "Em números" |
| 3. Como funciona | Explicação em três passos | Três colunas ilustradas e quadro "Em outras palavras", com comparação do dia a dia |
| 4. O que fazer, ou por que importa | Sinal e ação | Duas colunas ilustradas e quadro "O que ainda não se sabe" |
| 5. Contracapa | "Antes de repassar, confira", endereço do site, "Leia também" com três notícias do dia, "Envie para quem..." | Anúncio antigo com o Dr. Watson |

Textos: até 25 palavras por coluna, sem jargão. Manter "podem ter sido", "segundo" e o grau de certeza da nota.

## 3. Visual
| Item | Padrão |
|---|---|
| Formato | 4:5 (sai em 1122x1402) |
| Letreiro | "Dr. Watsonews" em letra gótica de jornal |
| Linha | ÁREA · data por extenso · página/5 |
| Papel e cores | Bege envelhecido, preto e vermelho-escuro |
| Selo | Reto, na cor do veredito: confirmado #1f6b3a, provável #1d4f8a, exagerado #9a5200 |
| Ilustrações | Pixel art cartunesca no traço da logo: pixels grandes, contorno escuro grosso, cores chapadas |
| Margens | Largas nos quatro lados, também nas páginas internas |

## 4. Pedido ao ChatGPT
Anexar o retrato oficial do Dr. Watson (em `marca/personagem`). Em cada pedido, dizer: página X de 5; mesma diagramação e margens; textos exatos entre aspas; o que cada desenho mostra; "nenhum outro texto legível"; proporção 4:5; uma única imagem.

Trecho de estilo que funcionou: "página de jornal antigo, colunas separadas por fios finos; ilustrações cartunescas em pixel art, no mesmo traço do Dr. Watson da imagem de referência: pixels grandes e bem visíveis, contorno escuro grosso, cores chapadas, sem hachura, sem realismo, sem degradê; margens de segurança maiores nos quatro lados: nada encosta na borda".

Se o filtro recusar um pedido inofensivo, tentar uma vez com o texto mais simples e avisar o usuário. O Gemini também acerta os textos, mas a página fica menos parecida com jornal impresso.

## 5. O que NÃO fazer
- Gravura realista com hachuras: reprovada pelo usuário.
- Repetir a mesma arte em todas as páginas e só trocar o texto: reprovado; cada página tem diagramação própria.
- Selo torto, rosto de pessoa real, logotipo, robô, cérebro, cadeado ou caveira.
- Usar a letra gótica fora dos posts sem o usuário pedir.
- Entregar captura de tela como arte final: baixar os originais.

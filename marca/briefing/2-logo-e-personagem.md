# Briefing 2: logo e personagem

<img src="../personagem/investigando.gif" width="256" alt="Dr. Watson levando a lupa ao olho">

## Pedido

Um logo que seja o próprio personagem, em pixel art animada, e que funcione de 16 px a um cartaz.

## Quem ele é

Dr. Watson, médico e verificador. É ele quem vai até a fonte.

**Obrigatório em qualquer desenho:** chapéu-coco com fita vinho, bigode de pontas viradas, gravata-borboleta vinho.
**Quase sempre:** lupa de latão no olho direito de quem olha, casaco de tweed.
**Proibido:** boné de caçador, cachimbo e violino (são do Sherlock), arma, uniforme e semelhança com ator de filme ou série.

## Regras do desenho

| Item | Valor |
|---|---|
| Busto (logo) | 32 × 32 pixels |
| Corpo inteiro | 32 × 48 pixels, com a mesma cabeça |
| Mini | 16 × 16 pixels, redesenhado e sem lupa |
| Contorno | 1 pixel, `#1b1a17`; por fora vira `#ece6d9` no escuro |
| Paleta | 29 cores fixas, em `sprites.mjs` |
| Luz | De cima e da esquerda |
| Suavização | Nenhuma. Sem meio-tom, transparência ou degradê |

## Animações

| Nome | O que acontece | Onde |
|---|---|---|
| `investigando` | Respira, pisca, ergue a lupa, o olho cresce, o bigode treme | Capa e apresentação |
| `lendo` | Olhos correm pelo jornal e a página vira | Espera |
| `cumprimento` | Tira o chapéu e se curva; toca uma vez | Fim da edição |
| `corpo` | Respira e pisca | Página não encontrada |

Uma animação nova precisa ter quadro de pelo menos 70 ms, volta de menos de 5 segundos, um quadro parado que faça sentido sozinho e no máximo três peças em movimento por quadro.

## Lestrade e Mycroft

| | Lestrade | Mycroft |
|---|---|---|
| Papel | Triagem: rápido e prático | Cético: procura o que está errado |
| Forma | Rosto magro, costeletas | Rosto largo, papada, cabelo grisalho |
| Chapéu | Capacete da Scotland Yard | Cartola |
| Objeto | Bloco de notas e lápis atrás da orelha | Monóculo |
| Cor | Azul-noite | Berinjela |
| Vinho em | Capa do bloco | Fita da cartola e lenço |
| Animação | Olha em volta e confere o bloco | Ergue a sobrancelha, o monóculo brilha |

No jornal, aparecem em busto; de corpo inteiro, só na cena da rua. Nunca entram no logo.

## Cena da rua

No topo da Baker Street, o elenco anda de corpo inteiro (32 × 48 pixels). São tiras de quadros em `../rua/elenco-*.png`, montadas em `CENA`, no fim de `../sprites.mjs`.

| Quem | Como se reconhece | O que faz |
|---|---|---|
| Watson | Chapéu-coco, bigode, lupa | Chega ao 221B e espera |
| Sherlock | Boné de caçador, cachimbo, capa verde-musgo | Sai pela porta e para ao lado do Watson |
| Moriarty | Testa alta, calvo, sobretudo preto | Fica à espreita, leva um susto e vai embora |
| Lestrade, Mycroft e Hudson | Capacete, cartola, touca e cesta | Atravessam a rua |

O passo tem quatro quadros e avança 6 pixels por quadro, a distância entre os pés no desenho. Quem muda um muda o outro, senão o pé escorrega.

## Expressões

Uma por veredito, só para explicar a escala: sorriso, olhar de lado, sobrancelha erguida, procurando e bravo. Não acompanham notícia.

## Como desenhar

Cada peça é uma camada de letras em `../sprites.mjs`, e cada letra é um pixel. Poses e animações empilham camadas e deslocam em pixels inteiros. Depois de editar, rode `node scripts/marca.mjs`.

## Entregas

- [x] Símbolo, horizontal, empilhado e nome, em SVG
- [x] Versões clara, escura e de uma cor
- [x] Quatro animações, em SVG e GIF
- [x] Cinco expressões
- [x] Favicon, ícones de aplicativo e avatar
- [x] Imagem de compartilhamento de 1200 × 630 px
- [x] Lestrade e Mycroft, em busto parado e animado

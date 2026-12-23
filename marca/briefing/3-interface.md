# Briefing 3: interface

As medidas estão em `../guia-ux-ui.html`. Este arquivo diz o que a interface precisa resolver.

## Problema

O leitor tem poucos minutos e não sabe em que confiar. A interface responde, nesta ordem:

1. O que aconteceu hoje?
2. Dá para confiar?
3. Onde está a prova?

## Tarefas

| Tarefa | Meta |
|---|---|
| Saber o essencial do dia | Capa lida sem abrir nenhuma notícia |
| Julgar uma notícia | Veredito e confiança visíveis sem rolar |
| Chegar à fonte primária | Dois toques a partir da capa |
| Achar notícia antiga | Busca, assunto ou data, de qualquer tela |
| Avaliar uma ferramenta | Recomendação visível no topo da ficha |

## Restrições

- Uma página só, gerada de `jornal/template.html` por `node scripts/jornal.mjs`. Sem servidor.
- Funciona aberta direto do disco. Hoje, fontes e duas bibliotecas vêm da internet.
- A arte entra embutida no HTML, para o jornal continuar sendo um arquivo só.
- Celular a partir de 320 px, sem rolar para o lado.
- WCAG 2.2 nível AA.

## O que manter

- Papel, tinta e vinho, Playfair Display e Source Serif 4.
- Fio duplo, fio grosso e colunas de jornal.
- Laboratório 221B como edição noturna.
- Radar tracejado, para não parecer notícia checada.

## O que mudar

Está na tabela “O que falta no jornal atual”, no fim do guia. Ordem sugerida:

1. Símbolo no cabeçalho e ícone na aba.
2. Alvos de 44 px, campo de busca com letra de 16 px e texto mínimo de 12 px.
3. Contraste das bordas e do cinza de `NÃO VERIFICÁVEL`.
4. Telas vazias e página não encontrada com o personagem.
5. Impressão e contraste forçado.

## Fora de escopo

Login, comentários, notificação, publicidade e fonte de pixel na interface.

## Pronto quando

- `node scripts/marca.mjs --check` termina sem erro e sem aviso.
- Os três modos foram vistos em 390 e 1440 px.
- Dá para ir da capa à fonte só com o teclado.
- Com movimento reduzido ligado, nada se mexe.

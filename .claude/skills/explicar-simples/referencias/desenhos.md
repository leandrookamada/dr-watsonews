# Desenhos

## Fluxograma

Um item por linha. A ordem das linhas é a ordem dos passos.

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

- **Quem age:** `pessoa`, `ia`, `maquina` (o que acontece sozinho), `pergunta` e `fim`.
- **Outro nome na caixa:** entre parênteses, como `maquina(GitHub)` ou `pessoa(Cliente)`.
- **Pergunta:** sempre com resposta sim ou não. Uma das respostas sai pelo lado e vai para outro passo, antes ou depois: `| nao vai 2` ou `| sim vai 6`. A outra segue para baixo. Não pode ser o último item.
- **Loop:** a resposta que volta a um passo anterior sai em vermelho, com linha grossa, e o passo de chegada ganha o aviso "Volta para cá". Duas perguntas que voltam ao mesmo passo dividem a linha. Explique o loop no texto: é onde a pessoa pensa que deu errado, e na verdade está funcionando.
- **Dois finais:** quando a recusa encerra o caminho, ponha um segundo `fim` por último e mande a resposta para ele. De um `fim` não sai seta.
- **Limites:** 8 passos e 2 perguntas por desenho.
- **Exemplo de dois finais:**

```text
pessoa(Paciente): Responde se aceita receber mensagens
pergunta: Aceitou? | nao vai 5
maquina(Sistema): Envia o lembrete
fim: O paciente recebe
fim(Sem envio): A clínica avisa por telefone
```

- `titulo` é lido por quem usa leitor de tela. `legenda` aparece embaixo e diz a conclusão, não o assunto.

## Comparação

Cada linha é `icone: coisa conhecida | coisa nova`. Até 6 linhas, e cabeçalhos de até 20 letras. As cores são outras de propósito: aqui não se trata de quem age.

```text
tipo: comparacao
titulo: Os nomes do GitHub comparados a um livro
legenda: Os nomes são novos. As ideias, você já conhece.
esquerda: Em um livro
direita: No GitHub
pasta: A pasta com os capítulos | Repositório
copia: Um rascunho para testar | Branch
```

Ícones: `pessoa`, `ia`, `maquina`, `pergunta`, `fim`, `doc`, `copia`, `pasta`, `cadeado`, `balao`, `lupa`, `lista`.

## Desenho livre

Para mostrar lugar, separação ou junção, escreva o SVG à mão:

- `viewBox` com 380 de largura. Mais que isso, a letra fica ilegível no celular.
- Letra de 15 ou mais. Textos curtos, sem encostar em linha nem em outro texto.
- Texto e linhas em `currentColor`, para funcionar no tema claro e no escuro. As cores são as do script: pessoa `#c0761a`, IA `#3f86c9`, automático `#4a9a66`, pergunta `#8a6fc0`.
- **Nenhuma linha em branco** dentro do bloco: o Markdown encerraria o desenho ali.
- `role="img"` e `aria-label` com a mesma informação em texto.
- Sem script, imagem externa nem `<style>`.

Exemplo, a cópia que sai da versão oficial e volta:

```html
<figure class="desenho">
<svg viewBox="0 0 380 190" width="100%" style="max-width:460px" role="img" aria-label="Uma linha é a versão oficial. Dela sai uma cópia, onde a IA trabalha. Depois do seu ok, a cópia se junta à versão oficial.">
<path d="M10 140H362" stroke="currentColor" stroke-width="4"/>
<path d="M60 140C90 140 80 60 115 60H255C290 60 280 140 310 140" stroke="#3f86c9" stroke-width="4" fill="none"/>
<circle cx="60" cy="140" r="8" fill="currentColor"/>
<circle cx="150" cy="60" r="8" fill="#3f86c9"/>
<circle cx="220" cy="60" r="8" fill="#3f86c9"/>
<circle cx="310" cy="140" r="10" fill="#c0761a"/>
<text x="185" y="34" font-size="16" font-weight="700" fill="#3f86c9" text-anchor="middle">A cópia, onde a IA trabalha</text>
<text x="10" y="174" font-size="16" fill="currentColor">A versão oficial</text>
<text x="310" y="174" font-size="16" font-weight="700" fill="#c0761a" text-anchor="middle">Seu ok</text>
</svg>
<figcaption>Enquanto a IA mexe na cópia, a versão oficial continua intacta.</figcaption>
</figure>
```

Depois de colar um desenho em um guia, gere o jornal em uma cópia de teste ou abra a nota no Obsidian e olhe a figura. Texto cortado só aparece vendo.

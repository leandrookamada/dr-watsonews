# Marca do Dr. Watsonews

<img src="logo/horizontal.svg" width="462" alt="Logo do Dr. Watsonews">

| Quero… | Abra |
|---|---|
| Entender a marca | [`briefing/1-marca.md`](briefing/1-marca.md) |
| Desenhar ou animar o personagem | [`briefing/2-logo-e-personagem.md`](briefing/2-logo-e-personagem.md) |
| Criar ou mudar uma tela | [`briefing/3-interface.md`](briefing/3-interface.md) |
| Mudar a área de guias | [`briefing/4-baker-street.md`](briefing/4-baker-street.md) |
| Tamanhos, fontes, cores, modos e componentes | `guia-ux-ui.html`, no navegador |
| Usar as cores e medidas em CSS | [`tokens.css`](tokens.css) |

## Arquivos

| Pasta | O que tem |
|---|---|
| `compartilhar.png` | Imagem de compartilhamento, 1200 × 630 px. É a captura de `logo/compartilhar.svg` no navegador: refaça se o SVG mudar |
| `logo/` | Símbolo, horizontal, empilhado e só o nome, em SVG. Versões clara, `-escuro` e `-mono`; o nome tem também `-negativo`. Símbolo em PNG de 1024 px |
| `personagem/` | Seis animações (`investigando`, `lendo`, `cumprimento`, `corpo`, `lestrade`, `mycroft`) em SVG e GIF, e as poses paradas em SVG. `lupa.svg` é a lupa das pontas do menu, com o dia em cima e a noite embaixo |
| `rua/` | Baker Street: `rua` (quatro casas que se repetem), `221b` e quatro portas. Cada SVG traz o dia em cima e a noite embaixo; nas portas, inclusive `porta-221b`, a fechada fica à esquerda e a aberta à direita. `elenco-*` são as tiras em PNG da cena da rua, uma por pessoa, com um quadro ao lado do outro. `fachada` e `fachada-escuro` são imagens prontas, para README e apresentação |
| `icones/` | Favicon, ícones de 180, 192 e 512 px e avatar de 1024 px |

## Gerar de novo

```
node scripts/marca.mjs           # regrava logo/, personagem/, icones/, rua/ e o guia
node scripts/marca.mjs --check   # confere sprites, contraste e se os tokens batem com o jornal
```

Edite só `sprites.mjs` (personagens), `rua.mjs` (Baker Street), `tokens.css` (cores e medidas), `guia.template.html` (texto do guia) e os briefings. O comando apaga e recria `logo/`, `personagem/`, `icones/` e `rua/`, então não guarde arquivo próprio ali.

## Licença das fontes

O nome no logo é o contorno da Playfair Display Black, e o lema na imagem de compartilhamento, o da Source Serif 4 itálica. As duas são da SIL Open Font License 1.1.

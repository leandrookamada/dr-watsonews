# Marca do Dr. Watsonews

<img src="logo/horizontal.svg" width="462" alt="Logo do Dr. Watsonews">

| Quero… | Abra |
|---|---|
| Entender a marca | [`briefing/1-marca.md`](briefing/1-marca.md) |
| Desenhar ou animar o personagem | [`briefing/2-logo-e-personagem.md`](briefing/2-logo-e-personagem.md) |
| Criar ou mudar uma tela | [`briefing/3-interface.md`](briefing/3-interface.md) |
| Tamanhos, fontes, cores, modos e componentes | `guia-ux-ui.html`, no navegador |
| Usar as cores e medidas em CSS | [`tokens.css`](tokens.css) |

## Arquivos

| Pasta | O que tem |
|---|---|
| `logo/` | Símbolo, horizontal, empilhado e só o nome, em SVG. Versões clara, `-escuro` e `-mono`; o nome tem também `-negativo`. Símbolo em PNG de 1024 px |
| `personagem/` | Quatro animações (`investigando`, `lendo`, `cumprimento`, `corpo`) em SVG e GIF, e as poses paradas em SVG |
| `icones/` | Favicon, ícones de 180, 192 e 512 px e avatar de 1024 px |

## Gerar de novo

```
node scripts/marca.mjs           # regrava logo/, personagem/, icones/ e o guia
node scripts/marca.mjs --check   # confere sprites, contraste e se os tokens batem com o jornal
```

Edite só `sprites.mjs` (desenho), `tokens.css` (cores e medidas), `guia.template.html` (texto do guia) e os briefings. O comando apaga e recria `logo/`, `personagem/` e `icones/`, então não guarde arquivo próprio ali.

## Licença da fonte

O nome no logo é o contorno da Playfair Display Black, da SIL Open Font License 1.1.

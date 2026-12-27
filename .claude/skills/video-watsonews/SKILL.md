---
name: "video-watsonews"
description: "Criar vídeos do projeto Dr. Watsonews: roteiro, vozes dos personagens, animação em pixel art, exportação e mixagem. Use em pedidos de vídeo, reel, roteiro ou narração do Watsonews."
---

# Vídeos do Dr. Watsonews

Responder em português, com tabelas curtas. Vídeo de referência: "Um dia com o Dr. Watson" (https://claude.ai/artifact/8dBqZvnC4JYKZEin6DdHCs).

## 0. Fluxo com validação do usuário
Roteiro > usuário valida > vozes > usuário valida > vídeo montado em cima das vozes > usuário valida. Reprovado, volta para a etapa anterior. Não pular validação.
- Roteiro em documento, com uma cor por personagem, a fala, o que aparece na tela e o tempo de cada fala.
- Exemplo com vários personagens: "Para que serve o Dr. Watsonews" (https://claude.ai/artifact/UmnNDJAXatLJKP5HzphrXw).

## 1. Antes de começar
- Ler o README.md e o CLAUDE.md do repositório leandrookamada/dr-watsonews. Só afirmar no vídeo o que estiver lá.
- Personagens: Watson (médico e verificador, metódico, só afirma o que viu), Lestrade (triagem), Mycroft (cético), Hudson (lê sem saber programar), Moriarty (procura erro técnico).
- Serviços: O Jornal, Laboratório 221B e Baker Street. Endereço: watsonews.lkamadas.com.br (conferir se continua valendo).

## 2. Formato
| Item | Padrão |
|---|---|
| Tipo | Episódio narrado em pixel art (artefato Motion) |
| Tela | Vertical 1080x1920 |
| Duração | A das vozes: cada cena dura o tempo da sua fala (referência: 60 a 80 s, 13 a 20 cenas) |
| Idioma | pt-BR |
| Exportação | MP4, 1080p, 30 fps, qualidade alta (cerca de 7 min) |

## 3. Estrutura do episódio
1. Gancho: um boato absurdo no grupo da família, com a etiqueta "boato inventado".
2. "TOC, TOC!" e a porta 221B: "Chama o doutor".
3. Apresentação do Watson.
4. Ambientes de trabalho: redação (triagem), busca da fonte, Mycroft, ficha com veredito, Laboratório 221B, Baker Street.
5. A página única e o limite (IA reduz erros, não elimina).
6. Piada final e cartão: "Dr. Watsonews", "Elementar, meu caro leitor.", endereço, "Antes de repassar, confira".

## 4. Visual e movimentos
- Cores: fundo #f6f1e7, tinta #1b1a17, vermelho #8c1d18, amarelo #f2c14e, papel #fffaf0, madeira #8a5a3b.
- Fontes: Playfair Display 900 (letreiros), Source Serif 4 (legendas), IBM Plex Mono (etiquetas).
- Personagens: sprites oficiais de marca/, sem suavização de pixel. Não redesenhar.
- Cenários planos (sala, parede, chão, luminária); documentos e fichas em tela cheia.
- Legenda curta na parte de baixo (topo em 1350 px), com uma palavra em amarelo. Balões e letreiros com borda escura.
- Movimentos: entrada com "pop" de 0,2 s; balanço em passos dos bonecos (a cada 0,6 s); troca de pose; carimbo do veredito; porta abrindo.
- Som: trilha própria a 100 BPM e efeitos (notificação, batidas, rangido, impacto, clique, sucesso).

### Quem está falando
| Quem | Como aparece |
|---|---|
| Dr. Watson | Legenda escura embaixo, com etiqueta amarela "Dr. Watson" |
| Outros | Balão no alto, com etiqueta de nome colorida: Hudson roxo, Lestrade vermelho, Mycroft azul-petróleo, Moriarty verde |

- Quem fala balança mais rápido (passos de 0,2 s).
- Bonecos só de busto ficam atrás de mesa ou poltrona, nunca soltos no chão.
- Explicação longa do Watson: uma cena por passo, com as etapas acendendo no alto (ex.: triagem, fonte, Mycroft, veredito).

## 5. Vozes padrão (todas aprovadas pelo usuário)
| Personagem | Voz | Campo Style |
|---|---|---|
| Dr. Watson | Achird | Ver a tabela abaixo |
| Sra. Hudson | Gacrux | Português do Brasil. Senhora simpática, afobada e curiosa, falando com um vizinho, bem expressiva. |
| Lestrade | Fenrir | Português do Brasil. Inspetor de polícia agitado, apressado e em alerta, falando com urgência. |
| Mycroft | Charon | Português do Brasil. Homem culto, cético e irônico, voz grave e calma, com desdém bem-humorado. |
| Moriarty | Algenib | Português do Brasil. Vilão elegante, voz baixa e rouca, provocador, com um sorriso na voz. |

Uma aba do AI Studio por personagem, com todas as falas dele juntas; não fechar a aba antes de baixar. Voz do Watson em detalhe:

| Item | Valor |
|---|---|
| Ferramenta | Google AI Studio, https://aistudio.google.com/generate-speech |
| Modelo | Gemini 3.8 Flash TTS |
| Voz | Achird |
| Campo Style | Português do Brasil. Senhor mais velho, caloroso e entusiasmado, contando uma descoberta a um amigo, com pausas e emoção. |

- Gerar primeiro uma frase de teste quando mudar voz ou estilo e esperar o usuário ouvir.
- Gerar o roteiro inteiro de uma vez, com <long pause> entre as falas, para a voz ficar uniforme.
- Roteiro: uma fala por cena, em primeira pessoa, cerca de 2,3 palavras por segundo. A cena final precisa de fala curta (na primeira versão foi preciso acelerar 23%).
- Pedir permissão antes de baixar o WAV (vai para a pasta Downloads).

## 6. Juntar voz e vídeo
O artefato Motion não aceita arquivo de áudio; juntar fora dele.
1. Exportar o MP4 (Compartilhar > Exportar > Vídeo).
2. Pedir acesso somente leitura à pasta Downloads e trazer o WAV e o MP4.
3. Antes de animar: cortar o WAV nas pausas (ffmpeg silencedetect, -38 dB; se a pausa não aparecer, -30 dB) e transcrever para conferir contra o roteiro.
4. Montar a linha do tempo pelas falas: 0,15 s antes de cada uma e cerca de 0,3 s entre personagens. Os tempos definem a duração das cenas; não acelerar a voz. Igualar cada fala em -16 LUFS.
5. Mixar abaixando a música enquanto há fala:

```
ffmpeg -i video.mp4 -i narracao.wav -filter_complex "[1:a]aresample=48000,pan=stereo|c0=c0|c1=c0,asplit=2[vo][key];[0:a]aresample=48000,volume=0.6[mu];[mu][key]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=350[duck];[duck][vo]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.89:level=false[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k final.mp4
```

6. Entregar o MP4 e dizer que o áudio não foi ouvido por Claude.

## 7. O que NÃO fazer
- Não usar Kokoro: o usuário achou as vozes muito ruins (sem emoção, com engasgos).
- Não insistir em instalar o VoiceStudio sem pedido: no teste não chegou a responder, e o PC só tem vídeo integrado.
- Não usar o Voice Design do AI Studio nem criar chave de API paga sem autorização explícita.
- Não usar ElevenLabs gratuito em material comercial.
- Não inventar fatos, números ou notícias como se fossem reais; boato de exemplo sempre rotulado como inventado.
- Não apresentar a checagem por IA como infalível.
- Não mostrar pessoas, marcas ou personagens de terceiros, nem copiar o vídeo de referência; usar só a identidade do Watsonews.
- Não encher a tela de texto nem cobrir a legenda com outros elementos.
- Não alterar um vídeo já entregue quando o pedido for um vídeo novo.
- Não instalar, baixar, publicar ou compartilhar sem o usuário pedir.

## 8. Conferência
- Ver as cenas renderizadas: sobreposição, legibilidade e texto cortado.
- Conferir duração, resolução e volume do MP4 final.
- Pedir ao usuário para ouvir a pronúncia de "bullshit", "Lestrade" e "Mycroft".

## Nota técnica (Motion)
Ao gravar módulos no banco do artefato, dividir em chamadas pequenas e escrever o JavaScript das cenas só com aspas simples ou crases: payloads grandes e aninhados já chegaram truncados.

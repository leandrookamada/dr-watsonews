---
titulo: "Pipelines: o que cada etapa faz e o que copiar das famosas"
data: 2026-12-23
categoria: Processos
resumo: "Entenda o caminho que uma mudança percorre até chegar ao cliente, quem decide em cada ponto e o que aprender com Amazon, Google, Facebook, GitHub e Netflix."
tags: [pipeline, processos, github]
rascunho: true
---
## No fim, você tem
Você entende o que é uma **pipeline**: o caminho automático entre uma mudança e o cliente. Sabe dizer o que cada parte protege, o que ela deixa passar e onde uma pessoa decide. E terá criado uma pequena, que funciona.

## Antes de começar
- Para ler, nada. Se você aprende melhor fazendo, vá direto a "Faça uma vez" e volte depois.
- Para a prática do final, uma conta gratuita no [GitHub](https://github.com/signup), o site onde times guardam projetos.

## O problema
Nas histórias de Sherlock Holmes, quem escreve e publica os casos é um amigo dele, o Dr. Watson. Imagine que ele faz isso em um site, com o ano de cada caso e uma página em que os clientes pedem ajuda a Holmes. Watson escreve, e Holmes confere antes de publicar. Não é preciso ter lido as histórias. Os títulos, os anos e as cenas citadas são dos livros, e o site é invenção nossa.

Na sexta à tarde, alguém corrige o ano de um caso direto no site. Sem querer, apaga a página de pedidos. Ninguém percebe até segunda.

Quem procura Holmes costuma ter pressa. No conto *A Faixa Malhada*, uma cliente aparece às sete e quinze da manhã, tremendo de medo. Se ela dependesse do site naquele fim de semana, ficaria sem resposta.

Quem mexeu no site sabia que era preciso conferir. Mas a conferência estava só na cabeça dessa pessoa, e era sexta à tarde.

A saída é tirar a conferência da memória e colocá-la no caminho. Toda mudança passa pelos mesmos postos, na mesma ordem, com pressa ou sem pressa.

<figure class="desenho">
<svg viewBox="0 0 380 921" width="100%" style="max-width:460px" role="img" aria-label="O caminho de uma mudança no site do Dr. Watson. 1. Você: Envia a mudança no site 2. Pipeline: Monta o site e confere o básico 3. Pergunta: Passou em tudo? Se não, vai para o passo 1. 4. Pipeline: Põe em um site de ensaio e testa como um cliente 5. Pergunta: O ensaio funcionou? Se não, vai para o passo 1. 6. Quem decide: Autoriza a publicação 7. Pipeline: Publica e confere o site no ar 8. Pronto: O cliente vê a novidade">
<rect x="6" y="6" width="312" height="89" rx="8" fill="#c0761a" fill-opacity=".13" stroke="#c0761a" stroke-width="2"/>
<g transform="translate(24 36.5)" fill="none" stroke="#c0761a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="9" r="5"/><path d="M4 26c0-6 4-10 10-10s10 4 10 10"/></g>
<text x="66" y="30" font-size="13" font-weight="700" fill="#c0761a">1. Você</text>
<text x="66" y="51" font-size="16" fill="currentColor">Envia a mudança no site</text>
<path d="M162 95V126" stroke="currentColor" stroke-width="2" fill="none"/><path d="M157 125h10l-5 8z" fill="currentColor"/>
<path d="M76 74a5.500 5.500 0 1 0 1.500 4M77.500 71v4h-4" fill="none" stroke="#d0503a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<text x="86" y="83" font-size="14" font-weight="700" fill="#d0503a">Volta para cá</text>
<rect x="6" y="133" width="312" height="86" rx="8" fill="#4a9a66" fill-opacity=".13" stroke="#4a9a66" stroke-width="2"/>
<g transform="translate(24 162)" fill="none" stroke="#4a9a66" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="14" r="5"/><path d="M14 3v5M14 20v5M3 14h5M20 14h5M6.200 6.200l3.600 3.600M18.200 18.200l3.600 3.600M6.200 21.800l3.600-3.600M18.200 9.800l3.600-3.600"/></g>
<text x="66" y="157" font-size="13" font-weight="700" fill="#4a9a66">2. Pipeline</text>
<text x="66" y="178" font-size="16" fill="currentColor">Monta o site e confere o</text>
<text x="66" y="199" font-size="16" fill="currentColor">básico</text>
<path d="M162 219V250" stroke="currentColor" stroke-width="2" fill="none"/><path d="M157 249h10l-5 8z" fill="currentColor"/>
<path d="M20 257H304L318 289.5L304 322H20L6 289.5z" fill="#8a6fc0" fill-opacity=".13" stroke="#8a6fc0" stroke-width="2"/>
<g transform="translate(24 275.5)" fill="none" stroke="#8a6fc0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 10c0-3 2-5 5-5s5 2 5 4.500c0 3.500-5 4-5 8"/><circle cx="14" cy="23" r="1"/></g>
<text x="66" y="281" font-size="13" font-weight="700" fill="#8a6fc0">3. Pergunta</text>
<text x="66" y="302" font-size="16" fill="currentColor">Passou em tudo?</text>
<path d="M162 322V371" stroke="currentColor" stroke-width="2" fill="none"/><path d="M157 370h10l-5 8z" fill="currentColor"/>
<rect x="141" y="332" width="42" height="24" rx="12" fill="#2f7d4f"/><text x="162" y="349" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">Sim</text>
<rect x="6" y="378" width="312" height="86" rx="8" fill="#4a9a66" fill-opacity=".13" stroke="#4a9a66" stroke-width="2"/>
<g transform="translate(24 407)" fill="none" stroke="#4a9a66" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="14" r="5"/><path d="M14 3v5M14 20v5M3 14h5M20 14h5M6.200 6.200l3.600 3.600M18.200 18.200l3.600 3.600M6.200 21.800l3.600-3.600M18.200 9.800l3.600-3.600"/></g>
<text x="66" y="402" font-size="13" font-weight="700" fill="#4a9a66">4. Pipeline</text>
<text x="66" y="423" font-size="16" fill="currentColor">Põe em um site de ensaio e</text>
<text x="66" y="444" font-size="16" fill="currentColor">testa como um cliente</text>
<path d="M162 464V495" stroke="currentColor" stroke-width="2" fill="none"/><path d="M157 494h10l-5 8z" fill="currentColor"/>
<path d="M20 502H304L318 534.5L304 567H20L6 534.5z" fill="#8a6fc0" fill-opacity=".13" stroke="#8a6fc0" stroke-width="2"/>
<g transform="translate(24 520.5)" fill="none" stroke="#8a6fc0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 10c0-3 2-5 5-5s5 2 5 4.500c0 3.500-5 4-5 8"/><circle cx="14" cy="23" r="1"/></g>
<text x="66" y="526" font-size="13" font-weight="700" fill="#8a6fc0">5. Pergunta</text>
<text x="66" y="547" font-size="16" fill="currentColor">O ensaio funcionou?</text>
<path d="M162 567V616" stroke="currentColor" stroke-width="2" fill="none"/><path d="M157 615h10l-5 8z" fill="currentColor"/>
<rect x="141" y="577" width="42" height="24" rx="12" fill="#2f7d4f"/><text x="162" y="594" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">Sim</text>
<rect x="6" y="623" width="312" height="65" rx="8" fill="#c0761a" fill-opacity=".13" stroke="#c0761a" stroke-width="2"/>
<g transform="translate(24 641.5)" fill="none" stroke="#c0761a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="9" r="5"/><path d="M4 26c0-6 4-10 10-10s10 4 10 10"/></g>
<text x="66" y="647" font-size="13" font-weight="700" fill="#c0761a">6. Quem decide</text>
<text x="66" y="668" font-size="16" fill="currentColor">Autoriza a publicação</text>
<path d="M162 688V719" stroke="currentColor" stroke-width="2" fill="none"/><path d="M157 718h10l-5 8z" fill="currentColor"/>
<rect x="6" y="726" width="312" height="86" rx="8" fill="#4a9a66" fill-opacity=".13" stroke="#4a9a66" stroke-width="2"/>
<g transform="translate(24 755)" fill="none" stroke="#4a9a66" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="14" r="5"/><path d="M14 3v5M14 20v5M3 14h5M20 14h5M6.200 6.200l3.600 3.600M18.200 18.200l3.600 3.600M6.200 21.800l3.600-3.600M18.200 9.800l3.600-3.600"/></g>
<text x="66" y="750" font-size="13" font-weight="700" fill="#4a9a66">7. Pipeline</text>
<text x="66" y="771" font-size="16" fill="currentColor">Publica e confere o site no</text>
<text x="66" y="792" font-size="16" fill="currentColor">ar</text>
<path d="M162 812V843" stroke="currentColor" stroke-width="2" fill="none"/><path d="M157 842h10l-5 8z" fill="currentColor"/>
<rect x="6" y="850" width="312" height="65" rx="8" fill="#4a9a66" fill-opacity=".13" stroke="#4a9a66" stroke-width="2"/>
<g transform="translate(24 868.5)" fill="none" stroke="#4a9a66" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="14" r="11"/><path d="M8.500 14.500l4 4 7-8.500"/></g>
<text x="66" y="874" font-size="13" font-weight="700" fill="#4a9a66">8. Pronto</text>
<text x="66" y="895" font-size="16" fill="currentColor">O cliente vê a novidade</text>
<path d="M354 534.5V62.5Q354 50.5 342 50.5H330" fill="none" stroke="#d0503a" stroke-width="4"/>
<path d="M318 289.5H354" fill="none" stroke="#d0503a" stroke-width="4"/>
<path d="M318 534.5H354" fill="none" stroke="#d0503a" stroke-width="4"/>
<path d="M332 41.5v18l-14-9z" fill="#d0503a"/>
<path d="M345 176l9-12 9 12z" fill="#d0503a"/>
<path d="M345 418l9-12 9 12z" fill="#d0503a"/>
<rect x="333" y="277.5" width="42" height="24" rx="12" fill="#d0503a"/><text x="354" y="294.5" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">Não</text>
<rect x="333" y="522.5" width="42" height="24" rx="12" fill="#d0503a"/><text x="354" y="539.5" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">Não</text>
</svg>
<figcaption>Cada volta em vermelho é um erro que o cliente não viu.</figcaption>
</figure>

Esse caminho automático se chama **pipeline**, "tubulação" em inglês. No Brasil também se diz **esteira**. Cada posto é uma **etapa**. A regra que faz tudo funcionar é uma só: **quem não passa não avança**.

Voltar ao passo 1 não é fracasso. É a pipeline fazendo o trabalho dela enquanto o erro ainda é barato.

## De onde vem a ideia
Da fábrica. Na Toyota, a máquina para sozinha quando percebe algo anormal, e qualquer operador pode puxar uma corda e parar a linha. O princípio se chama **jidoka**, e a própria empresa o traduz como [automação com um toque humano](https://global.toyota/en/company/vision-and-philosophy/production-system/).

<figure class="desenho">
<svg viewBox="0 0 380 528" width="100%" style="max-width:460px" role="img" aria-label="A linha de produção e a pipeline. A linha, com postos em ordem é como A pipeline, com etapas em ordem. Um posto de trabalho é como Uma etapa. A conferência do posto é como Os testes da etapa. A corda que para a linha é como A falha que bloqueia o avanço. O produto embalado é como O pacote pronto para publicar.">
<text x="89" y="20" font-size="14" font-weight="700" fill="currentColor" text-anchor="middle">Na fábrica</text>
<text x="291" y="20" font-size="14" font-weight="700" fill="currentColor" text-anchor="middle">Na pipeline</text>
<rect x="6" y="34" width="166" height="88" rx="8" fill="#8d8577" fill-opacity=".13" stroke="#8d8577" stroke-width="2"/>
<g transform="translate(75 42)" fill="none" stroke="#8d8577" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 7h13M11 14h13M11 21h13M4 7l1.500 1.500L8 5.500M4 14l1.500 1.500L8 12.500M4 21l1.500 1.500L8 19.500"/></g>
<text x="89" y="89" font-size="15" fill="currentColor" text-anchor="middle">A linha, com</text>
<text x="89" y="109" font-size="15" fill="currentColor" text-anchor="middle">postos em ordem</text>
<rect x="208" y="34" width="166" height="88" rx="8" fill="#b8587c" fill-opacity=".13" stroke="#b8587c" stroke-width="2"/>
<g transform="translate(277 42)" fill="none" stroke="#b8587c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 7h13M11 14h13M11 21h13M4 7l1.500 1.500L8 5.500M4 14l1.500 1.500L8 12.500M4 21l1.500 1.500L8 19.500"/></g>
<text x="291" y="89" font-size="15" fill="currentColor" text-anchor="middle" font-weight="700">A pipeline, com</text>
<text x="291" y="109" font-size="15" fill="currentColor" text-anchor="middle" font-weight="700">etapas em ordem</text>
<path d="M183 74h14M183 82h14" stroke="currentColor" stroke-width="2.500"/>
<rect x="6" y="134" width="166" height="88" rx="8" fill="#8d8577" fill-opacity=".13" stroke="#8d8577" stroke-width="2"/>
<g transform="translate(75 142)" fill="none" stroke="#8d8577" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="14" r="5"/><path d="M14 3v5M14 20v5M3 14h5M20 14h5M6.200 6.200l3.600 3.600M18.200 18.200l3.600 3.600M6.200 21.800l3.600-3.600M18.200 9.800l3.600-3.600"/></g>
<text x="89" y="189" font-size="15" fill="currentColor" text-anchor="middle">Um posto de</text>
<text x="89" y="209" font-size="15" fill="currentColor" text-anchor="middle">trabalho</text>
<rect x="208" y="134" width="166" height="88" rx="8" fill="#b8587c" fill-opacity=".13" stroke="#b8587c" stroke-width="2"/>
<g transform="translate(277 142)" fill="none" stroke="#b8587c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="14" r="5"/><path d="M14 3v5M14 20v5M3 14h5M20 14h5M6.200 6.200l3.600 3.600M18.200 18.200l3.600 3.600M6.200 21.800l3.600-3.600M18.200 9.800l3.600-3.600"/></g>
<text x="291" y="189" font-size="15" fill="currentColor" text-anchor="middle" font-weight="700">Uma etapa</text>
<path d="M183 174h14M183 182h14" stroke="currentColor" stroke-width="2.500"/>
<rect x="6" y="234" width="166" height="88" rx="8" fill="#8d8577" fill-opacity=".13" stroke="#8d8577" stroke-width="2"/>
<g transform="translate(75 242)" fill="none" stroke="#8d8577" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="7.500"/><path d="M17.500 17.500L25 25"/></g>
<text x="89" y="289" font-size="15" fill="currentColor" text-anchor="middle">A conferência do</text>
<text x="89" y="309" font-size="15" fill="currentColor" text-anchor="middle">posto</text>
<rect x="208" y="234" width="166" height="88" rx="8" fill="#b8587c" fill-opacity=".13" stroke="#b8587c" stroke-width="2"/>
<g transform="translate(277 242)" fill="none" stroke="#b8587c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="7.500"/><path d="M17.500 17.500L25 25"/></g>
<text x="291" y="289" font-size="15" fill="currentColor" text-anchor="middle" font-weight="700">Os testes da</text>
<text x="291" y="309" font-size="15" fill="currentColor" text-anchor="middle" font-weight="700">etapa</text>
<path d="M183 274h14M183 282h14" stroke="currentColor" stroke-width="2.500"/>
<rect x="6" y="334" width="166" height="88" rx="8" fill="#8d8577" fill-opacity=".13" stroke="#8d8577" stroke-width="2"/>
<g transform="translate(75 342)" fill="none" stroke="#8d8577" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 10c0-3 2-5 5-5s5 2 5 4.500c0 3.500-5 4-5 8"/><circle cx="14" cy="23" r="1"/></g>
<text x="89" y="389" font-size="15" fill="currentColor" text-anchor="middle">A corda que para</text>
<text x="89" y="409" font-size="15" fill="currentColor" text-anchor="middle">a linha</text>
<rect x="208" y="334" width="166" height="88" rx="8" fill="#b8587c" fill-opacity=".13" stroke="#b8587c" stroke-width="2"/>
<g transform="translate(277 342)" fill="none" stroke="#b8587c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 10c0-3 2-5 5-5s5 2 5 4.500c0 3.500-5 4-5 8"/><circle cx="14" cy="23" r="1"/></g>
<text x="291" y="389" font-size="15" fill="currentColor" text-anchor="middle" font-weight="700">A falha que</text>
<text x="291" y="409" font-size="15" fill="currentColor" text-anchor="middle" font-weight="700">bloqueia o avanço</text>
<path d="M183 374h14M183 382h14" stroke="currentColor" stroke-width="2.500"/>
<rect x="6" y="434" width="166" height="88" rx="8" fill="#8d8577" fill-opacity=".13" stroke="#8d8577" stroke-width="2"/>
<g transform="translate(75 442)" fill="none" stroke="#8d8577" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 23V6h8l3 3h11v14z"/></g>
<text x="89" y="489" font-size="15" fill="currentColor" text-anchor="middle">O produto</text>
<text x="89" y="509" font-size="15" fill="currentColor" text-anchor="middle">embalado</text>
<rect x="208" y="434" width="166" height="88" rx="8" fill="#b8587c" fill-opacity=".13" stroke="#b8587c" stroke-width="2"/>
<g transform="translate(277 442)" fill="none" stroke="#b8587c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 23V6h8l3 3h11v14z"/></g>
<text x="291" y="489" font-size="15" fill="currentColor" text-anchor="middle" font-weight="700">O pacote pronto</text>
<text x="291" y="509" font-size="15" fill="currentColor" text-anchor="middle" font-weight="700">para publicar</text>
<path d="M183 474h14M183 482h14" stroke="currentColor" stroke-width="2.500"/>
</svg>
<figcaption>A ideia é a mesma: conferir em cada posto e parar assim que algo sai errado.</figcaption>
</figure>

A lição que mais se perde é a segunda metade: **parar a linha obriga alguém a resolver.** Pipeline vermelha há três dias, com todo mundo passando por fora, é uma corda que ninguém atende.

A comparação tem um limite. Na fábrica, saem mil peças iguais. Na pipeline, cada mudança é diferente, e por isso ela confere só o que alguém pensou em testar.

## O que cada etapa faz

### Primeiro: conferir rápido
| Etapa | O que faz | No site do Dr. Watson |
|---|---|---|
| **Gatilho** | Percebe a mudança e liga a pipeline | Alguém corrigiu o ano de um caso |
| **Montagem** (*build*) | Junta as partes e gera o site pronto | Se faltar uma foto, para aqui |
| **Testes rápidos** | Conferem partes pequenas, em segundos ou minutos | Todo caso da lista tem ano? |

O que é barato e rápido vem primeiro. Se falta um ano, não vale gastar meia hora testando o resto. Uma referência antiga e ainda usada é [até dez minutos](https://martinfowler.com/articles/continuousIntegration.html#KeepTheBuildFast) nesta parte. Acima disso, as pessoas param de esperar o resultado.

### Depois: conferir de verdade
| Etapa | O que faz | No site do Dr. Watson |
|---|---|---|
| **Pacote** (*artifact*) | Guarda o site montado, para usar o mesmo até o fim | A versão testada é a versão publicada |
| **Ensaio** (*staging*) | Põe o pacote em um site parecido com o real, que o cliente não vê | Alguém envia um pedido de ajuda de mentira |
| **Aprovação** | Espera o ok de uma pessoa | Holmes confere se o ano está certo e autoriza |

**Monte o pacote uma vez só.** Se o site é montado de novo na hora de publicar, o que vai ao ar não é o que foi testado. Uma peça de fora pode ter mudado nesse meio-tempo.

As conferências de segurança se espalham por essas duas partes. Procurar senha esquecida no texto é rápido e vem no começo. Examinar as peças de terceiros vem depois da montagem.

**O que o ensaio não pega:** ele nunca é igual ao real. Tem menos clientes, menos dados e outras configurações. Use dados inventados ali, não a lista de clientes de verdade.

### Por fim: publicar e vigiar
| Etapa | O que faz | No site do Dr. Watson |
|---|---|---|
| **Publicação** (*deploy*) | Coloca o pacote no ar | A lista corrigida aparece |
| **Vigilância** | Mede erros e lentidão depois de publicar | Os pedidos de ajuda continuam chegando? |
| **Volta** (*rollback*) | Põe a versão anterior de novo no ar | O site de ontem retorna |

Muita pipeline termina na publicação. A mudança só acabou quando alguém, ou um alarme, confirmou que o site funciona **no ar**.

**O silêncio também é um aviso.** No conto *Estrela de Prata*, um cavalo some à noite, e o cão do estábulo não acorda ninguém. Para Holmes, a pista é essa: o que deveria ter acontecido e não aconteceu. Na vigilância é igual. Se os pedidos param de chegar, talvez nenhum erro apareça, mas algo pode ter quebrado. Crie um alarme também para isso. Quando ele tocar, envie um pedido de teste. Se não chegar, siga "Publicou, e o site quebrou", mais abaixo.

A volta precisa estar pronta **antes** do problema. Se você não é da área, peça a quem cuida do site uma folha com quatro respostas: onde clicar, quem pode fazer, quem é o substituto e quanto demora.

Ela também tem limites:

- **Não recupera dados apagados.** Para isso existe o backup.
- **Não cancela uma senha que vazou.** Essa precisa ser trocada na hora.
- **Pode não entender dados novos.** Se a versão nova mudou o jeito de guardar os pedidos de ajuda, a antiga talvez não consiga lê-los. Por isso, quem é da área muda o banco de dados em duas vezes: primeiro acrescenta o novo e só remove o antigo quando ninguém mais precisa dele.

## Publicar aos poucos
Mesmo com ensaio, alguns erros só aparecem com clientes de verdade. A saída é mostrar a novidade para poucos primeiro.

<figure class="desenho">
<svg viewBox="0 0 380 839" width="100%" style="max-width:460px" role="img" aria-label="Publicar aos poucos e voltar atrás se der errado. 1. Pipeline: Publica para poucos clientes 2. Pipeline: Espera e compara os erros com os da versão antiga 3. Pergunta: Os erros aumentaram? Se sim, vai para o passo 6. 4. Pipeline: Publica para o resto e continua medindo 5. Pronto: Todos usam a versão nova 6. Pipeline: Põe todos de volta na versão antiga e avisa o time 7. Voltou atrás: O time corrige e envia uma nova mudança">
<rect x="6" y="6" width="312" height="86" rx="8" fill="#4a9a66" fill-opacity=".13" stroke="#4a9a66" stroke-width="2"/>
<g transform="translate(24 35)" fill="none" stroke="#4a9a66" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="14" r="5"/><path d="M14 3v5M14 20v5M3 14h5M20 14h5M6.200 6.200l3.600 3.600M18.200 18.200l3.600 3.600M6.200 21.800l3.600-3.600M18.200 9.800l3.600-3.600"/></g>
<text x="66" y="30" font-size="13" font-weight="700" fill="#4a9a66">1. Pipeline</text>
<text x="66" y="51" font-size="16" fill="currentColor">Publica para poucos</text>
<text x="66" y="72" font-size="16" fill="currentColor">clientes</text>
<path d="M162 92V123" stroke="currentColor" stroke-width="2" fill="none"/><path d="M157 122h10l-5 8z" fill="currentColor"/>
<rect x="6" y="130" width="312" height="86" rx="8" fill="#4a9a66" fill-opacity=".13" stroke="#4a9a66" stroke-width="2"/>
<g transform="translate(24 159)" fill="none" stroke="#4a9a66" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="14" r="5"/><path d="M14 3v5M14 20v5M3 14h5M20 14h5M6.200 6.200l3.600 3.600M18.200 18.200l3.600 3.600M6.200 21.800l3.600-3.600M18.200 9.800l3.600-3.600"/></g>
<text x="66" y="154" font-size="13" font-weight="700" fill="#4a9a66">2. Pipeline</text>
<text x="66" y="175" font-size="16" fill="currentColor">Espera e compara os erros</text>
<text x="66" y="196" font-size="16" fill="currentColor">com os da versão antiga</text>
<path d="M162 216V247" stroke="currentColor" stroke-width="2" fill="none"/><path d="M157 246h10l-5 8z" fill="currentColor"/>
<path d="M20 254H304L318 286.5L304 319H20L6 286.5z" fill="#8a6fc0" fill-opacity=".13" stroke="#8a6fc0" stroke-width="2"/>
<g transform="translate(24 272.5)" fill="none" stroke="#8a6fc0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 10c0-3 2-5 5-5s5 2 5 4.500c0 3.500-5 4-5 8"/><circle cx="14" cy="23" r="1"/></g>
<text x="66" y="278" font-size="13" font-weight="700" fill="#8a6fc0">3. Pergunta</text>
<text x="66" y="299" font-size="16" fill="currentColor">Os erros aumentaram?</text>
<path d="M162 319V368" stroke="currentColor" stroke-width="2" fill="none"/><path d="M157 367h10l-5 8z" fill="currentColor"/>
<rect x="141" y="329" width="42" height="24" rx="12" fill="#2f7d4f"/><text x="162" y="346" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">Não</text>
<rect x="6" y="375" width="312" height="86" rx="8" fill="#4a9a66" fill-opacity=".13" stroke="#4a9a66" stroke-width="2"/>
<g transform="translate(24 404)" fill="none" stroke="#4a9a66" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="14" r="5"/><path d="M14 3v5M14 20v5M3 14h5M20 14h5M6.200 6.200l3.600 3.600M18.200 18.200l3.600 3.600M6.200 21.800l3.600-3.600M18.200 9.800l3.600-3.600"/></g>
<text x="66" y="399" font-size="13" font-weight="700" fill="#4a9a66">4. Pipeline</text>
<text x="66" y="420" font-size="16" fill="currentColor">Publica para o resto e</text>
<text x="66" y="441" font-size="16" fill="currentColor">continua medindo</text>
<path d="M162 461V492" stroke="currentColor" stroke-width="2" fill="none"/><path d="M157 491h10l-5 8z" fill="currentColor"/>
<rect x="6" y="499" width="312" height="65" rx="8" fill="#4a9a66" fill-opacity=".13" stroke="#4a9a66" stroke-width="2"/>
<g transform="translate(24 517.5)" fill="none" stroke="#4a9a66" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="14" r="11"/><path d="M8.500 14.500l4 4 7-8.500"/></g>
<text x="66" y="523" font-size="13" font-weight="700" fill="#4a9a66">5. Pronto</text>
<text x="66" y="544" font-size="16" fill="currentColor">Todos usam a versão nova</text>
<rect x="6" y="602" width="312" height="107" rx="8" fill="#4a9a66" fill-opacity=".13" stroke="#4a9a66" stroke-width="2"/>
<g transform="translate(24 641.5)" fill="none" stroke="#4a9a66" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="14" r="5"/><path d="M14 3v5M14 20v5M3 14h5M20 14h5M6.200 6.200l3.600 3.600M18.200 18.200l3.600 3.600M6.200 21.800l3.600-3.600M18.200 9.800l3.600-3.600"/></g>
<text x="66" y="626" font-size="13" font-weight="700" fill="#4a9a66">6. Pipeline</text>
<text x="66" y="647" font-size="16" fill="currentColor">Põe todos de volta na</text>
<text x="66" y="668" font-size="16" fill="currentColor">versão antiga e avisa o</text>
<text x="66" y="689" font-size="16" fill="currentColor">time</text>
<path d="M162 709V740" stroke="currentColor" stroke-width="2" fill="none"/><path d="M157 739h10l-5 8z" fill="currentColor"/>
<rect x="6" y="747" width="312" height="86" rx="8" fill="#4a9a66" fill-opacity=".13" stroke="#4a9a66" stroke-width="2"/>
<g transform="translate(24 776)" fill="none" stroke="#4a9a66" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="14" r="11"/><path d="M8.500 14.500l4 4 7-8.500"/></g>
<text x="66" y="771" font-size="13" font-weight="700" fill="#4a9a66">7. Voltou atrás</text>
<text x="66" y="792" font-size="16" fill="currentColor">O time corrige e envia uma</text>
<text x="66" y="813" font-size="16" fill="currentColor">nova mudança</text>
<path d="M354 286.5V643.5Q354 655.5 342 655.5H330" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/>
<path d="M318 286.5H354" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/>
<path d="M332 646.5v18l-14-9z" fill="currentColor"/>
<rect x="333" y="274.5" width="42" height="24" rx="12" fill="#6b6559"/><text x="354" y="291.5" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">Sim</text>
</svg>
<figcaption>Se algo der errado, poucos clientes percebem, e a versão anterior volta.</figcaption>
</figure>

Isso se chama **canário** (*canary*), em referência ao pássaro que os mineiros levavam para perceber o gás antes deles. O Google define como uma publicação [parcial e por tempo limitado](https://sre.google/workbook/canarying-releases/), feita para decidir se vale seguir.

Há outros dois jeitos de reduzir o estrago:

- **Dois sites iguais** (*[blue-green](https://martinfowler.com/bliki/BlueGreenDeployment.html)*): a versão nova fica pronta ao lado da antiga. Uma chave manda os clientes para uma ou para outra, e voltar é virar a chave.
- **Interruptor** (*[feature flag](https://martinfowler.com/articles/feature-toggles.html)*): a novidade vai ao ar desligada e é ligada depois, até para um grupo só. Interruptor esquecido vira bagunça, então marque quando remover.

**Quando não vale a pena:** o canário precisa de movimento. Com 30 visitas por dia, um erro em 10% delas são três pessoas, e não dá para concluir nada. Para o site do Dr. Watson, ensaio, conferência no ar e volta rápida protegem mais.

## CI e CD: três nomes que se confundem
Em um time, cada pessoa mexe em uma cópia do projeto. Quando termina, junta a cópia dela à **versão oficial**, a que vale para todos. Os três nomes dizem até onde isso acontece sozinho.

| Nome | O que quer dizer | Quem publica |
|---|---|---|
| **Integração contínua** (CI) | Todos juntam o trabalho ao menos uma vez por dia, e cada junção é testada | Ainda ninguém |
| **Entrega contínua** (CD) | A versão oficial está sempre pronta para publicar | Uma pessoa decide quando |
| **Implantação contínua** (também CD) | Toda mudança que passa nos testes vai ao ar | A pipeline, sozinha |

As duas últimas usam a mesma sigla. Quando alguém disser "temos CD", pergunte: **uma pessoa aperta o botão?** O programa de pesquisa DORA recomenda [começar pela entrega contínua](https://dora.dev/capabilities/continuous-delivery/), mesmo que você nunca chegue à outra.

Ter uma ferramenta de CI não é praticar CI. Se cada pessoa trabalha três semanas separada e só junta no fim, falta a integração, por mais testes que rodem.

## Como uma pipeline deve ser usada

### As regras que sustentam o resto
1. **Um caminho só.** Se dá para publicar por fora, um dia alguém publica. Para virar trava, só a pipeline deve ter a senha de publicação, e ninguém envia mudança direto para a versão oficial.
2. **Ficou vermelho, consertar vem primeiro.** Ninguém empilha mudança nova sobre uma quebrada. Se o conserto demorar, desfaça a mudança.
3. **Teste que falha às vezes é defeito.** Repetir até ficar verde ensina o time a ignorar o vermelho. Tire o teste do caminho, com dono e prazo para consertar.
4. **Configuração também passa.** Um ajuste de endereço, de limite ou de regra derruba um site tanto quanto o código.
5. **Mudanças pequenas.** Quando falha, dá para saber o que foi.
6. **Ensaie a volta.** Em um dia calmo, com quem cuida do site, volte uma versão de propósito. Anote quanto demorou.

### O que o verde não prova
Verde quer dizer que **os testes que existem** passaram. Ele engana em três casos:

- O teste que faltava nunca foi escrito. O conto *A Liga dos Ruivos* foi publicado com um erro assim: alguém lê um anúncio de 27 de abril e diz que ele saiu há dois meses, mas a cena se passa em outubro. Um teste que só pergunta "tem data?" aprovaria o texto.
- Alguém, ou uma IA, apagou o teste ou enfraqueceu a conferência. Se um arquivo de teste ou da própria pipeline mudou, não autorize até alguém da área ler e explicar por que ele precisava mudar.
- A pipeline só avisa. No GitHub, o vermelho não impede nada até alguém exigir esse resultado. Quem administra o projeto liga isso em **Settings**, **Rules**, **Rulesets**, com a opção **Require status checks to pass**. Em projeto privado, exige plano pago. O guia [[2026-12-23-github-e-ia|GitHub e IA]] explica essa e as outras travas.

### O oráculo: como o teste sabe a resposta certa
A lista do site diz que *A Liga dos Ruivos* é de 1980. Para um teste perceber o erro, ele precisa saber que o certo é 1890. É o papel do gabarito em uma prova. Sem gabarito, dá para ver que a questão foi respondida, mas não se a resposta está certa.

<figure class="desenho">
<svg viewBox="0 0 380 549" width="100%" style="max-width:460px" role="img" aria-label="Como um teste decide se está certo. 1. Site: Mostra o ano do caso: 1980 2. Oráculo: Informa a resposta certa: 1890 3. Pergunta: Os dois são iguais? Se não, vai para o passo 5. 4. Verde: A mudança avança 5. Alguém do time: Recebe o aviso vermelho e corrige">
<rect x="6" y="6" width="312" height="65" rx="8" fill="#4a9a66" fill-opacity=".13" stroke="#4a9a66" stroke-width="2"/>
<g transform="translate(24 24.5)" fill="none" stroke="#4a9a66" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="14" r="5"/><path d="M14 3v5M14 20v5M3 14h5M20 14h5M6.200 6.200l3.600 3.600M18.200 18.200l3.600 3.600M6.200 21.800l3.600-3.600M18.200 9.800l3.600-3.600"/></g>
<text x="66" y="30" font-size="13" font-weight="700" fill="#4a9a66">1. Site</text>
<text x="66" y="51" font-size="16" fill="currentColor">Mostra o ano do caso: 1980</text>
<path d="M162 71V102" stroke="currentColor" stroke-width="2" fill="none"/><path d="M157 101h10l-5 8z" fill="currentColor"/>
<rect x="6" y="109" width="312" height="86" rx="8" fill="#4a9a66" fill-opacity=".13" stroke="#4a9a66" stroke-width="2"/>
<g transform="translate(24 138)" fill="none" stroke="#4a9a66" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="14" r="5"/><path d="M14 3v5M14 20v5M3 14h5M20 14h5M6.200 6.200l3.600 3.600M18.200 18.200l3.600 3.600M6.200 21.800l3.600-3.600M18.200 9.800l3.600-3.600"/></g>
<text x="66" y="133" font-size="13" font-weight="700" fill="#4a9a66">2. Oráculo</text>
<text x="66" y="154" font-size="16" fill="currentColor">Informa a resposta certa:</text>
<text x="66" y="175" font-size="16" fill="currentColor">1890</text>
<path d="M162 195V226" stroke="currentColor" stroke-width="2" fill="none"/><path d="M157 225h10l-5 8z" fill="currentColor"/>
<path d="M20 233H304L318 265.5L304 298H20L6 265.5z" fill="#8a6fc0" fill-opacity=".13" stroke="#8a6fc0" stroke-width="2"/>
<g transform="translate(24 251.5)" fill="none" stroke="#8a6fc0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 10c0-3 2-5 5-5s5 2 5 4.500c0 3.500-5 4-5 8"/><circle cx="14" cy="23" r="1"/></g>
<text x="66" y="257" font-size="13" font-weight="700" fill="#8a6fc0">3. Pergunta</text>
<text x="66" y="278" font-size="16" fill="currentColor">Os dois são iguais?</text>
<path d="M162 298V347" stroke="currentColor" stroke-width="2" fill="none"/><path d="M157 346h10l-5 8z" fill="currentColor"/>
<rect x="141" y="308" width="42" height="24" rx="12" fill="#2f7d4f"/><text x="162" y="325" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">Sim</text>
<rect x="6" y="354" width="312" height="65" rx="8" fill="#4a9a66" fill-opacity=".13" stroke="#4a9a66" stroke-width="2"/>
<g transform="translate(24 372.5)" fill="none" stroke="#4a9a66" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="14" r="11"/><path d="M8.500 14.500l4 4 7-8.500"/></g>
<text x="66" y="378" font-size="13" font-weight="700" fill="#4a9a66">4. Verde</text>
<text x="66" y="399" font-size="16" fill="currentColor">A mudança avança</text>
<rect x="6" y="457" width="312" height="86" rx="8" fill="#c0761a" fill-opacity=".13" stroke="#c0761a" stroke-width="2"/>
<g transform="translate(24 486)" fill="none" stroke="#c0761a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="9" r="5"/><path d="M4 26c0-6 4-10 10-10s10 4 10 10"/></g>
<text x="66" y="481" font-size="13" font-weight="700" fill="#c0761a">5. Alguém do time</text>
<text x="66" y="502" font-size="16" fill="currentColor">Recebe o aviso vermelho e</text>
<text x="66" y="523" font-size="16" fill="currentColor">corrige</text>
<path d="M354 265.5V488Q354 500 342 500H330" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/>
<path d="M318 265.5H354" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/>
<path d="M332 491v18l-14-9z" fill="currentColor"/>
<rect x="333" y="253.5" width="42" height="24" rx="12" fill="#6b6559"/><text x="354" y="270.5" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">Não</text>
</svg>
<figcaption>Sem o oráculo, o teste não tem com o que comparar.</figcaption>
</figure>

Essa fonte da resposta certa se chama **oráculo** (*test oracle*). O glossário do ISTQB, entidade que certifica profissionais de teste, o define como [a fonte que determina o resultado esperado](https://glossary.istqb.org/en_US/term/test-oracle). Não tem relação com a empresa Oracle.

Todo teste tem um oráculo, mesmo que ninguém o chame assim. Cada tipo enxerga um erro e deixa passar outro:

| Oráculo | No site do Dr. Watson | O que deixa passar |
|---|---|---|
| Uma regra de formato | O ano tem quatro números | 1980 no lugar de 1890 |
| Uma fonte de referência | O ano é igual ao do livro | Um erro que já está no livro |
| A versão anterior | Só mudou o que foi pedido | Um erro que já estava no site |
| Uma relação que sempre vale | Mudar a ordem da lista não muda o número de casos | Um ano trocado |
| Uma pessoa | Holmes lê e estranha a data | O que ela não sabe ou não olhou |

**A resposta certa precisa vir de fora do que está sendo testado.** Se a IA escreve o programa, roda e copia o resultado como "esperado", o teste só confirma o que o programa já faz, inclusive o erro. Tire a resposta do pedido, do livro ou de quem conhece o assunto.

Para quem monta a pipeline, o jeito mais simples é guardar as respostas já conferidas em um arquivo e comparar:

```bash
diff gabarito.txt casos.txt
```

Se os dois forem iguais, o comando não mostra nada. Se forem diferentes, ele mostra as linhas e falha, o que para a pipeline. Vale para o que quase não muda. Quando um caso novo entra, o gabarito também muda, e outra pessoa deve conferir essa mudança.

**Quando ninguém sabe a resposta certa:** acontece com uma previsão ou com um texto escrito por IA. É o **problema do oráculo**. Um [estudo de 2015](https://doi.org/10.1109/TSE.2014.2372785), que reuniu a pesquisa sobre o tema, lembra que, quando nenhum oráculo automático é suficiente, a resposta final ainda vem de uma pessoa. Automatize as relações que sempre valem e deixe o julgamento para alguém.

### Quem faz o quê
| | Faz | Não deve decidir sozinha |
|---|---|---|
| **Pipeline** | Repete as conferências, sem cansar | Se a mudança é uma boa ideia |
| **IA** | Escreve testes, lê o erro e sugere o conserto | Afrouxar um teste para passar; publicar |
| **Pessoa** | Define o que testar, autoriza, responde pelo resultado | |

A coluna da direita é um combinado. Ele só vira trava se a IA não tiver a senha de publicação nem poder para mudar as regras.

A aprovação manual também tem um custo. Quem aprova vinte por dia sem olhar atrasa e não protege. Peça ok onde a pessoa sabe algo que a máquina não sabe, como "a data deste caso está certa?".

## Pipelines famosas
São relatos das próprias empresas, com data. Elas podem ter mudado desde então.

### Amazon: esperar é uma etapa
Segundo [o relato de 2020](https://aws.amazon.com/builders-library/automating-safe-hands-off-deployments/), a última conferência humana é a leitura do código, no começo. Depois disso, quase ninguém acompanha a publicação.

Três coisas permitem isso: testes em vários ensaios antes, alarmes que fazem a volta sozinhos e **paciência**.

A mudança sai em grupos, um pedaço do mundo por vez. Cada grupo começa por um único computador, que costuma atender no máximo 10% dos acessos. A pipeline espera pelo menos uma hora ali. Depois do primeiro pedaço do mundo, espera pelo menos 12 horas. Chegar a todos leva de quatro a cinco dias úteis. Muitos times também evitam publicar às sextas.

Essa espera se chama **bake time**, "tempo de forno". Alguns erros crescem devagar e só aparecem horas depois. Esperar sem ninguém medindo, porém, não protege de nada.

### Facebook: primeiro em casa
Em [2017](https://engineering.fb.com/2017/08/31/web/rapid-release-at-massive-scale/), o Facebook contou como passou de três publicações por dia para um fluxo quase contínuo, de poucas em poucas horas.

<figure class="desenho">
<svg viewBox="0 0 380 250" width="100%" style="max-width:460px" role="img" aria-label="A publicação do Facebook em três ondas, da menor para a maior. Primeiro, os funcionários. Depois, 2 por cento do público. Por fim, todos. Entre uma onda e outra, o sistema mede os erros e pode parar.">
<circle cx="48" cy="130" r="20" fill="#4a9a66" fill-opacity=".25" stroke="#4a9a66" stroke-width="3"/>
<circle cx="150" cy="130" r="36" fill="#4a9a66" fill-opacity=".25" stroke="#4a9a66" stroke-width="3"/>
<circle cx="298" cy="130" r="72" fill="#4a9a66" fill-opacity=".25" stroke="#4a9a66" stroke-width="3"/>
<path d="M74 130H102M94 122L104 130L94 138" stroke="currentColor" stroke-width="3" fill="none"/>
<path d="M192 130H216M208 122L218 130L208 138" stroke="currentColor" stroke-width="3" fill="none"/>
<text x="48" y="136" font-size="17" font-weight="700" fill="currentColor" text-anchor="middle">1</text>
<text x="150" y="136" font-size="17" font-weight="700" fill="currentColor" text-anchor="middle">2</text>
<text x="298" y="136" font-size="17" font-weight="700" fill="currentColor" text-anchor="middle">3</text>
<text x="4" y="232" font-size="16" fill="currentColor">Funcionários</text>
<text x="150" y="80" font-size="16" fill="currentColor" text-anchor="middle">2% do público</text>
<text x="298" y="232" font-size="16" fill="currentColor" text-anchor="middle">Todos</text>
<text x="4" y="24" font-size="16" fill="currentColor">Em cada seta: medir os erros antes de seguir</text>
</svg>
<figcaption>O erro que aparece na onda 1 não chega à onda 3. Os círculos não estão em escala.</figcaption>
</figure>

Os funcionários usam primeiro e têm um botão de emergência que para tudo. Além disso, muitas novidades saem desligadas, atrás de um interruptor.

### Google: nem todo teste roda antes
[No livro da empresa](https://abseil.io/resources/swe-book/html/ch23.html), o sistema de testes recebe mais de 50 mil mudanças por dia. Rodar tudo antes de aceitar cada uma sairia caro demais.

A solução é dividir. Os testes rápidos e confiáveis rodam **antes** de a mudança entrar. Os demorados rodam **depois**. O preço é aceitar que algo quebrado entre de vez em quando. Por isso, cada time tem um responsável por largar tudo e consertar.

### GitHub: publicar antes de juntar
Em um relato de 2015, o GitHub contou que faz o contrário da maioria. A mudança vai ao ar primeiro e [só entra na versão oficial depois de confirmada](https://github.blog/engineering/engineering-principles/deploying-branches-to-github-com/). Assim, a versão oficial é sempre uma que já funcionou, e voltar é publicá-la de novo.

Com muita gente, isso vira fila. Em [2024](https://github.blog/engineering/engineering-principles/how-github-uses-merge-queue-to-ship-hundreds-of-changes-every-day/), eles contaram que uma **fila de junção** (*merge queue*) agrupa as mudanças, testa o grupo e tira a que atrapalha. Ela resolve um caso traiçoeiro: duas mudanças que passam sozinhas e quebram juntas.

### Netflix: a máquina lê o canário
Em 2018, Netflix e Google abriram o [Kayenta](https://cloud.google.com/blog/products/gcp/introducing-kayenta-an-open-automated-canary-analysis-tool-from-google-and-netflix). Ele compara os números da versão nova com os da antiga e dá uma nota. Conforme a nota, a publicação segue, para ou chama uma pessoa.

### O que copiar e o que deixar
| De quem | Copie, mesmo sendo pequeno | Deixe para quando crescer |
|---|---|---|
| Amazon | Esperar e olhar antes de encerrar; evitar a sexta-feira | Publicar no mundo em grupos |
| Facebook | Usar em casa antes do cliente | Publicar para 2% do público |
| Google | Separar teste rápido de demorado | Sistema próprio de testes |
| GitHub | Ter sempre uma versão boa para voltar | Fila de junção |
| Netflix | Escolher antes quais números olhar | Nota automática |

## Duas falhas que ensinam mais

### CrowdStrike, 2024: o conferente também erra
Em 19 de julho de 2024, uma atualização de segurança derrubou computadores com Windows no mundo todo. O arquivo tinha dados com problema, e o programa que devia barrá-lo [tinha um defeito e deixou passar](https://www.crowdstrike.com/en-us/blog/falcon-content-update-preliminary-post-incident-report/). A empresa desfez a mudança 78 minutos depois, mas muitas máquinas já não ligavam direito.

Era um arquivo de configuração, não um programa novo. Entre as medidas que a empresa anunciou está publicar esse tipo de arquivo aos poucos, começando por um canário.

**A lição:** nenhuma conferência é a última. O que limita o estrago é o que vem depois dela: publicar para poucos primeiro, se houver movimento, e ter a volta pronta.

### SolarWinds, 2020: a pipeline como alvo
Invasores entraram na montagem do programa da SolarWinds. Durante a montagem, um código malicioso [trocava um arquivo pelo deles](https://www.crowdstrike.com/en-us/blog/sunspot-malware-technical-analysis/). O código guardado pelo time continuava limpo. O governo dos Estados Unidos estimou [cerca de 18 mil clientes](https://www.cisa.gov/news-events/news/joint-statement-federal-bureau-investigation-fbi-cybersecurity-and-infrastructure) afetados pelo produto alterado, com um número bem menor invadido em seguida.

**A lição:** quem controla a pipeline controla o que chega ao cliente. Cuide dela como cuida do cofre:

- Dê a cada etapa só as senhas de que ela precisa. A etapa de testes não precisa da senha de publicação.
- Deixe poucas pessoas mudarem a pipeline, sempre com leitura de outra.
- Peça a quem é da área para fixar a versão exata das peças de terceiros. No GitHub, isso é o [código longo que identifica cada mudança](https://docs.github.com/en/actions/reference/security/secure-use), não o número da versão. As bibliotecas do projeto se fixam em outro lugar, o arquivo de travamento (*lockfile*).

Esses cuidados reduzem a chance, mas não teriam garantido o caso acima. Para saber de onde um pacote veio, existem os [atestados de origem](https://docs.github.com/en/actions/concepts/security/artifact-attestations). A lista da [OWASP](https://owasp.org/www-project-top-10-ci-cd-security-risks/) reúne os dez riscos mais comuns.

## Nem toda pipeline é de programa
Qualquer trabalho que passa por etapas em ordem pode virar pipeline. Este jornal é um exemplo:

No desenho, Lestrade, Watson e Mycroft são **agentes de IA** do jornal. Só os nomes vêm das histórias: este Watson não é o doutor do nosso exemplo.

<figure class="desenho">
<svg viewBox="0 0 380 963" width="100%" style="max-width:460px" role="img" aria-label="A pipeline de notícias do Dr. Watsonews. 1. Script: Baixa as notícias do dia 2. Lestrade: Separa o que importa e marca o risco 3. Watson: Confere os fatos na fonte. Nos casos difíceis, o Mycroft também 4. Sessão principal: Junta os pareceres em um veredito 5. Pergunta: As provas sustentam a notícia? Se não, vai para o passo 8. 6. Script: Monta o jornal 7. Pronto: A notícia sai com o veredito 8. Descartada: Vai para a lista de descartes, com o motivo">
<rect x="6" y="6" width="312" height="65" rx="8" fill="#4a9a66" fill-opacity=".13" stroke="#4a9a66" stroke-width="2"/>
<g transform="translate(24 24.5)" fill="none" stroke="#4a9a66" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="14" r="5"/><path d="M14 3v5M14 20v5M3 14h5M20 14h5M6.200 6.200l3.600 3.600M18.200 18.200l3.600 3.600M6.200 21.800l3.600-3.600M18.200 9.800l3.600-3.600"/></g>
<text x="66" y="30" font-size="13" font-weight="700" fill="#4a9a66">1. Script</text>
<text x="66" y="51" font-size="16" fill="currentColor">Baixa as notícias do dia</text>
<path d="M162 71V102" stroke="currentColor" stroke-width="2" fill="none"/><path d="M157 101h10l-5 8z" fill="currentColor"/>
<rect x="6" y="109" width="312" height="86" rx="8" fill="#3f86c9" fill-opacity=".13" stroke="#3f86c9" stroke-width="2"/>
<g transform="translate(24 138)" fill="none" stroke="#3f86c9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="9" width="20" height="15" rx="4"/><path d="M14 9V4M10 15v3M18 15v3"/><circle cx="14" cy="3" r="1.5"/></g>
<text x="66" y="133" font-size="13" font-weight="700" fill="#3f86c9">2. Lestrade</text>
<text x="66" y="154" font-size="16" fill="currentColor">Separa o que importa e</text>
<text x="66" y="175" font-size="16" fill="currentColor">marca o risco</text>
<path d="M162 195V226" stroke="currentColor" stroke-width="2" fill="none"/><path d="M157 225h10l-5 8z" fill="currentColor"/>
<rect x="6" y="233" width="312" height="107" rx="8" fill="#3f86c9" fill-opacity=".13" stroke="#3f86c9" stroke-width="2"/>
<g transform="translate(24 272.5)" fill="none" stroke="#3f86c9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="9" width="20" height="15" rx="4"/><path d="M14 9V4M10 15v3M18 15v3"/><circle cx="14" cy="3" r="1.5"/></g>
<text x="66" y="257" font-size="13" font-weight="700" fill="#3f86c9">3. Watson</text>
<text x="66" y="278" font-size="16" fill="currentColor">Confere os fatos na fonte.</text>
<text x="66" y="299" font-size="16" fill="currentColor">Nos casos difíceis, o</text>
<text x="66" y="320" font-size="16" fill="currentColor">Mycroft também</text>
<path d="M162 340V371" stroke="currentColor" stroke-width="2" fill="none"/><path d="M157 370h10l-5 8z" fill="currentColor"/>
<rect x="6" y="378" width="312" height="86" rx="8" fill="#3f86c9" fill-opacity=".13" stroke="#3f86c9" stroke-width="2"/>
<g transform="translate(24 407)" fill="none" stroke="#3f86c9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="9" width="20" height="15" rx="4"/><path d="M14 9V4M10 15v3M18 15v3"/><circle cx="14" cy="3" r="1.5"/></g>
<text x="66" y="402" font-size="13" font-weight="700" fill="#3f86c9">4. Sessão principal</text>
<text x="66" y="423" font-size="16" fill="currentColor">Junta os pareceres em um</text>
<text x="66" y="444" font-size="16" fill="currentColor">veredito</text>
<path d="M162 464V495" stroke="currentColor" stroke-width="2" fill="none"/><path d="M157 494h10l-5 8z" fill="currentColor"/>
<path d="M20 502H304L318 545L304 588H20L6 545z" fill="#8a6fc0" fill-opacity=".13" stroke="#8a6fc0" stroke-width="2"/>
<g transform="translate(24 531)" fill="none" stroke="#8a6fc0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 10c0-3 2-5 5-5s5 2 5 4.500c0 3.500-5 4-5 8"/><circle cx="14" cy="23" r="1"/></g>
<text x="66" y="526" font-size="13" font-weight="700" fill="#8a6fc0">5. Pergunta</text>
<text x="66" y="547" font-size="16" fill="currentColor">As provas sustentam a</text>
<text x="66" y="568" font-size="16" fill="currentColor">notícia?</text>
<path d="M162 588V637" stroke="currentColor" stroke-width="2" fill="none"/><path d="M157 636h10l-5 8z" fill="currentColor"/>
<rect x="141" y="598" width="42" height="24" rx="12" fill="#2f7d4f"/><text x="162" y="615" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">Sim</text>
<rect x="6" y="644" width="312" height="65" rx="8" fill="#4a9a66" fill-opacity=".13" stroke="#4a9a66" stroke-width="2"/>
<g transform="translate(24 662.5)" fill="none" stroke="#4a9a66" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="14" r="5"/><path d="M14 3v5M14 20v5M3 14h5M20 14h5M6.200 6.200l3.600 3.600M18.200 18.200l3.600 3.600M6.200 21.800l3.600-3.600M18.200 9.800l3.600-3.600"/></g>
<text x="66" y="668" font-size="13" font-weight="700" fill="#4a9a66">6. Script</text>
<text x="66" y="689" font-size="16" fill="currentColor">Monta o jornal</text>
<path d="M162 709V740" stroke="currentColor" stroke-width="2" fill="none"/><path d="M157 739h10l-5 8z" fill="currentColor"/>
<rect x="6" y="747" width="312" height="86" rx="8" fill="#4a9a66" fill-opacity=".13" stroke="#4a9a66" stroke-width="2"/>
<g transform="translate(24 776)" fill="none" stroke="#4a9a66" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="14" r="11"/><path d="M8.500 14.500l4 4 7-8.500"/></g>
<text x="66" y="771" font-size="13" font-weight="700" fill="#4a9a66">7. Pronto</text>
<text x="66" y="792" font-size="16" fill="currentColor">A notícia sai com o</text>
<text x="66" y="813" font-size="16" fill="currentColor">veredito</text>
<rect x="6" y="871" width="312" height="86" rx="8" fill="#4a9a66" fill-opacity=".13" stroke="#4a9a66" stroke-width="2"/>
<g transform="translate(24 900)" fill="none" stroke="#4a9a66" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="14" r="11"/><path d="M8.500 14.500l4 4 7-8.500"/></g>
<text x="66" y="895" font-size="13" font-weight="700" fill="#4a9a66">8. Descartada</text>
<text x="66" y="916" font-size="16" fill="currentColor">Vai para a lista de</text>
<text x="66" y="937" font-size="16" fill="currentColor">descartes, com o motivo</text>
<path d="M354 545V902Q354 914 342 914H330" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/>
<path d="M318 545H354" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/>
<path d="M332 905v18l-14-9z" fill="currentColor"/>
<rect x="333" y="533" width="42" height="24" rx="12" fill="#6b6559"/><text x="354" y="550" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">Não</text>
</svg>
<figcaption>As etapas mudam. A lógica de conferir antes de avançar é a mesma.</figcaption>
</figure>

| Tipo | O que entra | O que sai | A conferência que mais importa |
|---|---|---|---|
| Programa | Código | Site no ar | Funciona para o cliente? |
| [Dados](https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl) (ETL) | Ocorrências de cada delegacia | Relatório | Os números batem com a origem? |
| [Modelo de IA](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning) | Exemplos | Modelo em uso | Ainda acerta com dados novos? |
| Conteúdo | Notícias | Jornal | Há prova? |

Dados e modelos têm um perigo a mais: a pipeline pode ficar toda verde com o resultado errado. O programa rodou, mas uma delegacia mandou a planilha vazia. Confira o conteúdo, não só se terminou.

## Faça uma vez, com as próprias mãos
Vamos criar uma pipeline de uma etapa, que confere se todo caso da lista tem ano. Primeiro ela vai falhar, de propósito. Leva uns 15 minutos.

1. No GitHub, clique em **+**, no alto, e em **New repository**. Dê o nome `casos`, marque **Add README** e clique em **Create repository**.
2. Clique em **Add file** e em **Create new file**. No nome, escreva `casos.txt`. No conteúdo, cole as três linhas:

```text
Um Escândalo na Boêmia: 1888
A Liga dos Ruivos
A Faixa Malhada: 1883
```

3. Clique em **Commit changes** e confirme com o mesmo botão na janela que abre. **Commit** é salvar com registro: fica anotado quem mudou, o quê e quando.
4. Crie outro arquivo do mesmo jeito. O nome é `.github/workflows/conferir.yml`, com o ponto no início. A cada barra que você digita, o GitHub cria uma pasta e o campo muda de aparência. É assim mesmo. Abra o bloco abaixo, cole o conteúdo e salve com **Commit changes**.

<details><summary>Arquivo da pipeline: abra e copie inteiro</summary>

```yaml
name: Conferir casos
on: push
permissions:
  contents: read
jobs:
  conferir:
    runs-on: ubuntu-latest
    timeout-minutes: 5
    steps:
      - uses: actions/checkout@v7
      - name: A lista não está vazia
        run: grep -q '[^[:space:]]' casos.txt
      - name: Todo caso tem ano
        run: |
          if grep -v '^[[:space:]]*$' casos.txt | grep -vE ': [0-9]{4}[[:space:]]*$'; then
            echo "Corrija as linhas acima. O formato é Nome do caso: 1890"
            exit 1
          fi
          echo "Tudo certo: todo caso tem ano."
```

`on: push` é o gatilho. `steps` são os passos. A conferência de lista vazia existe por um motivo: sem ela, um arquivo em branco passaria como certo, porque não teria nenhum caso sem ano.

</details>

5. Abra a aba **Actions**, no alto da página. Aparece uma linha com o nome da sua última mudança. Em cerca de um minuto, ela ganha um **X vermelho**.
6. Clique nessa linha e depois em **conferir**, o nome da etapa. O passo **Todo caso tem ano** tem um X. Clique nele: aparece `A Liga dos Ruivos` e o que corrigir.

![Tela de uma execução do GitHub Actions. O nome da tarefa fica no alto. Abaixo vem a lista de passos, cada um com um sinal de certo e o tempo que levou.](imagens/github-actions-passos.png)
*A tela é parecida com esta. Cada linha é um passo e abre com um clique. Imagem: documentação do GitHub.*

7. Volte à aba **Code**, abra `casos.txt` e clique no lápis. Troque `A Liga dos Ruivos` por `A Liga dos Ruivos: 1890` e salve com **Commit changes**, como no passo 3.
8. Abra **Actions** de novo. A linha nova termina com um **sinal verde**. Funcionou.

Agora repare no limite. No livro, o caso é de 1890. Se você digitar `1980` por engano, continua verde. A pipeline confere se **há** um ano, não se ele está certo. O oráculo dela só conhece o formato. Essa parte é sua.

Repare também que a lista errada foi salva mesmo assim. Esta pipeline avisa, mas não impede. Para apagar tudo depois, vá em **Settings** e, no fim da página, em **Delete this repository**.

### Para quem vai montar a completa
Esta parte é para quem cuida do projeto. Se não é você, pode pular e mostrar esta parte a essa pessoa. Aqui, `main` é a versão oficial, *branch* é uma cópia, e *pull request* é o pedido para juntar a cópia à oficial.

O arquivo abaixo tem montagem, ensaio, aprovação e publicação. Os roteiros `.sh` são do seu projeto: troque pelos seus comandos. Os arquivos passaram em um verificador de formato, mas não foram executados em um projeto real. Teste antes em um de mentira.

<details><summary>Arquivo de uma pipeline com ensaio e aprovação</summary>

```yaml
name: Do teste à publicação
on:
  pull_request:
  push:
    branches: [main]
permissions:
  contents: read
jobs:
  montar:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v7
      - run: ./conferir.sh        # rápido e barato primeiro
      - run: ./montar.sh          # cria a pasta site/ uma única vez
      - uses: actions/upload-artifact@v7
        if: github.event_name == 'push'   # só guarda o que entrou na main
        with:
          name: site
          path: site/
          if-no-files-found: error
  ensaio:
    if: github.event_name == 'push'
    needs: montar
    runs-on: ubuntu-latest
    timeout-minutes: 15
    environment: ensaio
    concurrency: ensaio
    steps:
      - uses: actions/checkout@v7
      - uses: actions/download-artifact@v8
        with:
          name: site
          path: site/
      - run: ./publicar.sh ensaio
        env:
          SENHA: ${{ secrets.SENHA_PUBLICACAO }}
      - run: ./testar-no-ar.sh ensaio
  producao:
    needs: ensaio
    runs-on: ubuntu-latest
    timeout-minutes: 15
    environment: producao         # aqui entra a aprovação de uma pessoa
    concurrency: producao
    steps:
      - uses: actions/checkout@v7
      - uses: actions/download-artifact@v8
        with:
          name: site            # o mesmo pacote que passou no ensaio
          path: site/
      - run: ./publicar.sh producao
        env:
          SENHA: ${{ secrets.SENHA_PUBLICACAO }}
      - run: ./testar-no-ar.sh producao
```

**O que ele não tem:** conferência de segurança, publicação aos poucos e volta automática. Se `testar-no-ar.sh` falhar em produção, o site novo **continua no ar** até alguém usar o arquivo de volta, logo abaixo.

**Arquivos que começam com ponto ficam de fora do pacote**, sem aviso. Se o site usa `.htaccess` ou `.well-known`, acrescente `include-hidden-files: true` ao `upload-artifact`. Antes, confira se não há senha na pasta.

**Falta fixar as peças.** `@v7` e `@v8` são versões que podem mudar. Troque pelo código completo do commit e deixe a versão em um comentário.

</details>

<details><summary>Arquivo para voltar à versão anterior</summary>

```yaml
name: Voltar a versão anterior
on:
  workflow_dispatch:
    inputs:
      execucao:
        description: Número da última execução que funcionou no ar
        required: true
permissions:
  contents: read
  actions: read                   # para baixar o pacote de outra execução
jobs:
  voltar:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    environment: producao         # pede a mesma aprovação
    concurrency: producao
    steps:
      - uses: actions/checkout@v7
      - uses: actions/download-artifact@v8
        with:
          name: site
          path: site/
          run-id: ${{ inputs.execucao }}
          github-token: ${{ github.token }}
      - run: ./publicar.sh producao
        env:
          SENHA: ${{ secrets.SENHA_PUBLICACAO }}
      - run: ./testar-no-ar.sh producao
```

Salve ao lado do outro. Para usar:

1. Recuse ou cancele as publicações pendentes. Uma mais nova pode passar na frente da volta e cancelá-la.
2. Ache, em **Do teste à publicação**, a última execução que **funcionou no ar**. O número dela está no fim do endereço da página, depois de `/runs/`.
3. Abra **Actions**, **Voltar a versão anterior**, **Run workflow**, e cole o número.
4. Espere terminar, aprove se for pedido e abra o site.
5. **Desfaça a mudança ruim na `main`**, com **Revert** no pull request dela. Senão, a próxima publicação a põe no ar de novo.

Só a pasta `site/` volta. Se o defeito está nos roteiros ou em uma configuração de fora, conserte-o lá.

O pacote fica guardado [90 dias por padrão](https://docs.github.com/en/organizations/managing-organization-settings/configuring-the-retention-period-for-github-actions-artifacts-and-logs-in-your-organization). Se o seu site muda pouco, guarde também uma cópia fora dali.

</details>

**A aprovação não vem do arquivo.** Ela é ligada nos ambientes, e a ordem importa. Se o arquivo citar um ambiente que não existe, o GitHub cria um **sem proteção** e publica sem perguntar.

1. Antes de salvar os arquivos, crie `ensaio` e `producao` em **Settings**, **Environments**. O nome precisa ser idêntico, sem acento.
2. Em `producao`, ligue **Required reviewers** e escolha quem aprova. Com duas pessoas ou mais, ligue também **Prevent self-review**.
3. Desmarque **Allow administrators to bypass configured protection rules**. Senão, quem administra pode pular a aprovação.
4. Em **Deployment branches**, permita só a `main`. Guarde a senha de publicação nos segredos deste ambiente, com o nome `SENHA_PUBLICACAO`. O `ensaio` tem a dele, diferente.
5. Proteja também a `main`: mudança só por pull request, com aprovação de outra pessoa e o resultado de `montar` exigido. Quem consegue mudar os roteiros sem leitura consegue publicar qualquer coisa.
6. Faça uma mudança de teste. A execução tem de **parar e mostrar Review deployments**. Se passou direto, a aprovação não está ligada.

O que existe [depende do plano](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments):

| Projeto | Proteção da `main` | Segredo do ambiente e limite de branch | Aprovação |
|---|---|---|---|
| Público | Sim | Sim | Sim |
| Privado, plano gratuito | Não | Não | Não |
| Privado, Pro ou Team | Sim | Sim | Não |
| Privado, Enterprise | Sim | Sim | Sim |

Sem a aprovação, pare a pipeline no ensaio e deixe a publicação para uma pessoa autorizada.

**Dois cuidados ao aprovar:**

- **Veja se o ensaio mostra a mudança que você vai aprovar.** Se outra entrou depois, o ensaio já é o dela. Ajuda pôr o número da versão no rodapé do site.
- **Recuse o que ficou para trás.** Aprovar ou repetir uma execução antiga depois de uma nova leva o site para trás.

## Por onde começar no seu time
1. **Desenhe o caminho de hoje**, do pedido até o cliente, com as partes manuais e as esperas. É o que [Martin Fowler sugere](https://martinfowler.com/bliki/DeploymentPipeline.html) antes de automatizar.
2. Marque onde os erros costumam escapar. Automatize **essa** conferência primeiro.
3. Escreva como se volta atrás e teste uma vez.
4. Só então automatize a publicação.

Site que muda duas vezes por ano não precisa de pipeline completa. Uma lista de conferência e uma cópia da versão anterior resolvem.

## Se der errado
**A pipeline não começou.** Confira se o arquivo está em `.github/workflows/` e termina em `.yml`. Depois veja se a aba **Actions** está ligada.

**Falhou, e ninguém mudou nada ali.** Abra o passo vermelho e leia as últimas linhas. Se for queda de rede, use **Re-run jobs**, uma vez, e só se nada mais novo já foi publicado. Se falhar de novo, trate como erro de verdade.

**Ficou lenta.** Olhe quanto cada etapa demora e comece pela maior. Testes que não dependem um do outro podem rodar ao mesmo tempo.

**Publicou, e o site quebrou.** Primeiro, veja se há dado apagado ou sinal de invasão. Se houver, não mexa e chame quem é da área. Se não:

1. Avise os clientes por onde pedir ajuda enquanto isso, como o telefone.
2. Volte a versão anterior com a folha que você combinou. Sem folha, ligue para quem cuida do site ou para o substituto.
3. Abra o site e envie um pedido de teste. Só então diga que voltou.
4. Peça para desfazer também a mudança na versão oficial. Senão, o erro volta na próxima publicação.

**A urgência não pode esperar a pipeline.** Combine antes um caminho curto: menos espera, mas ainda com os testes rápidos e a leitura de uma segunda pessoa.

## Confira se entendeu
<details><summary>Tudo ficou verde, e A Liga dos Ruivos foi ao ar com o ano 1980, em vez de 1890. A pipeline falhou?</summary>
Não. Ela conferiu o que mandaram: se há um ano. Saber se ele está certo é papel de quem aprova. Dá para acrescentar um aviso para ano muito distante dos outros casos.
</details>

<details><summary>O teste falhou, e a IA resolveu mudando o teste. Pode seguir?</summary>
Ainda não. Leia o que mudou no teste. Às vezes ele estava mesmo desatualizado. Às vezes a IA só desligou o alarme.
</details>

<details><summary>A IA escreveu o programa e os testes, e tudo ficou verde. O que você pergunta?</summary>
De onde veio a resposta esperada. Se saiu do próprio programa, o teste só mostra que ele continua igual, não que está certo. Ela precisa vir do pedido ou de uma fonte de fora.
</details>

<details><summary>O site passou no ensaio, mas foi montado de novo para publicar. Qual é o risco?</summary>
O que foi ao ar não é o que foi testado. Uma peça de terceiros pode ter mudado entre as duas montagens. Monte uma vez e publique o mesmo pacote.
</details>

## As palavras deste guia
| Palavra | Como se fala | O que é |
|---|---|---|
| Pipeline | páip-láin | O caminho automático, com etapas em ordem |
| Etapa | | Um posto do caminho. Se falha, o resto não anda |
| Jidoka | ji-dô-ka | Parar assim que algo sai errado |
| Commit | co-mít | Salvar uma mudança com registro de quem fez e quando |
| Gatilho | | O que liga a pipeline |
| Montagem | *build*, bíld | Juntar as partes e gerar o produto pronto |
| Pacote | *artifact*, ár-ti-fékt | O produto montado, guardado para publicar |
| Ensaio | *staging*, stêi-djin | Uma cópia parecida com a real, que o cliente não vê |
| Publicação | *deploy*, di-plói | Colocar no ar |
| Volta | *rollback*, rôl-bék | Pôr a versão anterior de novo no ar |
| Canário | *canary*, ca-né-ri | Publicar para poucos e medir antes de seguir |
| Interruptor | *feature flag*, fí-tchur flég | Ligar ou desligar uma novidade já publicada |
| Oráculo | *oracle*, ó-ra-col | A fonte que diz ao teste qual é a resposta certa |
| Bake time | bêik táim | A espera para um erro lento aparecer |
| Fila de junção | *merge queue*, mêrdj kiú | Testa as mudanças em grupo antes de juntar |

## Para se aprofundar
- [Os padrões da entrega contínua](https://continuousdelivery.com/implementing/patterns/), de Jez Humble
- [Entender o GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions), na documentação oficial
- [Pipelines no GitLab](https://docs.gitlab.com/ci/pipelines/), para comparar com outra ferramenta

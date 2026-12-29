<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../marca/logo/simbolo-escuro.svg">
  <img src="../marca/logo/simbolo.svg" width="128" height="128" alt="Dr. Watson em pixel art, com a lupa no olho">
</picture>

# Laboratório 221B

**Elementar, meu caro hacker: primeiro a autorização, depois o comando.**

Um dos três serviços do [Dr. Watsonews](../README.md), ao lado do [Jornal](../jornal/README.md) e da [Baker Street](../baker-street/README.md).

[Usar](#usar) · [O que cada ficha traz](#o-que-cada-ficha-traz) · [Como é feita](#como-uma-ficha-é-feita) · [Como ler a avaliação](#como-ler-a-avaliação) · [Regras white hat](#regras-white-hat) · [Problemas](#problemas-comuns)

</div>

---

## O que é

Fichas de estudo e avaliação de ferramentas de hacking, sempre para uso **white hat**: pentest autorizado, bug bounty dentro do escopo, CTF, laboratório próprio e defesa.

Cada ficha responde a quatro perguntas:

1. Como a ferramenta funciona por dentro?
2. Como eu uso, com segurança, em um laboratório?
3. Como a defesa percebe que ela foi usada?
4. Vale a pena adotar?

O público é quem trabalha ou estuda segurança. Para uma explicação sem termos técnicos, peça um guia na [Baker Street](../baker-street/README.md) com `para: iniciantes`.

> [!IMPORTANT]
> Só use estas ferramentas em sistemas seus ou com autorização por escrito. No Brasil, invadir dispositivo alheio é crime (art. 154-A do Código Penal).

## Usar

No Claude Code, na pasta do projeto:

```text
/ferramenta nmap
/ferramenta nmap foco: scripts NSE
/ferramenta burp suite base: https://exemplo.com/tutorial
```

| Opção | Para quê |
|---|---|
| Só o nome | Ficha completa |
| `foco:` | Aprofunda um uso específico |
| `base:` | Parte de um tutorial que você já tem e aponta o que está errado ou desatualizado |
| Sem nada | Lista as fichas que já existem |

Rodar de novo para a mesma ferramenta **atualiza** a ficha: refaz só o que mudou, como versão, opções e falhas conhecidas, e mantém as suas anotações.

### O que entra e o que não entra

| Entra | Não entra |
|---|---|
| Ferramenta com projeto conhecido, distribuição oficial e uso legítimo em segurança, como Nmap, Burp Suite, Wireshark e Metasploit | Malware, ransomware, ferramenta de DDoS, kit de phishing com marca real, versão crackeada e código avulso de exploração de CVE |

Se a ferramenta não entra, o comando para e explica o motivo.

## O que cada ficha traz

| Seção | O que você encontra |
|---|---|
| Em 30 segundos | O que é, quando usar, a ressalva principal e a recomendação |
| Ficha técnica | Site, licença, versão, plataformas e privilégio necessário |
| Uso autorizado | O que precisa estar no escopo assinado e o risco para o alvo |
| Como funciona por dentro | O mecanismo, passo a passo |
| Instalação segura | Fonte oficial e como conferir se o arquivo é legítimo |
| Laboratório | O alvo usado, como subir e como derrubar |
| Tutorial passo a passo | Do básico ao intermediário, com a leitura de cada saída |
| Limites e falsos resultados | O que ela não vê e como confirmar um achado |
| Como detectar e se defender | Rastros, técnicas do MITRE ATT&CK e regras de detecção |
| Avaliação | As notas e a recomendação |
| Fontes | Os links usados |

As onze seções são obrigatórias: **ficha incompleta não entra na página**. A ficha também pode trazer alternativas, uma cola rápida, exercícios com resposta e o registro de como foi feita.

## Como uma ficha é feita

```mermaid
flowchart TD
    A["1. Escopo: a ferramenta pode entrar?"] --> B["2. Pesquisa em paralelo"]
    B --> C["Watson: versão, licença e falhas"]
    B --> D["Mecanismo e tutorial"]
    B --> E["Defesa: rastros e detecção"]
    C --> F["3. Laboratório local"]
    D --> F
    E --> F
    F --> G["4. Watson confere o que ficou incerto"]
    G --> H["Mycroft procura exagero"]
    H --> I["5. Nota, recomendação e página"]
```

- **Pesquisa:** três frentes ao mesmo tempo. Versão, licença e data vêm sempre do projeto oficial, nunca de tutorial.
- **Laboratório:** o tutorial é executado contra um alvo local, feito para isso, como o OWASP Juice Shop. Quando dá, a ficha mostra também o rastro que o defensor veria.
- **Checagem:** o Watson confere o que ficou incerto. O Mycroft recebe as alegações de eficácia sem saber a nota pretendida.
- **Desempate:** o resultado do laboratório vale mais do que a promessa do projeto.

## Como ler a avaliação

### O que foi executado

| Nível | Quer dizer |
|---|---|
| `real` | O tutorial inteiro foi executado, e as saídas são as obtidas |
| `parcial` | Uma parte foi executada. Cada bloco diz qual é |
| `documental` | Nada foi executado. Comandos e saídas vêm da documentação oficial |

Olhe esse campo antes da nota. Uma ficha `documental` ensina, mas não prova que funcionou aqui.

### A nota

Cada critério vai de 0 a 5, com uma frase de evidência. A nota é a média.

| Critério | 0 a 1 | 5 |
|---|---|---|
| Eficácia | Não cumpre o que promete | Referência na função, com resultado reproduzido |
| Aprendizado | Sem documentação | Documentação completa e comunidade ativa |
| Manutenção | Abandonada | Versão recente, correções rápidas, vários mantenedores |
| Segurança de uso | Derruba o alvo ou teve incidente sem correção | Padrão seguro, com controle de ritmo e escopo |
| Valor para a defesa | Nenhum | A defesa ganha detecção, correção ou visibilidade |

Sem evidência, o critério recebe `s/d` (sem dados) e fica fora da média. Com menos de três critérios avaliados, a ficha sai sem nota.

### A recomendação

| Recomendação | Quer dizer |
|---|---|
| `ADOTAR` | Escolha padrão para a função |
| `EXPERIMENTAR` | Muito boa, mas teste antes no seu ambiente |
| `SITUACIONAL` | Vale em casos específicos, ou há alternativa melhor para o uso geral |
| `EVITAR` | Abandonada, insegura ou superada |

Ela vem das evidências, não só da nota: uma ferramenta com média alta pode ser `SITUACIONAL`.

## Regras white hat

1. **Só alvo próprio ou autorizado.** Os exemplos apontam para o laboratório local ou para endereços de documentação.
2. **Autorização antes do comando.** Toda ficha diz o que precisa estar no escopo.
3. **Ataque e defesa andam juntos.** Sem a parte de defesa, a ficha é recusada.
4. **Mecanismo sim, receita de abuso não.** Nada de exploit novo, evasão de antivírus passo a passo ou uso em massa.
5. **Só distribuição oficial**, com conferência de assinatura ou hash quando o projeto publica.
6. **Nada sensível na ficha:** sem IP público, usuário, senha ou chave reais.

O texto completo está em [`areas/ferramentas.md`](../areas/ferramentas.md).

### Permissões

Os comandos do laboratório **não vêm liberados**. O Claude Code pede sua aprovação para instalar e executar. Se você negar, ele não insiste: a ficha sai como `parcial` ou `documental`.

## Na página

O Laboratório 221B é a edição noturna: fundo preto, verde de terminal e fonte de código. Se você escolher o modo claro, só os terminais continuam escuros.

- **Buscar:** aperte `/` e digite nome, técnica ou comando.
- **Filtrar:** por recomendação e por categoria.
- **Baixar:** com a ficha aberta, **Baixar esta ficha** gera um PDF ou um arquivo para o Kindle, sempre com o aviso de uso autorizado. [Como funciona](../jornal/README.md#baixar-em-pdf-ou-para-o-kindle).

As categorias são onze: Reconhecimento e varredura, Web e APIs, Redes e tráfego, Senhas e credenciais, Exploração e pós-exploração, Active Directory e identidade, Cloud e contêineres, Wireless e hardware, Engenharia reversa, Forense e resposta, Detecção e defesa.

## O que fica no cofre

Uma nota por ferramenta em `<cofre>/ferramentas/<nome>.md`, sem data no nome. Arquivos úteis do laboratório ficam em `<cofre>/ferramentas/anexos/<nome>/`. O cofre é a pasta das suas notas: [como escolher onde ele fica](../README.md#configurar).

O cabeçalho da ficha, com valores fictícios:

```yaml
---
titulo: "Ferramenta Exemplo"
data: 2026-01-05
area: ferramentas
categoria: Web e APIs
resumo: "O que faz e para quem, em uma frase"
versao: "1.2.0"
licenca: "MIT"
recomendacao: EXPERIMENTAR
nota: 3.8
lab: parcial
tags: [ferramentas, web, open-source]
---
```

A página recusa a ficha se faltar `titulo`, `data`, `resumo`, `versao` ou `licenca`, ou se `categoria`, `recomendacao` ou `lab` tiverem valor fora da lista. Escreva a versão entre aspas, para `7.90` não virar `7.9`.

## Problemas comuns

Estas mensagens aparecem ao rodar `node scripts/jornal.mjs`:

| O que aparece | O que fazer |
|---|---|
| `RECUSADA … falta a seção` | Inclua a seção com o título exato, em `##` |
| `RECUSADA … categoria inválida` | Use um dos onze nomes, com acento e maiúscula iguais |
| `RECUSADA … nota fora de 0 a 5` | Use número com ponto, como `3.8` |
| `AVISO … possível IP público` | Confira. Número de versão com quatro partes também dispara o aviso |
| `AVISO … chave privada` ou `possível token` | Apague do texto e **troque a credencial**, se for verdadeira |

E durante a criação da ficha:

| Situação | O que fazer |
|---|---|
| Saiu `documental`, e você queria `real` | Rode de novo e aprove os comandos. Ter o Docker ajuda |
| A ferramenta tem interface gráfica ou licença paga | O laboratório pode ficar `parcial`. A ficha diz o que não foi testado |

## Limites

- A ficha vale para a versão indicada. Ferramenta muda, e ficha envelhece: atualize de tempos em tempos.
- Laboratório local não reproduz uma rede real, com volume e defesas de verdade.
- A nota ajuda a comparar, mas não substitui um teste no seu ambiente.

## Onde está cada coisa

Esta pasta guarda só a documentação. O código fica junto com o do resto do projeto:

```text
.claude/commands/ferramenta.md   o passo a passo da ficha
areas/ferramentas.md             escopo, regras, critérios e categorias
.claude/agents/                  Watson e Mycroft
scripts/cofre.mjs                as regras que a ficha precisa cumprir
scripts/jornal.mjs               confere a ficha e gera a página
jornal/template.html             o visual, no bloco "Laboratório 221B"
```

As categorias, as recomendações e as seções obrigatórias estão em `scripts/cofre.mjs` e também nos dois primeiros arquivos. Ao mudar uma, mude nos três. Esta verificação acusa diferença:

```bash
node scripts/jornal.mjs --check
```

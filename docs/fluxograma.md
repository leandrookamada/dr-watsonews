# Fluxograma do projeto

O projeto tem três partes. A notícia (A) e o código (B) se encontram no site (C).

| Parte | Situação |
|---|---|
| A. Notícia | Já existe |
| B. Código | Criada: `.github/workflows/validar-main.yml` |
| C. Site | Proposta, ainda não criada |

## A. Notícia

```mermaid
flowchart TD
  A1["Você roda /elementar tech"] --> A2["Script baixa os feeds"]
  A2 --> A3["Lestrade filtra e marca o risco"]
  A3 --> A4["Watson checa nas fontes"]
  A4 --> A5{"Risco alto ou<br>não confirmada?"}
  A5 -- Sim --> A6["Mycroft contesta"]
  A6 --> A7{"Risco alto?"}
  A7 -- Sim --> A8["Opinião externa<br>Gemini ou Groq"]
  A5 -- Não --> A9["Claude dá o veredito"]
  A7 -- Não --> A9
  A8 --> A9
  A9 --> A10["Nota gravada no cofre"]
  A10 --> A12["Na rotina diária, o Codex traduz<br>e um script confere"]
  A12 --> A11(["Vai para C"])
```

O radar `darkweb` não passa pela checagem. `/estudo`, `/ferramenta` e `/baker-street` têm caminhos próprios, mas também gravam no cofre.

Se a tradução falhar ou não passar na conferência, a nota segue em português. Guias, fichas e notícias antigas são traduzidos com `/traduzir`; a tradução de um guia só aparece depois que uma pessoa aprova.

## B. Código

```mermaid
flowchart TD
  B1["Você ou a IA abre um PR"] --> B2["GitHub testa os scripts"]
  B2 --> B3["Monta o jornal com notas de exemplo"]
  B3 --> B4["Abre a página em um navegador"]
  B4 --> B8["Confere se o merge derrubaria o site"]
  B8 --> B5{"Passou em tudo?"}
  B5 -- "Não: corrige" --> B1
  B5 -- Sim --> B6["Você faz o merge na main"]
  B6 --> B7(["Vai para C"])
```

Roda em todo pull request para a `main`. Com erro, a validação fica vermelha. Para o GitHub impedir o merge, a verificação `validar` precisa ser obrigatória nas regras da `main`.

Para rodar na sua máquina: `node scripts/validar-main.mjs`.

## C. Site

```mermaid
flowchart TD
  C1["Chegou nota nova ou merge na main"] --> C2["Monta o jornal com as notas reais"]
  C2 --> C3["Vercel publica em um endereço de teste"]
  C3 --> C4{"A página abre<br>com todas as notas?"}
  C4 -- Sim --> C5["O domínio passa para a versão nova"]
  C4 -- Não --> C6["O site continua na versão anterior<br>e você recebe um aviso"]
```

O domínio só muda depois da conferência. Por isso um erro não derruba o site.

## Por que o site quebrou

A página pronta (`jornal/index.html`) e o cofre ficam fora do Git. A Vercel copiava a `main`, não encontrava a página e publicava assim mesmo. O resultado é o erro 404. O deploy automático está desligado no `vercel.json`, e a validação não deixa religar enquanto a `main` não gerar um jornal com notícias.

## Falta decidir

De onde a parte C pega as notas reais:

- **Supabase (sugestão):** o site atualiza sozinho. O envio do cofre para lá já existe (`scripts/supabase.mjs`); falta a página ler do banco.
- **Seu computador:** mais simples, mas você publica com um comando. A parte C não roda sozinha.

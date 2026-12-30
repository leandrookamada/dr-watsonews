#!/usr/bin/env bash
# Versão em inglês das notas do dia, sem gastar cota do Claude: o Codex traduz e scripts/traducao.mjs confere.
# Só entra no cofre (<cofre>/en/) a tradução que passa na conferência. As outras notas saem em português.
#
# uso: scripts/externo/traduzir.sh [AAAA-MM-DD]
#
# Traduz as notas dessa data em diante e as que mudaram depois de traduzidas. Guia da Baker Street fica como
# rascunho até uma pessoa aprovar. O histórico é com o comando /traduzir, aos poucos.
# O Codex roda só para leitura e sem busca web: recebe o texto e devolve o texto. Quem grava é o script.
# Pedidos e respostas ficam em coleta/lotes/<data>/traducao/.
# Variáveis opcionais: TEMPO_TRADUCAO (s para tudo, padrão 1200), LIMITE_TRADUCAO (notas, padrão 60),
# PARALELO (traduções ao mesmo tempo, padrão 4).
set -u
raiz=$(cd "$(dirname "$0")/../.." && pwd)
data=${1:-$(date +%F)}
dir="$raiz/coleta/lotes/$data/traducao"
fim=$((SECONDS + ${TEMPO_TRADUCAO:-1200}))
cd "$raiz" || exit 1
command -v codex >/dev/null || { echo "codex não encontrado no PATH; as notas saem em português"; exit 1; }
mkdir -p "$dir"
notas=$(node scripts/traducao.mjs --desde "$data" --limite "${LIMITE_TRADUCAO:-60}" --nomes) || { echo "não consegui listar as notas"; exit 1; }
[[ -n $notas ]] || { echo "nada para traduzir"; exit 0; }

pede() { # $1 = arquivo sem extensão; pergunta ao Codex dentro do tempo que resta
  local resta=$((fim - SECONDS))
  (( resta > 0 )) || return 1
  rm -f "$1.out"
  timeout -k 10 "$resta" codex exec --skip-git-repo-check --ephemeral -s read-only -o "$1.out" - < "$1.md" > "$1.log" 2>&1
  [[ -s $1.out ]]
}
traduz() { # $1 = pasta/id
  local arq="$dir/${1//\//-}"
  node scripts/traducao.mjs --pedido "$1" > "$arq.md" || return 1
  pede "$arq" || { echo "$1: sem resposta (ver $arq.log)"; return 1; }
  node scripts/traducao.mjs --gravar "$1" "$arq.out" 2> "$arq.erros" && return 0
  # Segunda e última tentativa, com o que a conferência apontou.
  { echo; echo "A sua tradução anterior foi recusada. Corrija o que segue e responda de novo com a nota inteira."
    echo; echo "Erros:"; cat "$arq.erros"; echo; echo "Tradução recusada:"; cat "$arq.out"; } >> "$arq.md"
  pede "$arq" && node scripts/traducao.mjs --gravar "$1" "$arq.out" 2> "$arq.erros" && return 0
  echo "$1: recusada, fica em português: $(tr '\n' ';' < "$arq.erros")"
  return 1
}

while IFS= read -r nota; do
  while (( $(jobs -rp | wc -l) >= ${PARALELO:-4} )); do sleep 0.2; done
  (( SECONDS < fim )) || { echo "o tempo acabou; as notas que faltam ficam para a próxima"; break; }
  traduz "$nota" < /dev/null &
done <<< "$notas"
wait
faltam=$(node scripts/traducao.mjs --desde "$data" --limite "${LIMITE_TRADUCAO:-60}" --nomes | grep -c .)
echo "tradução: $(( $(grep -c . <<< "$notas") - faltam )) de $(grep -c . <<< "$notas") notas"
(( faltam == 0 ))

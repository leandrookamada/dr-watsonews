#!/usr/bin/env bash
# Rotina diária do Dr. Watsonews com verificadores externos, orquestrada fora do Claude Code.
#
# Tudo fora do Claude Code (sem gastar cota do Claude). Por área (tech, politica, ia, em paralelo):
#   1. scripts/externo/triagem.sh <área>    -> coleta + Lestrade (Codex) + lotes
#   2. scripts/externo/verificar.sh <área>  -> Watson = Codex, Mycroft = agy
#   3. scripts/externo/consenso.sh <área>   -> consenso, notas e edição (Codex)
# Em paralelo: scripts/externo/radar.sh darkweb (radar, sem checagem, Codex).
# Depois: scripts/externo/traduzir.sh (versão em inglês das notas do dia, Codex; TRADUZIR=0 pula, até 20 minutos).
# No fim: node scripts/jornal.mjs, scripts/publicar-site.sh (Vercel; PUBLICAR=0 pula) e
# scripts/supabase.mjs (cópia do cofre no banco; BANCO=0 pula; sem .env.local, nada é enviado).
#
# Agendado pelo Agendador de Tarefas do Windows (ver scripts/agendar-rotina.ps1).
# Logs em logs/<AAAA-MM-DD>/. Variáveis opcionais: AREAS (padrão "tech politica ia"),
# RADAR (padrão "darkweb"), LIMITE (histórias por área, padrão 12). Use "-" em AREAS ou RADAR para pular.
set -u
# Caminhos do Windows (C:\...) quebram o PATH do bash no ":"; converter com cygpath.
u() { cygpath -u "$1" 2>/dev/null || echo "$1"; }
export PATH="$(u "${USERPROFILE:-$HOME}")/.local/bin:$(u "${APPDATA:-$USERPROFILE/AppData/Roaming}")/npm:$(u "${LOCALAPPDATA:-$USERPROFILE/AppData/Local}")/agy/bin:/c/Program Files/nodejs:$PATH"
raiz=$(cd "$(dirname "$0")/.." && pwd)
cd "$raiz" || exit 1
data=$(date +%F)
log="$raiz/logs/$data"
mkdir -p "$log"
exec >> "$log/rotina.log" 2>&1
echo "=== $(date '+%F %T') início"

area_completa() {
  local a=$1
  echo "[$a] $(date +%T) triagem"
  bash scripts/externo/triagem.sh "$a" "${LIMITE:-12}" "$data" > "$log/$a-1-triagem.log" 2>&1
  if [[ ! -s coleta/lotes/$data/$a/plano.tsv ]]; then
    echo "[$a] triagem não gerou plano.tsv; área pulada (ver $a-1-triagem.log)"; return 1
  fi
  echo "[$a] $(date +%T) verificação externa"
  bash scripts/externo/verificar.sh "$a" "$data" > "$log/$a-2-verificacao.log" 2>&1
  echo "[$a] $(date +%T) consenso"
  bash scripts/externo/consenso.sh "$a" "$data" > "$log/$a-3-consenso.log" 2>&1
  echo "[$a] $(date +%T) fim: $(tail -1 "$log/$a-3-consenso.log")"
}

areas=${AREAS:-tech politica ia}; [[ $areas == - ]] && areas=""
radar=${RADAR:-darkweb}; [[ $radar == - ]] && radar=""
for a in $areas; do area_completa "$a" & done
for r in $radar; do
  ( echo "[$r] $(date +%T) radar"; bash scripts/externo/radar.sh "$r" "$data" > "$log/$r.log" 2>&1; echo "[$r] $(date +%T) fim: $(tail -1 "$log/$r.log")" ) &
done
wait

# Se falhar ou passar do tempo, o jornal sai do mesmo jeito: a nota sem tradução aparece em português.
if [[ ${TRADUZIR:-1} != 0 ]]; then
  echo "[inglês] $(date +%T) tradução"
  bash scripts/externo/traduzir.sh "$data" > "$log/traducao.log" 2>&1 || echo "[inglês] tradução incompleta (ver traducao.log)"
  echo "[inglês] $(date +%T) fim: $(tail -1 "$log/traducao.log")"
fi

node scripts/jornal.mjs
[[ ${PUBLICAR:-1} == 0 ]] || bash scripts/publicar-site.sh || echo "publicação do site falhou"
# Depois do site, para o banco não atrasar a publicação. Se falhar, as notas vão no próximo envio.
[[ ${BANCO:-1} == 0 ]] || node scripts/supabase.mjs || echo "cópia para o banco falhou ou ficou incompleta"
echo "=== $(date '+%F %T') fim"

#!/usr/bin/env bash
# Publica o jornal (jornal/index.html, gerado por scripts/jornal.mjs) em produção no projeto
# dr-watsonews da Vercel (dr-watsonews.vercel.app e dr-watsonews.lkamadas.com.br).
#
# Envia só o index.html, como site estático, pela CLI da Vercel (npx vercel).
# Autenticação: login da CLI no seu usuário (rode uma vez: npx vercel login) ou VERCEL_TOKEN.
# O projeto vem de VERCEL_ORG_ID e VERCEL_PROJECT_ID (padrões abaixo).
set -eu
raiz=$(cd "$(dirname "$0")/.." && pwd)
src="$raiz/jornal/index.html"
[[ -s $src ]] || { echo "sem jornal: rode node scripts/jornal.mjs"; exit 1; }
export VERCEL_ORG_ID=${VERCEL_ORG_ID:-team_cGODYpocJCQITTg4ZRllpng1}
export VERCEL_PROJECT_ID=${VERCEL_PROJECT_ID:-prj_J0nWOnaCtn1VenpH7wtXSExT3Lz4}
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
mkdir -p "$tmp/public"
cp "$src" "$tmp/public/index.html"
# site estático: sem build, servindo a pasta public/
printf '%s\n' '{"framework":null,"buildCommand":"","installCommand":"","outputDirectory":"public"}' > "$tmp/vercel.json"
tok=(); [[ -n ${VERCEL_TOKEN:-} ]] && tok=(--token "$VERCEL_TOKEN")
url=$(npx -y vercel@latest deploy "$tmp" --prod --yes "${tok[@]}")
echo "site publicado: $(date '+%F %T') $url"

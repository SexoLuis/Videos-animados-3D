#!/usr/bin/env bash
# Uso: scripts/hoja_planos.sh <slug> f1 f2 ...  → videos/<slug>/planos.png (hoja con los fotogramas pedidos)
set -euo pipefail
cd "$(dirname "$0")/.."
SLUG=$1; shift
export ENTRY="src/entradas/$SLUG.tsx" AUDIO="audio/$SLUG.wav" STILLS="../stills/$SLUG-planos"
cd video && rm -rf "$STILLS" && mkdir -p "$STILLS" && node stills.mjs "$@" 2>&1 | grep -c ok
N=$#; COLS=$(( N < 8 ? N : 8 )); ROWS=$(( (N + 7) / 8 ))
ffmpeg -v error -y -pattern_type glob -i "$STILLS/f*.png" -vf "scale=270:-1,tile=${COLS}x${ROWS}:padding=4" -frames:v 1 "../videos/$SLUG/planos.png"
echo "videos/$SLUG/planos.png"

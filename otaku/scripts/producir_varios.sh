#!/usr/bin/env bash
# Uso: scripts/producir_varios.sh <slug1> <slug2> ...  — renderiza varios a la vez (registro en videos/<slug>/render.log)
set -uo pipefail
cd "$(dirname "$0")/.."
pids=()
for s in "$@"; do CONC=1 scripts/producir.sh "$s" > "videos/$s/render.log" 2>&1 & pids+=($!); done
fallos=0
for i in "${!pids[@]}"; do s=${@:$((i + 1)):1}; wait "${pids[$i]}" || fallos=$((fallos + 1)); echo "== $s: $(tail -1 videos/$s/render.log)"; done
exit $fallos

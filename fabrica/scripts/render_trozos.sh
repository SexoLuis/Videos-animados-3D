#!/usr/bin/env bash
# Uso: scripts/render_trozos.sh <trozos> <slug1> [slug2 …]
# Como render_varios.sh, pero parte cada video en N trozos sin audio que se renderizan a la vez (1 pestaña por proceso), los une y les pone mezcla.wav.
# Con 4 núcleos: 2 trozos × 2 videos. Termina con verificar.py de cada video («sospechosos: ninguno»).
set -euo pipefail
cd "$(dirname "$0")/.."
N=$1; shift
pids=(); T=stills/trozos; mkdir -p "$T"
for s in "$@"; do
  scripts/render.sh "$s" --prueba > "videos/$s/render.log" 2>&1   # alinea, mezcla el audio y deja la entrada y la hoja
  TOTAL=$(grep -oP 'export const TOTAL = \K[0-9]+' "video/src/videos/$s/Video.tsx")
  for ((i=0;i<N;i++)); do
    a=$((TOTAL*i/N)); b=$((TOTAL*(i+1)/N-1)); rm -f "$T/$s-$i.mp4"
    (cd video && npx remotion render "src/entradas/$s.tsx" Video "../$T/$s-$i.mp4" --frames=$a-$b --muted --props="{\"audio\":\"audio/$s.wav\"}" \
      --browser-executable=/usr/bin/google-chrome --concurrency=1 --crf=18 --gl=swangle --log=error) >> "videos/$s/render-$i.log" 2>&1 & pids+=($!)
    sleep 3
  done
done
mal=0; for p in "${pids[@]}"; do wait "$p" || mal=1; done
[ $mal -eq 0 ] || { echo "Falló un trozo"; tail -5 videos/*/render-[0-9].log; exit 1; }
for s in "$@"; do
  for ((i=0;i<N;i++)); do echo "file '$PWD/$T/$s-$i.mp4'"; done > "$T/$s.txt"
  ffmpeg -v error -y -f concat -safe 0 -i "$T/$s.txt" -i "videos/$s/mezcla.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart -shortest "videos/$s/$s.mp4"
  rm -f videos/$s/render-[0-9].log
  python3 scripts/verificar.py "videos/$s/$s.mp4" 2>&1 | tee -a "videos/$s/render.log" | tail -1 | sed "s/^/== $s: /" || true  # un aviso en un video no debe frenar a los demás
done

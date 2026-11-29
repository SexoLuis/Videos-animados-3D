#!/usr/bin/env bash
# Uso: scripts/producir.sh <slug> [--prueba]
# Requiere videos/<slug>/guion.json y videos/<slug>/narracion.mp3.
# Alinea, junta los datos, mezcla el audio y renderiza videos/<slug>/<slug>.mp4 (o, con --prueba, solo la hoja de contacto).
set -euo pipefail
cd "$(dirname "$0")/.."
SLUG=$1; D=videos/$SLUG
[ -f "$D/guion.json" ] && [ -f "$D/narracion.mp3" ] || { echo "Falta guion.json o narracion.mp3 en $D"; exit 1; }
python3 scripts/preparar.py texto "$D" >/dev/null
# imágenes de referencia (AniList / Wikipedia); solo se descargan si faltan
if grep -q '"imagenes"' "$D/guion.json" && [ ! -s "$D/imagenes.json" -o ! -d "video/public/imagenes/$SLUG" ]; then python3 scripts/imagenes.py "$D"; fi
python3 scripts/alinear.py "$D" > "$D/alineacion.txt"; grep AVISO "$D/alineacion.txt" || true
TOTAL=$(python3 scripts/preparar.py datos "$D")
python3 scripts/audio.py "$D" "$TOTAL" >/dev/null
mkdir -p video/public/audio && cp "$D/mezcla.wav" "video/public/audio/$SLUG.wav"
cd video
if [ "${2:-}" = "--prueba" ]; then
  OUT="../stills/$SLUG"; rm -rf "$OUT" && mkdir -p "$OUT"
  FR=$(python3 -c "print(' '.join(str(int($TOTAL*30*k/16)+12) for k in range(16)))")
  SLUG=$SLUG OUT=$OUT node stills.mjs $FR 2>&1 | grep -c ok >/dev/null
  ffmpeg -v error -y -pattern_type glob -i "$OUT/f*.png" -vf "scale=270:-1,tile=8x2:padding=4" -frames:v 1 "../$D/hoja.png"
  echo "Hoja de contacto: $D/hoja.png ($TOTAL s)"; exit 0
fi
# una sola pestaña por proceso: con varias, Chromium pierde capas del SVG en algunos fotogramas
npx remotion render src/index.ts Video "../$D/$SLUG.mp4" --props="{\"slug\":\"$SLUG\"}" \
  --browser-executable=/usr/bin/google-chrome --concurrency=${CONC:-1} --crf=20 --gl=swangle --log=error 2>&1 | grep -iv memory || true
cd ..
# recomprime (el grano hace pesado el archivo): ~5 MB por cada 10 s, sin pérdida visible en el celular
ffmpeg -v error -y -i "$D/$SLUG.mp4" -c:v libx264 -crf 27 -preset slow -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$D/$SLUG.tmp.mp4" && mv "$D/$SLUG.tmp.mp4" "$D/$SLUG.mp4"
python3 scripts/verificar.py "$D/$SLUG.mp4"

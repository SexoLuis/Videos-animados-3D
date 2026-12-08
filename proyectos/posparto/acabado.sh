#!/bin/bash
# Pone textos en español (recuadros azul marino arriba) y la marca @CortoYCurioso, y añade el audio con loudnorm -16 LUFS.
# Uso: acabado.sh <video.mp4> <audio.wav|-> <salida.mp4> "texto|desde|hasta|color" ...
#   color: blanco o ambar (palabra o línea clave). Hasta 2 líneas a la vez: la 2.ª lleva "|2" al final.
set -e
IN=$1; AU=$2; OUT=$3; shift 3
P=$(cd "$(dirname "$0")" && pwd)/fuentes/Poppins-Bold.ttf; T=$(mktemp -d); F="scale=1080:1920,fps=30"; i=0
for c in "$@"; do IFS='|' read -r txt a b col row <<< "$c"; printf '%s' "$txt" > $T/t$i
  fc=white; [ "$col" = ambar ] && fc=0xffc542; y=170; [ "$row" = 2 ] && y=262; [ "$row" = b1 ] && y=1400; [ "$row" = b2 ] && y=1492
  F="$F,drawtext=fontfile=$P:textfile=$T/t$i:fontsize=54:fontcolor=$fc:box=1:boxcolor=0x1b2350@0.8:boxborderw=16:x=(w-tw)/2:y=$y:enable='between(t,$a,$b)'"; i=$((i+1)); done
printf '@CortoYCurioso' > $T/wm
F="$F,drawtext=fontfile=$P:textfile=$T/wm:fontsize=44:fontcolor=white@0.85:borderw=3:bordercolor=black@0.45:shadowcolor=black@0.5:shadowx=3:shadowy=3:x=(w-tw)/2:y=1775-ascent"
if [ "$AU" = "-" ]; then ffmpeg -y -loglevel error -i "$IN" -vf "$F" -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p -an "$OUT"
else ffmpeg -y -loglevel error -i "$IN" -i "$AU" -map 0:v -map 1:a -vf "$F" -af loudnorm=I=-16:TP=-1.5:LRA=11 -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 192k -shortest "$OUT"; fi
echo "ok $OUT"

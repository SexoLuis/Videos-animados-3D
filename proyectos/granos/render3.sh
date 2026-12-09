#!/bin/bash
# Renderiza las 3 versiones y les pone audio y marca: bash render3.sh
cd "$(dirname "$0")"
for v in 1 2 3; do
  rm -rf out/f$v; mkdir -p out/f$v
  for a in 0 453 906 1359; do VAR=$v node granos.mjs jpg $a $((a+453)) > out/log_v${v}_$a.txt 2>&1 & done; wait
  ffmpeg -y -loglevel error -framerate 30 -i out/f$v/%04d.jpg -crf 18 -pix_fmt yuv420p out/granos_v$v.mp4
  bash acabado.sh out/granos_v$v.mp4 out/audio.wav out/tmp_v$v.mp4 >/dev/null 2>&1
  ffmpeg -y -loglevel error -i out/tmp_v$v.mp4 -c:v libx264 -crf 21 -preset medium -af "volume=0.4dB,alimiter=limit=0.9:level=false" -c:a aac -b:a 192k granos_v$v.mp4 && rm out/tmp_v$v.mp4
  echo "v$v: $(ls out/f$v | wc -l) cuadros"; ffmpeg -i granos_v$v.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
done

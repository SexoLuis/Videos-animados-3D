#!/bin/bash
# Renders a film that supports "node film.mjs jpg A B" in 150-frame chunks (each its own process: the harness's
# single-process render gets killed for memory here), then encodes out/f/*.jpg to out/<name>.mp4.
# usage: render_por_tramos.sh film.mjs duration_s [fps=30]
set -e; F=$1; D=$2; FPS=${3:-30}; N=$(python3 -c "print(round($D*$FPS))"); DIR=$(dirname "$F"); NAME=$(basename "$F" .mjs)
rm -rf "$DIR/out/f"; for a in $(seq 0 150 $N); do b=$((a+150)); [ $b -gt $N ] && b=$N; [ $a -lt $b ] && node "$F" jpg $a $b; done
ffmpeg -y -loglevel error -framerate $FPS -i "$DIR/out/f/%04d.jpg" -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p "$DIR/out/$NAME.mp4"
echo "ok $DIR/out/$NAME.mp4 ($(ls "$DIR/out/f" | wc -l) frames)"

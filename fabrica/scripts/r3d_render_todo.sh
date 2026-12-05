#!/usr/bin/env bash
# Renderiza los planos 3D del video ultraprocesados (15 fps, media resolución, salta lo ya hecho).
# Los de pantalla dividida solo renderizan la franja central (FRANJA=1).
cd "$(dirname "$0")"
export OUT=../video/public/r3d
for p in p7:94:1 p8:61:1 p1:77:1 p9:84:1 p11:55:1 p5:64:1 p4:67:0; do
  IFS=: read n N fr <<< "$p"
  if [ "$fr" = 1 ]; then export FRANJA=1; else unset FRANJA; fi
  E=0.5; [ "$fr" = 1 ] && E=0.6; python3 r3d_ultraprocesados.py -- $n $N all 10 $E 2>&1 | grep -E --line-buffered "FRAME|Error|Traceback"
done
echo FIN

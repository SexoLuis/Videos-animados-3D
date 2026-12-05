#!/usr/bin/env bash
# Renderiza todos los planos 3D del video ultraprocesados (15 fps, media resolución, salta lo ya hecho)
cd "$(dirname "$0")"
export OUT=../video/public/r3d
for p in p1:77 p2:59 p3:97 p4:67 p5:64 p6:72 p7:94 p8:61 p9:84 p10:59 p11:55; do
  IFS=: read n N <<< "$p"
  python3 r3d_ultraprocesados.py -- $n $N all 10 0.5 2>&1 | grep -E --line-buffered "FRAME|Error|Traceback"
done
echo FIN

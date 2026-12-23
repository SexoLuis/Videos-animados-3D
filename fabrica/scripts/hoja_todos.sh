#!/usr/bin/env bash
# Uso: scripts/hoja_todos.sh <slug> [fracción 0-1, por defecto 0.7]  → videos/<slug>/planos.png con UN fotograma por plano (3 procesos a la vez)
set -euo pipefail
cd "$(dirname "$0")/.."
SLUG=$1; FRAC=${2:-0.7}; D=videos/$SLUG; SRC=video/src/videos/$SLUG
python3 scripts/alinear.py "$D" > "$D/alineacion.txt"; cp "$D/tiempos.json" "$SRC/tiempos.json"
mkdir -p video/src/entradas
cat > "video/src/entradas/$SLUG.tsx" <<EOT
import React from 'react';
import { registerRoot, Composition } from 'remotion';
import { Componente, TOTAL } from '../videos/$SLUG/Video';
registerRoot(() => <Composition id="Video" component={Componente} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />);
EOT
FR=$(python3 - "$SRC/Video.tsx" "$FRAC" <<'EOP'
import re,sys
s=open(sys.argv[1]).read(); k=float(sys.argv[2]); t=int(re.search(r'TOTAL = (\d+)',s)[1])
p=[int(x) for x in re.findall(r'\[(\d+), P\w+',s[s.index('const PLANOS'):])]+[t]
print(' '.join(str(int(a+(b-a)*k)) for a,b in zip(p,p[1:])))
EOP
)
export ENTRY="src/entradas/$SLUG.tsx" STILLS="../stills/$SLUG-planos" ESCALA=0.3
cd video; rm -rf "$STILLS"; mkdir -p "$STILLS"
# Al lanzar varios a la vez alguno puede morir al empaquetar: se repiten solo los fotogramas que falten (máx. 4 vueltas)
for vuelta in 1 2 3 4; do
  F=(); for x in $FR; do [ -f "$STILLS/f$(printf %04d "$x").png" ] || F+=("$x"); done
  [ ${#F[@]} -eq 0 ] && break
  pids=(); for i in 0 1 2; do G=(); for ((k=i;k<${#F[@]};k+=3)); do G+=("${F[k]}"); done
    [ ${#G[@]} -gt 0 ] && { node stills.mjs "${G[@]}" > "$STILLS/log$i.txt" 2>&1 & pids+=($!); sleep 1; }; done
  for p in "${pids[@]}"; do wait "$p" || echo "vuelta $vuelta: un proceso falló" >&2; done
done
[ ${#F[@]} -eq 0 ] || [ "$(ls "$STILLS"/f*.png | wc -l)" -ge "$(wc -w <<< "$FR")" ] || { echo "Faltan fotogramas"; tail -5 "$STILLS"/log*.txt; exit 1; }
ffmpeg -v error -y -pattern_type glob -i "$STILLS/f*.png" -vf "scale=240:-1,tile=8x5:padding=4" -frames:v 1 "../$D/planos.png"
echo "$D/planos.png"

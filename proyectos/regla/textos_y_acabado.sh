#!/bin/bash
# Acabado de la regla: textos arriba (recuadro azul marino, 2.ª línea en ámbar) sincronizados con la voz,
# marca @CortoYCurioso, mezcla de voz + efectos y normalización a −16 LUFS.
# uso: bash textos_y_acabado.sh out/regla.mp4 out/audio.wav regla_final.mp4
set -e; D=$(cd "$(dirname "$0")" && pwd); T=$(mktemp -d)
bash $D/acabado.sh "$1" - $T/con_textos.mp4 \
 "Sí, la regla puede doler|0.0|2.95|blanco" "tanto como ellas dicen|0.0|2.95|ambar|2" \
 "Y no...|3.0|5.3|blanco" "no es drama|3.0|5.3|ambar|2" \
 "Lo curioso: a cada una|5.4|8.5|blanco" "le toca un nivel distinto|5.4|8.5|ambar|2" \
 "como en los|8.5|10.5|blanco" "videojuegos|8.5|10.5|ambar|2" \
 "Cada mes, el útero aprieta|10.6|13.35|blanco" "para sacar su capa de adentro|10.6|13.35|ambar|2" \
 "Aprieta tan fuerte|13.4|15.85|blanco" "que se corta la sangre|13.4|15.85|ambar|2" \
 "y se queda|15.9|18.0|blanco" "casi sin oxígeno|15.9|18.0|ambar|2" \
 "Un calambre que no suelta...|18.0|21.7|blanco" "por días|18.0|21.7|ambar|2" \
 "Casi 8 de cada 10|21.8|24.7|blanco" "tienen cólicos|21.8|24.7|ambar|2" \
 "A 1 de cada 4 le pega|24.75|27.05|blanco" "tan duro...|24.75|27.05|ambar|2" \
 "...que falta a clases|27.05|29.25|blanco" "o al trabajo|27.05|29.25|ambar|2" \
 "En Oxford vieron que|29.3|31.2|blanco" "hasta el cerebro...|29.3|31.2|ambar|2" \
 "...procesa distinto|31.2|32.7|blanco" "el dolor|31.2|32.7|ambar|2" \
 "A veces, detrás hay|32.8|35.35|blanco" "endometriosis|32.8|35.35|ambar|2" \
 "Si cada mes te tumba,|35.4|37.85|blanco" "no es normal|35.4|37.85|ambar|2" \
 "Ve al|37.85|38.85|blanco" "médico|37.85|38.85|ambar|2" \
 "Así que si te dice|38.9|40.9|blanco" "\"me duele\"...|38.9|40.9|ambar|2" \
 "no le digas|40.9|42.7|blanco" "\"exagerada\"|40.9|42.7|ambar|2" \
 "Pregúntale: ¿bolsa caliente|42.75|45.6|blanco" "o chocolate?|42.75|45.6|ambar|2"
ffmpeg -y -loglevel error -i $T/con_textos.mp4 -i "$2" -map 0:v -map 1:a -c:v copy -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -shortest $T/fin.mp4
L=$(ffmpeg -i $T/fin.mp4 -af ebur128 -f null - 2>&1 | grep "I:" | tail -1 | awk '{print $2}'); G=$(python3 -c "print(-16-($L))")
ffmpeg -y -loglevel error -i $T/fin.mp4 -c:v copy -af volume=${G}dB -c:a aac -b:a 192k -movflags +faststart "$3"
ffmpeg -i "$3" -af ebur128 -f null - 2>&1 | grep "I:" | tail -1

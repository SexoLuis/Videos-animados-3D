#!/bin/bash
# Acabado del síncope: textos arriba (recuadro azul marino, 2.ª línea en ámbar) sincronizados con la voz,
# marca @CortoYCurioso, mezcla de voz + efectos y normalización a −16 LUFS.
# uso: bash textos_y_acabado.sh out/sincope.mp4 out/audio.wav sincope_final.mp4
set -e; D=$(cd "$(dirname "$0")" && pwd); T=$(mktemp -d)
bash $D/acabado.sh "$1" - $T/con_textos.mp4 \
 "¿Conoces a quien ve|0.1|2.7|blanco" "una gotita de sangre...|0.1|2.7|ambar|2" \
 "...y empieza a despedirse|2.7|5.0|blanco" "de este mundo?|2.7|5.0|ambar|2" \
 "Su cuerpo está haciendo|5.4|10.3|blanco" "algo bastante curioso|5.4|10.3|ambar|2" \
 "Se llama|10.4|12.8|blanco" "síncope vasovagal|10.4|12.8|ambar|2" \
 "Sangre, dolor o una emoción intensa|13.0|18.2|blanco" "activan el sistema nervioso|13.0|18.2|ambar|2" \
 "y provoca una reacción|18.3|21.7|blanco" "involuntaria|18.3|21.7|ambar|2" \
 "El corazón se frena|21.8|25.7|blanco" "y los vasos se dilatan|21.8|25.7|ambar|2" \
 "La presión arterial|25.8|27.6|blanco" "cae|25.8|27.6|ambar|2" \
 "Llega menos sangre|27.6|31.7|blanco" "al cerebro...|27.6|31.7|ambar|2" \
 "¡Pum! La persona|32.0|34.4|blanco" "pierde el conocimiento|32.0|34.4|ambar|2" \
 "Pero aquí viene|34.7|36.5|blanco" "lo interesante|34.7|36.5|ambar|2" \
 "El cerebro no decide|36.6|39.3|blanco" "apagarse por miedo|36.6|39.3|ambar|2" \
 "Es una respuesta automática|39.4|42.4|blanco" "del sistema nervioso|39.4|42.4|ambar|2" \
 "Si alguien se desmaya|42.5|45.6|blanco" "al ver sangre...|42.5|45.6|ambar|2" \
 "no le digas|45.7|47.4|blanco" "que sea valiente|45.7|47.4|ambar|2" \
 "Su cuerpo vio una gota|47.5|50.6|blanco" "y presentó su renuncia temporal|47.5|50.6|ambar|2"
ffmpeg -y -loglevel error -i $T/con_textos.mp4 -i "$2" -map 0:v -map 1:a -c:v copy -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -shortest $T/fin.mp4
L=$(ffmpeg -i $T/fin.mp4 -af ebur128 -f null - 2>&1 | grep "I:" | tail -1 | awk '{print $2}'); G=$(python3 -c "print(-16-($L))")
ffmpeg -y -loglevel error -i $T/fin.mp4 -c:v copy -af volume=${G}dB -c:a aac -b:a 192k -movflags +faststart "$3"
ffmpeg -i "$3" -af ebur128 -f null - 2>&1 | grep "I:" | tail -1

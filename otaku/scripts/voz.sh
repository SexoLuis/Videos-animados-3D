#!/usr/bin/env bash
# Uso: scripts/voz.sh <carpeta_del_video>
# Vía B (sin el conector): genera narracion.mp3 desde guion.txt con la API de ElevenLabs.
# La clave NO va aquí: el proxy del entorno la inyecta (secreto de red para api.elevenlabs.io).
set -euo pipefail
cd "$(dirname "$0")/.."
D=$1; VOZ=${VOZ:-$(python3 -c "import json;print(json.load(open('config.json'))['voz_id'])")}
MODELO=${MODELO:-$(python3 -c "import json;print(json.load(open('config.json'))['modelo'])")}
TEXTO=$(python3 -c "import json,sys;print(json.dumps({'text':open(sys.argv[1],encoding='utf-8').read().strip(),'model_id':sys.argv[2],'language_code':'es'}))" "$D/guion.txt" "$MODELO")
code=$(curl -sS -o "$D/narracion.mp3" -w '%{http_code}' -X POST "https://api.elevenlabs.io/v1/text-to-speech/$VOZ?output_format=mp3_44100_128" \
  -H 'xi-api-key: la-inyecta-el-proxy' -H 'Content-Type: application/json' -d "$TEXTO")
if [ "$code" != "200" ]; then echo "ElevenLabs respondió $code:"; cat "$D/narracion.mp3"; rm -f "$D/narracion.mp3"; exit 1; fi
echo "narracion.mp3 lista: $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$D/narracion.mp3") s"

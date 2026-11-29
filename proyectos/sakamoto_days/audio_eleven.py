"""Tiempos de subtítulos y música para la versión con voz de ElevenLabs (JC - News Broadcaster).

Cada frase se alinea con los tramos con voz que detecta silencedetect de ffmpeg;
dentro de cada frase el tiempo se reparte por longitud de palabra.
Uso: python3 proyectos/sakamoto_days/audio_eleven.py
"""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np
RAIZ = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(RAIZ))
from videos_animados import tts, audio, musica  # noqa: E402

PUB = RAIZ / "remotion/public/sakamoto"
LEAD, COLA = 0.3, 1.6
FRASES = ["¡Última hora para los fans del anime!", "Sakamoto Days regresa.",
          "Netflix confirmó que la temporada 2 se estrena el 18 de enero de 2027.",
          "Sakamoto, el asesino legendario que se retiró por amor,", "vuelve a la acción junto a Shin.",
          "Esta vez se infiltran en la JCC,", "la academia de asesinos de Japón,", "para investigar al misterioso X.",
          "La nueva temporada la dirige Daisuke Nakajima,", "y ya tiene tráiler y póster oficial.",
          "¿La vas a ver?", "Te leo en los comentarios."]

voz = PUB / "voz_eleven.mp3"
log = subprocess.run(["ffmpeg", "-i", str(voz), "-af", "silencedetect=n=-35dB:d=0.25", "-f", "null", "-"],
                     capture_output=True, text=True).stderr
ini = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", log)]
fin = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
dur_voz = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(voz)],
                               capture_output=True, text=True).stdout)
tramos = list(zip([0.03] + fin, ini + [dur_voz - 0.05]))
assert len(tramos) == len(FRASES), (len(tramos), tramos)
pal = []
for fr, (a, b) in zip(FRASES, tramos):
    ws = fr.split(); pesos = [tts._peso(w) for w in ws]; tot, acc = sum(pesos), 0.0
    for w, p in zip(ws, pesos):
        x = a + (b - a) * acc / tot; acc += p
        pal.append({"t": w, "a": round(LEAD + x, 3), "b": round(LEAD + a + (b - a) * acc / tot, 3)})
dur = round(LEAD + dur_voz + COLA, 3)
(PUB / "tiempos_eleven.json").write_text(json.dumps({"duracion": dur, "lead": LEAD,
    "frases": [{"t": f, "a": round(LEAD + a, 3), "b": round(LEAD + b, 3)} for f, (a, b) in zip(FRASES, tramos)],
    "palabras": pal}, ensure_ascii=False, indent=1))
audio.escribir_wav(PUB / "musica_palitos.wav", musica.generar(dur, semilla="palitos-sakamoto-misterio"))
print("duración", dur)

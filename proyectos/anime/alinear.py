"""Alinea los subtítulos de un video de anime con la voz de ElevenLabs y genera la música.

Uso (desde la raíz del repo):  python3 proyectos/anime/alinear.py proyectos/anime/<guion>.json

El guion JSON tiene: carpeta (en remotion/public), voz (mp3), salida (json de tiempos),
musica (wav), semilla, y frases: [[lo_que_se_dice, lo_que_se_lee], ...].
Los límites de frase se eligen entre los silencios que detecta ffmpeg (programación dinámica
contra la posición esperada según la longitud del texto); dentro de cada frase el tiempo se
reparte por longitud de palabra.
"""
import json, re, subprocess, sys
from pathlib import Path
RAIZ = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(RAIZ))
from videos_animados import tts, audio, musica  # noqa: E402

LEAD, COLA = 0.3, 1.6
g = json.loads(Path(sys.argv[1]).read_text())
PUB = RAIZ / "remotion/public" / g["carpeta"]
voz = PUB / g["voz"]
log = subprocess.run(["ffmpeg", "-i", str(voz), "-af", "silencedetect=n=-35dB:d=0.2", "-f", "null", "-"],
                     capture_output=True, text=True).stderr
ss = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", log)]
se = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
dur_voz = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(voz)],
                               capture_output=True, text=True).stdout)
sil = [(a, b) for a, b in zip(ss, se) if a > 0.1]          # silencios internos
v0 = se[0] if ss and ss[0] <= 0.1 else 0.02                   # inicio de la voz
v1 = ss[-1] if len(ss) > len(se) else dur_voz - 0.05          # fin de la voz
sil = [(a, b) for a, b in sil if b < v1]

frases = g["frases"]; K = len(frases)
peso = [len(re.sub(r"[^\wáéíóúüñ]", "", d.lower())) + 3 for d, _ in frases]
cum = [sum(peso[:k + 1]) / sum(peso) for k in range(K - 1)]
E = [v0 + (v1 - v0) * c for c in cum]
S = len(sil); INF = 1e18
assert S >= K - 1, f"solo {S} silencios para {K} frases"
coste = lambda k, j: ((sil[j][0] + sil[j][1]) / 2 - E[k]) ** 2 - 0.5 * (sil[j][1] - sil[j][0])
D = [[INF] * S for _ in range(K - 1)]; P = [[-1] * S for _ in range(K - 1)]
for j in range(S): D[0][j] = coste(0, j)
for k in range(1, K - 1):
    for j in range(k, S):
        best = min(range(k - 1, j), key=lambda i: D[k - 1][i])
        D[k][j] = D[k - 1][best] + coste(k, j); P[k][j] = best
j = min(range(S), key=lambda i: D[K - 2][i]); sel = []
for k in range(K - 2, -1, -1): sel.append(j); j = P[k][j]
sel = sel[::-1]
tramos = []; a = v0
for j in sel: tramos.append((a, sil[j][0])); a = sil[j][1]
tramos.append((a, v1))

pal = []
for (_, visto), (a, b) in zip(frases, tramos):
    ws = visto.split(); pesos = [tts._peso(w) for w in ws]; tot, acc = sum(pesos), 0.0
    for w, p in zip(ws, pesos):
        x = a + (b - a) * acc / tot; acc += p
        pal.append({"t": w, "a": round(LEAD + x, 3), "b": round(LEAD + a + (b - a) * acc / tot, 3)})
dur = round(LEAD + dur_voz + COLA, 3)
(PUB / g["salida"]).write_text(json.dumps({"duracion": dur, "lead": LEAD,
    "frases": [{"t": v, "a": round(LEAD + a, 3), "b": round(LEAD + b, 3)} for (_, v), (a, b) in zip(frases, tramos)],
    "palabras": pal}, ensure_ascii=False, indent=1))
audio.escribir_wav(PUB / g["musica"], musica.generar(dur, semilla=g["semilla"]))
print(f"{sys.argv[1]}: {dur} s")
for (_, v), (a, b) in zip(frases, tramos): print(f"  {LEAD + a:6.2f}-{LEAD + b:6.2f}  {v}")

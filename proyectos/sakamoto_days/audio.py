"""Genera narración (voz local mb-mx2), música y tiempos para el video de Sakamoto Days T2.

Uso (desde la raíz del repo):  python3 proyectos/sakamoto_days/audio.py
Salida: remotion/public/sakamoto/{narracion.wav, musica.wav, tiempos.json}
"""
import json, re, sys
from pathlib import Path
import numpy as np

RAIZ = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RAIZ))
from videos_animados import tts, audio, musica  # noqa: E402

VOZ, VEL = "mb-mx2", 160
# (lo que se dice, lo que se lee en pantalla)
ESCENAS = [
    ("¡Última hora para los fans del anime! Sakamoto Days regresa.",
     "¡Última hora para los fans del anime! Sakamoto Days regresa."),
    ("Netflix confirmó que la temporada dos se estrena el dieciocho de enero de dos mil veintisiete.",
     "Netflix confirmó que la temporada 2 se estrena el 18 de enero de 2027."),
    ("Sakamoto, el asesino legendario que se retiró por amor, vuelve a la acción junto a Shin.",
     "Sakamoto, el asesino legendario que se retiró por amor, vuelve a la acción junto a Shin."),
    ("Esta vez se infiltran en la jota ce ce, la academia de asesinos de Japón, para investigar al misterioso equis.",
     "Esta vez se infiltran en la JCC, la academia de asesinos de Japón, para investigar al misterioso X."),
    ("La nueva temporada la dirige Daisuke Nakajima, y ya tiene tráiler y póster oficial.",
     "La nueva temporada la dirige Daisuke Nakajima, y ya tiene tráiler y póster oficial."),
    ("¿La vas a ver? Te leo en los comentarios.",
     "¿La vas a ver? Te leo en los comentarios."),
]
INICIO, PAUSA, COLA = 0.4, 0.45, 1.6

def repartir(texto, a, b):
    ws = texto.split()
    pesos = [tts._peso(w) for w in ws]
    tot, acc, res = sum(pesos), 0.0, []
    for w, p in zip(ws, pesos):
        ini = a + (b - a) * acc / tot; acc += p
        res.append({"t": w, "a": round(ini, 3), "b": round(a + (b - a) * acc / tot, 3)})
    return res

def main():
    out = RAIZ / "remotion/public/sakamoto"; out.mkdir(parents=True, exist_ok=True)
    bloques, escenas, t = [np.zeros(int(INICIO * audio.SR), np.float32)], [], INICIO
    for dicho, visto in ESCENAS:
        n = tts.sintetizar(dicho, VOZ, VEL)
        if len(dicho.split()) == len(visto.split()):
            pal = [{"t": v, "a": round(t + p.inicio, 3), "b": round(t + p.fin, 3)}
                   for v, p in zip(visto.split(), n.palabras)]
        else:  # mantiene los límites de cada frase y reparte dentro de ella
            pal, frases_d = [], re.findall(r"[^,;:.?!]+[,;:.?!]*", dicho)
            frases_v = re.findall(r"[^,;:.?!]+[,;:.?!]*", visto)
            i = 0
            for fd, fv in zip(frases_d, frases_v):
                k = len(fd.split()); ws = n.palabras[i:i + k]; i += k
                pal += repartir(fv.strip(), t + ws[0].inicio, t + ws[-1].fin)
        escenas.append({"inicio_voz": round(t, 3), "dur_voz": round(n.duracion, 3), "palabras": pal})
        bloques += [n.muestras, np.zeros(int(PAUSA * audio.SR), np.float32)]
        t += n.duracion + PAUSA
    voz = np.concatenate(bloques)
    dur = len(voz) / audio.SR - PAUSA + COLA
    voz = np.concatenate([voz, np.zeros(int(audio.SR * dur) - len(voz) if dur * audio.SR > len(voz) else 0, np.float32)])
    voz = voz / max(1e-6, np.abs(voz).max()) * 0.9
    audio.escribir_wav(out / "narracion.wav", voz)
    audio.escribir_wav(out / "musica.wav", musica.generar(dur, semilla="sakamoto-days-t2-noticia"))
    (out / "tiempos.json").write_text(json.dumps({"duracion": round(dur, 3), "escenas": escenas}, ensure_ascii=False, indent=1))
    print(f"duración {dur:.2f} s;", [e["inicio_voz"] for e in escenas])

main()

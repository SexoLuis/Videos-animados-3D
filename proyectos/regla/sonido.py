# uso: python3 sonido.py narracion.mp3 salida.wav
# Narración + efectos sintetizados suaves: whoosh en cada lámina, "blips" de menú de videojuego en el selector
# de niveles y en "¿bolsa caliente o chocolate?", calambre grave en la FIG. 3, aguja del medidor y golpe de sello. Sin música.
import numpy as np, scipy.io.wavfile as w, scipy.signal as sg, subprocess, sys
SR = 48000; DUR = 46.4; N = int(SR * DUR); rng = np.random.default_rng(11)
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", sys.argv[1], "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
voz = np.frombuffer(raw, np.float32).astype(float); voz = np.pad(voz, (0, max(0, N - len(voz))))[:N]
fx = np.zeros(N)
def put(a, t, g=1.0):
    i = int(t * SR); a = a[:max(0, N - i)]; fx[i:i + len(a)] += a * g
def whoosh(d=.7):
    n = int(d * SR); t = np.arange(n) / SR; x = sg.lfilter(*sg.butter(2, [300 / (SR / 2), 3000 / (SR / 2)], "band"), rng.standard_normal(n))
    return x * np.sin(np.pi * t / d) ** 2 / np.abs(x).max()
def blip(f=880, d=.09):
    n = int(d * SR); t = np.arange(n) / SR; sq = np.sign(np.sin(2 * np.pi * f * t)) * .5 + np.sin(2 * np.pi * f * t) * .5
    return sq * np.exp(-t * 30)
def sweep(f0, f1, d):
    n = int(d * SR); t = np.arange(n) / SR; ph = 2 * np.pi * np.cumsum(np.linspace(f0, f1, n)) / SR; return np.sin(ph) * np.minimum(1, t / .02) * np.exp(-t * 2)
def golpe():
    n = int(.6 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 60 * t) + .5 * rng.standard_normal(n) * np.exp(-t * 60)) * np.exp(-t * 9)
def calambre(d):
    n = int(d * SR); t = np.arange(n) / SR; x = np.sin(2 * np.pi * 48 * t) * (.6 + .4 * np.sin(2 * np.pi * .7 * t)) + .3 * np.sin(2 * np.pi * 96.5 * t)
    return x * np.minimum(1, t / .5) * np.minimum(1, (d - t) / .6)
START = [0, 5.3, 10.5, 15.9, 21.7, 29.1, 32.6, 38.7, 42.6]
for c in START[1:]: put(whoosh(), c - .35, .2)
put(sweep(200, 900, .9), .3, .25)                       # la aguja del DOLOR sube a tope
for k, tt in enumerate([5.9, 6.5, 7.3, 8.1]): put(blip(660 + 110 * k), tt, .35)   # cursor del selector de niveles
put(blip(1320, .25), 8.15, .3)
put(calambre(5.6), 15.95, .55)                          # el calambre que no suelta
put(golpe(), 32.6 + 2.8, .6)                            # sello "NO ES NORMAL"
put(blip(990), 42.6 + 1.0, .35); put(blip(1100), 42.6 + 2.1, .35); put(blip(1320, .3), 42.6 + 2.7, .35)
fx = sg.lfilter(*sg.butter(2, 7000 / (SR / 2)), fx)
mix = voz + fx * 0.32 / max(1e-9, np.abs(fx).max()) * np.abs(voz).max()
mix[-int(.4 * SR):] *= np.linspace(1, 0, int(.4 * SR)); mix /= np.abs(mix).max() / .9
w.write(sys.argv[2], SR, (mix * 32767).astype(np.int16)); print("ok", sys.argv[2])

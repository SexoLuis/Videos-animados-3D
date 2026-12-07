# uso: python3 sonido_mix.py narracion.mp3 salida.wav
# Versión mixta: narración + música sintetizada suave con ducking (estilo barbudo) + efectos: whoosh en cada corte,
# "blips" al aparecer cada nivel, rugido del jefe final, calambre grave, pop del maletín, palmada en la boca,
# pops de la bolsa y el chocolate y un "ding" en el guiño.
import numpy as np, scipy.io.wavfile as w, scipy.signal as sg, subprocess, sys
SR = 48000; DUR = 48.8; N = int(SR * DUR); rng = np.random.default_rng(5)
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", sys.argv[1], "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
voz = np.frombuffer(raw, np.float32).astype(float); voz = np.pad(voz, (0, max(0, N - len(voz))))[:N]
fx = np.zeros(N); t_all = np.arange(N) / SR
def put(a, t, g=1.0):
    i = int(t * SR); a = a[:max(0, N - i)]; fx[i:i + len(a)] += a * g
def whoosh(d=.6):
    n = int(d * SR); t = np.arange(n) / SR; x = sg.lfilter(*sg.butter(2, [300 / (SR / 2), 3000 / (SR / 2)], "band"), rng.standard_normal(n)); return x * np.sin(np.pi * t / d) ** 2 / np.abs(x).max()
def blip(f=880, d=.1):
    n = int(d * SR); t = np.arange(n) / SR; return (np.sign(np.sin(2 * np.pi * f * t)) * .5 + .5 * np.sin(2 * np.pi * f * t)) * np.exp(-t * 28)
def pop(f=520):
    n = int(.15 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * f * t * (1 + 2 * np.exp(-t * 40))) * np.exp(-t * 30)
def palmada():
    n = int(.25 * SR); t = np.arange(n) / SR; x = sg.lfilter(*sg.butter(2, [600 / (SR / 2), 5000 / (SR / 2)], "band"), rng.standard_normal(n)); return x / np.abs(x).max() * np.exp(-t * 35)
def rugido(d=1.2):
    n = int(d * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 70 * t + 3 * np.sin(2 * np.pi * 9 * t)) + .4 * rng.standard_normal(n) * .3) * np.minimum(1, t / .1) * np.exp(-t * 2.2)
def calambre(d):
    n = int(d * SR); t = np.arange(n) / SR; x = np.sin(2 * np.pi * 48 * t) * (.6 + .4 * np.sin(2 * np.pi * .7 * t)) + .3 * np.sin(2 * np.pi * 96.5 * t); return x * np.minimum(1, t / .5) * np.minimum(1, (d - t) / .6)
def ding():
    n = int(.8 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 1568 * t) + .5 * np.sin(2 * np.pi * 2349 * t)) * np.exp(-t * 5)
def tripas(d=1.0): # retortijón: burbujas graves que suben y bajan
    n = int(d * SR); x = np.zeros(n)
    for k in range(9):
        a = int(rng.uniform(0, d - .15) * SR); m = int(rng.uniform(.06, .16) * SR); tt = np.arange(m) / SR; f0 = rng.uniform(70, 160)
        x[a:a + m] += np.sin(2 * np.pi * (f0 * tt + rng.uniform(-300, 400) * tt * tt)) * np.sin(np.pi * tt / tt[-1]) ** 2
    return x / np.abs(x).max()
def latido():
    n = int(.5 * SR); t = np.arange(n) / SR; b = lambda t0: np.sin(2 * np.pi * 55 * (t - t0)) * np.exp(-np.maximum(0, t - t0) * 30) * (t >= t0); return b(0) + .7 * b(.18)
def pff(d=.5):
    n = int(d * SR); t = np.arange(n) / SR; x = sg.lfilter(*sg.butter(2, [90 / (SR / 2), 700 / (SR / 2)], "band"), rng.standard_normal(n)) * (1 + .6 * np.sin(2 * np.pi * 28 * t)); return x / np.abs(x).max() * np.minimum(1, t / .03) * np.exp(-t * 4)
START = [0, 6.0, 11.0, 14.3, 22.55, 30.6, 35.5, 40.6, 42.65]
for c in START[1:]: put(whoosh(), c - .3, .2)
for c in [1.7, 3.3, 4.9, 9.85, 45.5]: put(whoosh(.35), c - .1, .28)    # cortes rápidos
put(blip(1400, .06), 1.15, .3); put(whoosh(1.2), 1.3, .25)            # bip del control + aire
for k in range(12): put(pop(900 + 40 * (k % 2)), 1.75 + k * .13, .12)  # tic-tac acelerado
for k in range(16): put(palmada(), 3.35 + k * .09, .12)                # castañeo de dientes
put(pop(220), 5.0, .5)                                                # cobija
put(calambre(1.0), 9.9, .25)                                          # congelador
put(ding(), 12.75, .3)                                                # hay ciencia
for k, tt in enumerate([15.6, 16.5, 17.3]): put(blip(700 + 120 * k, .08), tt, .2)
for k in range(5): put(blip(500 + 60 * k, .07), 19.9 + k * .25, .15)  # calor
for k in range(3): put(blip(1300, .05), 23.6 + k * .2, .15)           # estrógenos
put(calambre(1.2), 25.4, .25)                                         # vaso se estrecha
for tt in [27.1, 27.2, 28.2, 28.3]: put(blip(1800, .05), tt, .15)    # escarcha en manos y pies
for k in range(5): put(blip(600 + 80 * k, .06), 31.0 + k * .45, .15)  # curva de temperatura
put(ding(), 33.4, .25)
for k in range(3): put(pop(180), 37.0 + k * .35, .5)                  # caen las cobijas
put(pop(800), 41.3, .4); put(ding(), 41.4, .3)                       # palomita
for k in range(8): put(blip(2000 - 120 * k, .04), 43.6 + k * .12, .15) # perilla del termostato
put(calambre(1.4), 44.9, .25); put(ding(), 47.4, .3)                 # Antártida + guiño
fx = sg.lfilter(*sg.butter(2, 7000 / (SR / 2)), fx); fx /= max(1e-9, np.abs(fx).max())
# música: acordes suaves (la m - fa - do - sol) con pulso ligero
chords = [[220, 261.6, 329.6], [174.6, 220, 261.6], [130.8, 164.8, 196], [196, 246.9, 293.7]]; mus = np.zeros(N)
for i in range(int(DUR / 2) + 1):
    t0 = i * 2.0; n = int(2.0 * SR); t = np.arange(n) / SR; ch = chords[i % 4]
    pad = sum(np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * 2 * f * t) for f in ch) * np.minimum(1, t / .3) * np.minimum(1, (2.0 - t) / .3)
    pl = sum(np.sin(2 * np.pi * ch[(k) % 3] * 2 * (t - k * .5)) * np.exp(-np.maximum(0, t - k * .5) * 6) * (t >= k * .5) for k in range(4))
    a = int(t0 * SR); seg = (pad * .5 + pl * .35)[:max(0, N - a)]; mus[a:a + len(seg)] += seg
mus /= np.abs(mus).max()
env = np.sqrt(sg.lfilter(*sg.butter(1, 4 / (SR / 2)), voz ** 2).clip(0)); env /= env.max(); duck = 1 - .6 * np.clip(env * 4, 0, 1)
vmax = np.abs(voz).max(); mix = voz + fx * .3 * vmax + mus * duck * .11 * vmax
mix[-int(.6 * SR):] *= np.linspace(1, 0, int(.6 * SR)); mix /= np.abs(mix).max() / .9
w.write(sys.argv[2], SR, (mix * 32767).astype(np.int16)); print("ok", sys.argv[2])
